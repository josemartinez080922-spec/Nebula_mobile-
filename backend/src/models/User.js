const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    trim: true,
    maxlength: [50, 'Nome não pode ter mais de 50 caracteres']
  },
  email: {
    type: String,
    required: [true, 'Email é obrigatório'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
  },
  password: {
    type: String,
    required: [true, 'Senha é obrigatória'],
    minlength: [6, 'Senha deve ter pelo menos 6 caracteres']
  },
  plan: {
    type: String,
    enum: ['nebula_lite', 'nebula', 'nebula_ultra'],
    default: 'nebula_lite'
  },
  credits: {
    type: Number,
    default: 10 // Créditos iniciais gratuitos
  },
  subscription: {
    stripeCustomerId: String,
    stripeSubscriptionId: String,
    status: {
      type: String,
      enum: ['active', 'inactive', 'cancelled', 'past_due'],
      default: 'inactive'
    },
    currentPeriodEnd: Date,
    cancelAtPeriodEnd: Boolean
  },
  usage: {
    totalTasks: { type: Number, default: 0 },
    monthlyTasks: { type: Number, default: 0 },
    lastResetDate: { type: Date, default: Date.now }
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  emailVerificationToken: String,
  passwordResetToken: String,
  passwordResetExpires: Date,
  lastLogin: Date,
  deviceTokens: [String], // Para notificações push
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true }
    },
    language: { type: String, default: 'pt-BR' }
  }
}, {
  timestamps: true
});

// Middleware para hash da senha antes de salvar
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Método para verificar senha
userSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

// Método para verificar se tem créditos suficientes
userSchema.methods.hasCredits = function(amount = 1) {
  return this.credits >= amount;
};

// Método para debitar créditos
userSchema.methods.debitCredits = function(amount = 1) {
  if (this.hasCredits(amount)) {
    this.credits -= amount;
    this.usage.totalTasks += 1;
    this.usage.monthlyTasks += 1;
    return true;
  }
  return false;
};

// Método para adicionar créditos
userSchema.methods.addCredits = function(amount) {
  this.credits += amount;
};

// Método para obter limites do plano
userSchema.methods.getPlanLimits = function() {
  const limits = {
    nebula_lite: {
      monthlyTasks: 50,
      maxCredits: 100,
      features: ['basic_ai', 'email_support']
    },
    nebula: {
      monthlyTasks: 500,
      maxCredits: 1000,
      features: ['advanced_ai', 'priority_support', 'custom_prompts']
    },
    nebula_ultra: {
      monthlyTasks: -1, // Ilimitado
      maxCredits: 10000,
      features: ['premium_ai', 'dedicated_support', 'custom_prompts', 'api_access', 'priority_queue']
    }
  };
  
  return limits[this.plan] || limits.nebula_lite;
};

module.exports = mongoose.model('User', userSchema);