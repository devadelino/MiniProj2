const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const sponsorSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    website: {
        type: String,
        default: ''
    },
    logo: {
        type: String,
        default: ''
    },
    description: {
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
    CONFIG.mongodb.collections.sponsor,
    sponsorSchema,
    CONFIG.mongodb.collections.sponsor
);