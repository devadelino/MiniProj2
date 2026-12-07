
const express = require('express');
const router = express.Router();

const {
    body,
    param,
    sanitizeBody
} = require('express-validator');

const SponsorController = require('../controllers/sponsor.controller');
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
        message: 'Apenas administradores podem gerir patrocinadores.'
    });
}


router.use(AuthController.checkAuth, adminOnly);

const sponsorSanitization = [
    sanitizeBody('name').trim(),
    sanitizeBody('email').trim().normalizeEmail(),
    sanitizeBody('website').trim(),
    sanitizeBody('logo').trim(),
    sanitizeBody('description').trim()
];


// Validação dos dados
const sponsorValidation = [
    body('name')
        .isString()
        .custom(value => typeof value === 'string' && value.trim().length > 0)
        .isLength({ max: 120 }),

    body('email').isEmail(),

    body('website')
        .optional({ checkFalsy: true })
        .isURL({ require_protocol: true }),

    body('logo')
        .optional({ checkFalsy: true })
        .isURL({ require_protocol: true }),

    body('description')
        .optional({ checkFalsy: true })
        .isString()
        .isLength({ max: 1000 }),

    body('animals').optional().isArray(),

    body('animals.*').optional().isMongoId()
];


// list e criar sponsor
router.route('/')
    .get(SponsorController.get)
    .post(
        [...sponsorSanitization, ...sponsorValidation],
        SponsorController.create
    );


// Ver, edit, remover sponsor
router.route('/:id')
    .get(
        [param('id').isMongoId()],
        SponsorController.getOne
    )
    .put(
        [
            param('id').isMongoId(),
            ...sponsorSanitization,
            ...sponsorValidation
        ],
        SponsorController.update
    )
    .delete(
        [param('id').isMongoId()],
        SponsorController.delete
    );

module.exports = router;
