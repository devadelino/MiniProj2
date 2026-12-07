const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const expertSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        default: '',
        trim: true,
        lowercase: true
    },
    institution: {
        type: String,
        default: ''
    },
    specialty: {
        type: String,
        default: ''
    },
    speciesOrFamily: {
        type: String,
        default: ''
    },
    photo: {
        type: String,
        default: ''
    },
    biography: {
        type: String,
        default: ''
    },
    animals: [{
        type: Schema.Types.ObjectId,
        ref: CONFIG.mongodb.collections.animal
    }]
}, {
    timestamps: true
});

module.exports = global.mongoConnection.model(
    CONFIG.mongodb.collections.expert,
    expertSchema,
    CONFIG.mongodb.collections.expert
);