const Expert = require('../models/expert.model');
const Animal = require('../models/animal.model');
const { validationResult } = require('express-validator');

function sendError(res, status, code, message) {
    return res.status(status).send({
        http: status,
        code: code,
        type: 'error',
        message: message
    });
}

function getValidationErrors(req, res) {
    const errors = validationResult(req).array();
    if (errors.length === 0) return false;

    res.status(400).send({
        http: 400,
        code: 'ExpertValidationError',
        type: 'error',
        body: errors
    });
    return true;
}

function getAnimalIds(body) {
    const ids = Array.isArray(body.animals) ? body.animals : [];
    return Array.from(new Set(ids.map(id => String(id))));
}

function checkAnimals(ids, callback) {
    if (ids.length === 0) return callback(null, []);

    Animal.find({ _id: { $in: ids } }).select('_id').exec((error, animals) => {
        if (error) return callback(error);
        if (animals.length !== ids.length) {
            return callback(null, null);
        }
        callback(null, ids);
    });
}

function buildExpertData(body, animalIds) {
    return {
        name: String(body.name || '').trim(),
        email: String(body.email || '').trim().toLowerCase(),
        institution: String(body.institution || '').trim(),
        specialty: String(body.specialty || '').trim(),
        speciesOrFamily: String(body.speciesOrFamily || '').trim(),
        photo: String(body.photo || '').trim(),
        biography: String(body.biography || '').trim(),
        animals: animalIds
    };
}

exports.get = (req, res) => {
    Expert.find({})
        .populate('animals', 'name group')
        .sort({ name: 1 })
        .exec((error, experts) => {
            if (error) return sendError(res, 500, 'ExpertReadError', 'Não foi possível obter os especialistas.');

            return res.status(200).send({
                http: 200,
                code: experts.length ? 'ExpertsFound' : 'NoExperts',
                type: 'success',
                body: experts
            });
        });
};

exports.getOne = (req, res) => {
    if (getValidationErrors(req, res)) return;

    Expert.findById(req.params.id)
        .populate('animals', 'name group')
        .exec((error, expert) => {
            if (error) return sendError(res, 500, 'ExpertReadError', 'Não foi possível obter o especialista.');
            if (!expert) return sendError(res, 404, 'ExpertNotFound', 'Especialista não encontrado.');

            return res.status(200).send({
                http: 200,
                code: 'ExpertFound',
                type: 'success',
                body: expert
            });
        });
};

exports.create = (req, res) => {
    if (getValidationErrors(req, res)) return;

    const animalIds = getAnimalIds(req.body);
    checkAnimals(animalIds, (error, validIds) => {
        if (error) return sendError(res, 500, 'ExpertAnimalCheckError', 'Não foi possível validar os animais relacionados.');
        if (validIds === null) return sendError(res, 400, 'InvalidAnimals', 'Um ou mais animais selecionados não existem.');

        new Expert(buildExpertData(req.body, validIds)).save((saveError, expert) => {
            if (saveError) return sendError(res, 500, 'ExpertCreateError', 'Não foi possível criar o especialista.');

            return Expert.findById(expert._id)
                .populate('animals', 'name group')
                .exec((readError, createdExpert) => {
                    if (readError) return sendError(res, 500, 'ExpertReadError', 'O especialista foi criado, mas não foi possível obter os seus dados.');

                    return res
                        .header('Location', '/experts/' + expert._id)
                        .status(201)
                        .send({
                            http: 201,
                            code: 'ExpertCreated',
                            type: 'success',
                            body: createdExpert
                        });
                });
        });
    });
};

exports.update = (req, res) => {
    if (getValidationErrors(req, res)) return;

    const animalIds = getAnimalIds(req.body);
    checkAnimals(animalIds, (error, validIds) => {
        if (error) return sendError(res, 500, 'ExpertAnimalCheckError', 'Não foi possível validar os animais relacionados.');
        if (validIds === null) return sendError(res, 400, 'InvalidAnimals', 'Um ou mais animais selecionados não existem.');

        Expert.findByIdAndUpdate(
            req.params.id,
            { $set: buildExpertData(req.body, validIds) },
            { new: true, runValidators: true }
        )
            .populate('animals', 'name group')
            .exec((updateError, expert) => {
                if (updateError) return sendError(res, 500, 'ExpertUpdateError', 'Não foi possível atualizar o especialista.');
                if (!expert) return sendError(res, 404, 'ExpertNotFound', 'Especialista não encontrado.');

                return res.status(200).send({
                    http: 200,
                    code: 'ExpertUpdated',
                    type: 'success',
                    body: expert
                });
            });
    });
};

exports.delete = (req, res) => {
    if (getValidationErrors(req, res)) return;

    Expert.findByIdAndRemove(req.params.id, (error, expert) => {
        if (error) return sendError(res, 500, 'ExpertDeleteError', 'Não foi possível remover o especialista.');
        if (!expert) return sendError(res, 404, 'ExpertNotFound', 'Especialista não encontrado.');

        return res.status(200).send({
            http: 200,
            code: 'ExpertDeleted',
            type: 'success'
        });
    });
};