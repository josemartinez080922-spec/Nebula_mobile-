require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();

// Mock database
let users = [];
let tasks = [];
let nextUserId = 1;
let nextTaskId = 1;

// Middlewares de segurança
app.use(helmet());

// CORS
app.use(cors({
  origin: true,
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP por janela
  message: {
    success: false,
    message: 'Muitas tentativas. Tente novamente em 15 minutos.'
  }
});

app.use('/api/', limiter);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware de autenticação
const protect = (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Acesso negado. Token não fornecido.'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = users.find(u => u.id === decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Token inválido. Usuário não encontrado.'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token inválido.'
    });
  }
};

// Função para gerar token
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

// Rotas de autenticação
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Verificar se usuário já existe
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Usuário já existe com este email'
      });
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 12);

    // Criar usuário
    const user = {
      id: nextUserId++,
      name,
      email,
      password: hashedPassword,
      plan: 'nebula_lite',
      credits: 10,
      createdAt: new Date(),
      lastLogin: new Date()
    };

    users.push(user);

    // Gerar token
    const token = signToken(user.id);

    // Remover senha da resposta
    const userResponse = { ...user };
    delete userResponse.password;

    res.status(201).json({
      success: true,
      token,
      data: {
        user: userResponse
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Verificar se usuário existe
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email ou senha incorretos'
      });
    }

    // Verificar senha
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Email ou senha incorretos'
      });
    }

    // Atualizar último login
    user.lastLogin = new Date();

    // Gerar token
    const token = signToken(user.id);

    // Remover senha da resposta
    const userResponse = { ...user };
    delete userResponse.password;

    res.status(200).json({
      success: true,
      token,
      data: {
        user: userResponse
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

app.get('/api/auth/me', protect, (req, res) => {
  const userResponse = { ...req.user };
  delete userResponse.password;
  
  res.status(200).json({
    success: true,
    data: {
      user: userResponse
    }
  });
});

// Rotas de tarefas
app.get('/api/tasks', protect, (req, res) => {
  const userTasks = tasks.filter(t => t.userId === req.user.id);
  
  res.status(200).json({
    success: true,
    data: {
      tasks: userTasks,
      pagination: {
        page: 1,
        limit: 10,
        total: userTasks.length,
        pages: 1
      }
    }
  });
});

app.get('/api/tasks/stats', protect, (req, res) => {
  const userTasks = tasks.filter(t => t.userId === req.user.id);
  const completedTasks = userTasks.filter(t => t.status === 'completed');
  const failedTasks = userTasks.filter(t => t.status === 'failed');
  
  // Tarefas do mês atual
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyTasks = userTasks.filter(t => {
    const taskDate = new Date(t.createdAt);
    return taskDate.getMonth() === currentMonth && taskDate.getFullYear() === currentYear;
  });

  res.status(200).json({
    success: true,
    data: {
      overall: {
        totalTasks: userTasks.length,
        completedTasks: completedTasks.length,
        failedTasks: failedTasks.length,
        totalCreditsUsed: userTasks.reduce((sum, t) => sum + (t.creditsUsed || 1), 0),
        avgProcessingTime: 45
      },
      monthly: {
        monthlyTasks: monthlyTasks.length,
        monthlyCredits: monthlyTasks.reduce((sum, t) => sum + (t.creditsUsed || 1), 0)
      }
    }
  });
});

app.post('/api/tasks', protect, (req, res) => {
  try {
    const { title, description, type, aiModel, input, priority } = req.body;

    // Verificar créditos
    if (req.user.credits < 1) {
      return res.status(402).json({
        success: false,
        message: 'Créditos insuficientes',
        creditsRequired: 1,
        creditsAvailable: req.user.credits
      });
    }

    // Criar tarefa
    const task = {
      id: nextTaskId++,
      userId: req.user.id,
      title,
      description,
      type: type || 'text_generation',
      aiModel: aiModel || 'gpt-3.5-turbo',
      input: input || {},
      priority: priority || 'normal',
      status: 'pending',
      creditsUsed: 1,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    tasks.push(task);

    // Debitar créditos
    req.user.credits -= 1;

    // Simular processamento
    setTimeout(() => {
      const taskIndex = tasks.findIndex(t => t.id === task.id);
      if (taskIndex !== -1) {
        tasks[taskIndex].status = 'processing';
        tasks[taskIndex].startedAt = new Date();
        
        // Simular conclusão após 5 segundos
        setTimeout(() => {
          const finalTaskIndex = tasks.findIndex(t => t.id === task.id);
          if (finalTaskIndex !== -1) {
            tasks[finalTaskIndex].status = 'completed';
            tasks[finalTaskIndex].completedAt = new Date();
            tasks[finalTaskIndex].output = {
              result: `Resultado simulado para a tarefa: ${title}. Esta é uma demonstração do sistema Nebula AI funcionando corretamente!`,
              metadata: {
                model: aiModel || 'gpt-3.5-turbo',
                tokensUsed: 150,
                finishReason: 'stop'
              }
            };
          }
        }, 5000);
      }
    }, 1000);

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
});

app.get('/api/tasks/:id', protect, (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id) && t.userId === req.user.id);
  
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
});

// Rota de health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Nebula AI API está funcionando!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Rota para informações dos planos
app.get('/api/plans', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      plans: [
        {
          id: 'nebula_lite',
          name: 'Nebula Lite',
          price: 0,
          currency: 'BRL',
          interval: 'month',
          features: [
            '50 tarefas por mês',
            'Modelos básicos de AI',
            'Suporte por email',
            '100 créditos máximo'
          ],
          limits: {
            monthlyTasks: 50,
            maxCredits: 100,
            models: ['gpt-3.5-turbo']
          }
        },
        {
          id: 'nebula',
          name: 'Nebula',
          price: 30,
          currency: 'BRL',
          interval: 'month',
          features: [
            '500 tarefas por mês',
            'Modelos avançados de AI',
            'Suporte prioritário',
            'Prompts personalizados',
            '1.000 créditos máximo'
          ],
          limits: {
            monthlyTasks: 500,
            maxCredits: 1000,
            models: ['gpt-3.5-turbo', 'gpt-4', 'claude-3-sonnet']
          }
        },
        {
          id: 'nebula_ultra',
          name: 'Nebula Ultra',
          price: 50,
          currency: 'BRL',
          interval: 'month',
          features: [
            'Tarefas ilimitadas',
            'Todos os modelos de AI',
            'Suporte dedicado',
            'Prompts personalizados',
            'Acesso à API',
            'Fila prioritária',
            '10.000 créditos máximo'
          ],
          limits: {
            monthlyTasks: -1,
            maxCredits: 10000,
            models: ['gpt-3.5-turbo', 'gpt-4', 'claude-3-sonnet', 'claude-3-opus']
          }
        }
      ]
    }
  });
});

// Servir arquivos estáticos do frontend
const frontendPath = path.join(__dirname, '../../web/dist');
app.use(express.static(frontendPath));

// Rota catch-all para SPA (Single Page Application)
app.get('*', (req, res) => {
  // Se não for uma rota da API, servir o index.html
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(frontendPath, 'index.html'));
  } else {
    res.status(404).json({
      success: false,
      message: `Rota ${req.originalUrl} não encontrada`
    });
  }
});

// Middleware global de tratamento de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Erro interno do servidor',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor Nebula AI rodando na porta ${PORT}`);
  console.log(`📱 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔗 CORS habilitado para: ${process.env.WEB_URL || 'http://localhost:3000'}`);
  
  // Criar usuário de demonstração
  setTimeout(async () => {
    const demoPassword = await bcrypt.hash('demo123', 12);
    users.push({
      id: nextUserId++,
      name: 'Usuário Demo',
      email: 'demo@nebula.ai',
      password: demoPassword,
      plan: 'nebula',
      credits: 50,
      createdAt: new Date(),
      lastLogin: new Date()
    });
    console.log('👤 Usuário demo criado: demo@nebula.ai / demo123');
  }, 1000);
});