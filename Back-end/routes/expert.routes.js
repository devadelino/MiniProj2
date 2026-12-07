const express = require('express');
const router = express.Router();

const {
    body,
    param,
    sanitizeBody
} = require('express-validator');

const ExpertController = require('../controllers/expert.controller');
const AuthController = require('../controllers/auth.controller');

// Verificar se o utilizador é administrador
function adminOnly(req, res, next) {
    if (req.user && req.user.type === 'admin') {
        return next();
    }

    return res.status(403).send({
        http: 403,
        code: 'AdminOnly',
        type: 'error',
        message: 'Apenas administradores podem gerir especialistas.'
    });
}

router.use(AuthController.checkAuth, adminOnly);

const expertSanitization = [
    sanitizeBody('name').trim(),
    sanitizeBody('email').trim(),
    sanitizeBody('institution').trim(),
    sanitizeBody('specialty').trim(),
    sanitizeBody('speciesOrFamily').trim(),
    sanitizeBody('photo').trim(),
    sanitizeBody('biography').trim()
];

// Validação dos dados (só o nome é obrigatório)
const expertValidation = [
    body('name')
        .isString()
        .custom(value => typeof value === 'string' && value.trim().length > 0)
        .isLength({ max: 120 }),

    body('email')
        .optional({ checkFalsy: true })
        .isEmail(),

    body('institution')
        .optional({ checkFalsy: true })
        .isString()
        .isLength({ max: 160 }),

    body('specialty')
        .optional({ checkFalsy: true })
        .isString()
        .isLength({ max: 160 }),

    body('speciesOrFamily')
        .optional({ checkFalsy: true })
        .isString()
        .isLength({ max: 160 }),

    body('photo')
        .optional({ checkFalsy: true })
        .isURL({ require_protocol: true }),

    body('biography')
        .optional({ checkFalsy: true })
        .isString()
        .isLength({ max: 2000 }),

    body('animals').optional().isArray(),

    body('animals.*').optional().isMongoId()
];

// listar e criar especialista
router.route('/')
    .get(ExpertController.get)
    .post(
        [...expertSanitization, ...expertValidation],
        ExpertController.create
    );

// ver, editar, remover especialista
router.route('/:id')
    .get(
        [param('id').isMongoId()],
        ExpertController.getOne
    )
    .put(
        [
            param('id').isMongoId(),
            ...expertSanitization,
            ...expertValidation
        ],
        ExpertController.update
    )
    .delete(
        [param('id').isMongoId()],
        ExpertController.delete
    );

module.exports = router;