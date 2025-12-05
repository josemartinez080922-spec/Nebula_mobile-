const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Título da tarefa é obrigatório'],
    trim: true,
    maxlength: [200, 'Título não pode ter mais de 200 caracteres']
  },
  description: {
    type: String,
    required: [true, 'Descrição da tarefa é obrigatória'],
    maxlength: [2000, 'Descrição não pode ter mais de 2000 caracteres']
  },
  type: {
    type: String,
    enum: ['text_generation', 'code_generation', 'analysis', 'translation', 'summarization', 'custom'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'normal', 'high', 'urgent'],
    default: 'normal'
  },
  input: {
    text: String,
    files: [String], // URLs dos arquivos
    parameters: mongoose.Schema.Types.Mixed
  },
  output: {
    result: String,
    files: [String],
    metadata: mongoose.Schema.Types.Mixed
  },
  aiModel: {
    type: String,
    enum: ['gpt-3.5-turbo', 'gpt-4', 'claude-3-sonnet', 'claude-3-opus'],
    default: 'gpt-3.5-turbo'
  },
  creditsUsed: {
    type: Number,
    default: 1
  },
  processingTime: Number, // em segundos
  estimatedTime: Number, // em segundos
  startedAt: Date,
  completedAt: Date,
  error: {
    message: String,
    code: String,
    details: mongoose.Schema.Types.Mixed
  },
  feedback: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    helpful: Boolean
  }
}, {
  timestamps: true
});

// Índices para performance
taskSchema.index({ user: 1, status: 1 });
taskSchema.index({ user: 1, createdAt: -1 });
taskSchema.index({ status: 1, priority: -1, createdAt: 1 });

// Middleware para calcular tempo de processamento
taskSchema.pre('save', function(next) {
  if (this.isModified('status')) {
    if (this.status === 'processing' && !this.startedAt) {
      this.startedAt = new Date();
    } else if (this.status === 'completed' && this.startedAt && !this.completedAt) {
      this.completedAt = new Date();
      this.processingTime = Math.round((this.completedAt - this.startedAt) / 1000);
    }
  }
  next();
});

// Método para calcular custo em créditos baseado no tipo e modelo
taskSchema.methods.calculateCredits = function() {
  const baseCosts = {
    text_generation: 1,
    code_generation: 2,
    analysis: 3,
    translation: 1,
    summarization: 1,
    custom: 2
  };
  
  const modelMultipliers = {
    'gpt-3.5-turbo': 1,
    'gpt-4': 3,
    'claude-3-sonnet': 2,
    'claude-3-opus': 4
  };
  
  const baseCost = baseCosts[this.type] || 1;
  const multiplier = modelMultipliers[this.aiModel] || 1;
  
  return Math.ceil(baseCost * multiplier);
};

module.exports = mongoose.model('Task', taskSchema);