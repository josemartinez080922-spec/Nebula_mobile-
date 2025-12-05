require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/database');

// Importar rotas
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

const app = express();

// Conectar ao banco de dados
connectDB();

// Middlewares de segurança
app.use(helmet());

// CORS
app.use(cors({
  origin: [
    process.env.WEB_URL || 'http://localhost:3000',
    process.env.MOBILE_URL || 'exp://localhost:19000'
  ],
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

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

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

// Middleware para rotas não encontradas
app.all('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Rota ${req.originalUrl} não encontrada`
  });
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
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📱 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
});