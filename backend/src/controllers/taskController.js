const { validationResult } = require('express-validator');
const Task = require('../models/Task');
const User = require('../models/User');
const aiService = require('../services/aiService');

const createTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Dados inválidos',
        errors: errors.array()
      });
    }

    const { title, description, type, aiModel, input, priority } = req.body;

    // Criar nova tarefa
    const task = new Task({
      user: req.user._id,
      title,
      description,
      type,
      aiModel: aiModel || 'gpt-3.5-turbo',
      input,
      priority: priority || 'normal'
    });

    // Calcular créditos necessários
    const creditsRequired = task.calculateCredits();
    
    // Verificar se usuário tem créditos suficientes
    if (!req.user.hasCredits(creditsRequired)) {
      return res.status(402).json({
        success: false,
        message: 'Créditos insuficientes',
        creditsRequired,
        creditsAvailable: req.user.credits
      });
    }

    // Debitar créditos
    req.user.debitCredits(creditsRequired);
    await req.user.save();

    // Salvar tarefa
    task.creditsUsed = creditsRequired;
    await task.save();

    // Processar tarefa em background
    processTaskAsync(task._id);

    res.status(201).json({
      success: true,
      data: {
        task
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
};

const getTasks = async (req, res) => {
  try {
    const { status, type, page = 1, limit = 10 } = req.query;
    
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (type) filter.type = type;

    const tasks = await Task.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Task.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: {
        tasks,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
};

const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Tarefa não encontrada'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        task
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
};

const cancelTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Tarefa não encontrada'
      });
    }

    if (task.status === 'completed' || task.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Tarefa não pode ser cancelada'
      });
    }

    // Cancelar tarefa
    task.status = 'cancelled';
    await task.save();

    // Reembolsar créditos se ainda não foi processada
    if (task.status === 'pending') {
      req.user.addCredits(task.creditsUsed);
      await req.user.save();
    }

    res.status(200).json({
      success: true,
      data: {
        task
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
};

const submitFeedback = async (req, res) => {
  try {
    const { rating, comment, helpful } = req.body;

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Tarefa não encontrada'
      });
    }

    if (task.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Só é possível avaliar tarefas concluídas'
      });
    }

    task.feedback = {
      rating,
      comment,
      helpful
    };

    await task.save();

    res.status(200).json({
      success: true,
      data: {
        task
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
};

const getTaskStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const stats = await Task.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          totalTasks: { $sum: 1 },
          completedTasks: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          failedTasks: {
            $sum: { $cond: [{ $eq: ['$status', 'failed'] }, 1, 0] }
          },
          totalCreditsUsed: { $sum: '$creditsUsed' },
          avgProcessingTime: { $avg: '$processingTime' }
        }
      }
    ]);

    const monthlyStats = await Task.aggregate([
      {
        $match: {
          user: userId,
          createdAt: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
          }
        }
      },
      {
        $group: {
          _id: null,
          monthlyTasks: { $sum: 1 },
          monthlyCredits: { $sum: '$creditsUsed' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        overall: stats[0] || {
          totalTasks: 0,
          completedTasks: 0,
          failedTasks: 0,
          totalCreditsUsed: 0,
          avgProcessingTime: 0
        },
        monthly: monthlyStats[0] || {
          monthlyTasks: 0,
          monthlyCredits: 0
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
};

// Função para processar tarefa em background
const processTaskAsync = async (taskId) => {
  try {
    const task = await Task.findById(taskId);
    if (!task) return;

    // Atualizar status para processando
    task.status = 'processing';
    await task.save();

    // Processar com AI
    const result = await aiService.processTask(task);

    // Atualizar com resultado
    task.status = 'completed';
    task.output = result;
    await task.save();

    // TODO: Enviar notificação push para o usuário
    
  } catch (error) {
    console.error('Erro ao processar tarefa:', error);
    
    // Atualizar status para falha
    const task = await Task.findById(taskId);
    if (task) {
      task.status = 'failed';
      task.error = {
        message: error.message,
        code: error.code || 'PROCESSING_ERROR'
      };
      await task.save();
    }
  }
};

module.exports = {
  createTask,
  getTasks,
  getTask,
  cancelTask,
  submitFeedback,
  getTaskStats
};