const express = require('express');
const { body } = require('express-validator');
const taskController = require('../controllers/taskController');
const { protect, checkCredits, checkMonthlyLimit } = require('../middleware/auth');

const router = express.Router();

// Middleware para proteger todas as rotas
router.use(protect);

// Validações
const createTaskValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 200 })
    .withMessage('Título deve ter entre 3 e 200 caracteres'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Descrição deve ter entre 10 e 2000 caracteres'),
  body('type')
    .isIn(['text_generation', 'code_generation', 'analysis', 'translation', 'summarization', 'custom'])
    .withMessage('Tipo de tarefa inválido'),
  body('aiModel')
    .optional()
    .isIn(['gpt-3.5-turbo', 'gpt-4', 'claude-3-sonnet', 'claude-3-opus'])
    .withMessage('Modelo AI inválido'),
  body('priority')
    .optional()
    .isIn(['low', 'normal', 'high', 'urgent'])
    .withMessage('Prioridade inválida')
];

const feedbackValidation = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Avaliação deve ser entre 1 e 5'),
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Comentário não pode ter mais de 500 caracteres'),
  body('helpful')
    .optional()
    .isBoolean()
    .withMessage('Campo helpful deve ser boolean')
];

// Rotas
router.get('/', taskController.getTasks);
router.get('/stats', taskController.getTaskStats);
router.get('/:id', taskController.getTask);

router.post('/', 
  createTaskValidation,
  checkMonthlyLimit,
  checkCredits(1), // Verificação básica, será recalculada no controller
  taskController.createTask
);

router.patch('/:id/cancel', taskController.cancelTask);
router.post('/:id/feedback', feedbackValidation, taskController.submitFeedback);

module.exports = router;