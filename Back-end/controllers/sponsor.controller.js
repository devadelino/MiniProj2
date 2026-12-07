const Sponsor = require('../models/sponsor.model');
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
        code: 'SponsorValidationError',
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

function buildSponsorData(body, animalIds) {
    return {
        name: String(body.name || '').trim(),
        email: String(body.email || '').trim().toLowerCase(),
        website: String(body.website || '').trim(),
        logo: String(body.logo || '').trim(),
        description: String(body.description || '').trim(),
        animals: animalIds
    };
}

exports.get = (req, res) => {
    Sponsor.find({})
        .populate('animals', 'name group')
        .sort({ name: 1 })
        .exec((error, sponsors) => {
            if (error) return sendError(res, 500, 'SponsorReadError', 'Não foi possível obter os patrocinadores.');

            return res.status(200).send({
                http: 200,
                code: sponsors.length ? 'SponsorsFound' : 'NoSponsors',
                type: 'success',
                body: sponsors
            });
        });
};

exports.getOne = (req, res) => {
    if (getValidationErrors(req, res)) return;

    Sponsor.findById(req.params.id)
        .populate('animals', 'name group')
        .exec((error, sponsor) => {
            if (error) return sendError(res, 500, 'SponsorReadError', 'Não foi possível obter o patrocinador.');
            if (!sponsor) return sendError(res, 404, 'SponsorNotFound', 'Patrocinador não encontrado.');

            return res.status(200).send({
                http: 200,
                code: 'SponsorFound',
                type: 'success',
                body: sponsor
            });
        });
};

exports.create = (req, res) => {
    if (getValidationErrors(req, res)) return;

    const animalIds = getAnimalIds(req.body);
    checkAnimals(animalIds, (error, validIds) => {
        if (error) return sendError(res, 500, 'SponsorAnimalCheckError', 'Não foi possível validar os animais associados.');
        if (validIds === null) return sendError(res, 400, 'InvalidAnimals', 'Um ou mais animais selecionados não existem.');

        new Sponsor(buildSponsorData(req.body, validIds)).save((saveError, sponsor) => {
            if (saveError) return sendError(res, 500, 'SponsorCreateError', 'Não foi possível criar o patrocinador.');

            return Sponsor.findById(sponsor._id)
                .populate('animals', 'name group')
                .exec((readError, createdSponsor) => {
                    if (readError) return sendError(res, 500, 'SponsorReadError', 'O patrocinador foi criado, mas não foi possível obter os seus dados.');

                    return res
                        .header('Location', '/sponsors/' + sponsor._id)
                        .status(201)
                        .send({
                            http: 201,
                            code: 'SponsorCreated',
                            type: 'success',
                            body: createdSponsor
                        });
                });
        });
    });
};

exports.update = (req, res) => {
    if (getValidationErrors(req, res)) return;

    const animalIds = getAnimalIds(req.body);
    checkAnimals(animalIds, (error, validIds) => {
        if (error) return sendError(res, 500, 'SponsorAnimalCheckError', 'Não foi possível validar os animais associados.');
        if (validIds === null) return sendError(res, 400, 'InvalidAnimals', 'Um ou mais animais selecionados não existem.');

        Sponsor.findByIdAndUpdate(
            req.params.id,
            { $set: buildSponsorData(req.body, validIds) },
            { new: true, runValidators: true }
        )
            .populate('animals', 'name group')
            .exec((updateError, sponsor) => {
                if (updateError) return sendError(res, 500, 'SponsorUpdateError', 'Não foi possível atualizar o patrocinador.');
                if (!sponsor) return sendError(res, 404, 'SponsorNotFound', 'Patrocinador não encontrado.');

                return res.status(200).send({
                    http: 200,
                    code: 'SponsorUpdated',
                    type: 'success',
                    body: sponsor
                });
            });
    });
};

exports.delete = (req, res) => {
    if (getValidationErrors(req, res)) return;

    Sponsor.findByIdAndRemove(req.params.id, (error, sponsor) => {
        if (error) return sendError(res, 500, 'SponsorDeleteError', 'Não foi possível remover o patrocinador.');
        if (!sponsor) return sendError(res, 404, 'SponsorNotFound', 'Patrocinador não encontrado.');

        return res.status(200).send({
            http: 200,
            code: 'SponsorDeleted',
            type: 'success'
        });
    });
};
