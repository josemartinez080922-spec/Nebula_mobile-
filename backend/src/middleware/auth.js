const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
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
    const user = await User.findById(decoded.id).select('-password');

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

const restrictTo = (...plans) => {
  return (req, res, next) => {
    if (!plans.includes(req.user.plan)) {
      return res.status(403).json({
        success: false,
        message: 'Acesso negado. Plano insuficiente.',
        requiredPlan: plans
      });
    }
    next();
  };
};

const checkCredits = (creditsRequired = 1) => {
  return (req, res, next) => {
    if (!req.user.hasCredits(creditsRequired)) {
      return res.status(402).json({
        success: false,
        message: 'Créditos insuficientes.',
        creditsRequired,
        creditsAvailable: req.user.credits
      });
    }
    next();
  };
};

const checkMonthlyLimit = async (req, res, next) => {
  try {
    const user = req.user;
    const limits = user.getPlanLimits();
    
    // Reset mensal se necessário
    const now = new Date();
    const lastReset = new Date(user.usage.lastResetDate);
    
    if (now.getMonth() !== lastReset.getMonth() || now.getFullYear() !== lastReset.getFullYear()) {
      user.usage.monthlyTasks = 0;
      user.usage.lastResetDate = now;
      await user.save();
    }
    
    // Verificar limite mensal (se não for ilimitado)
    if (limits.monthlyTasks !== -1 && user.usage.monthlyTasks >= limits.monthlyTasks) {
      return res.status(429).json({
        success: false,
        message: 'Limite mensal de tarefas atingido.',
        monthlyLimit: limits.monthlyTasks,
        currentUsage: user.usage.monthlyTasks
      });
    }
    
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Erro ao verificar limites.'
    });
  }
};

module.exports = {
  protect,
  restrictTo,
  checkCredits,
  checkMonthlyLimit
};