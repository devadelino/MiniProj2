const mongoose = require('mongoose');
const crypto = require('crypto');
const CONFIG = require('../config/config');

async function main() {
    await mongoose.connect(CONFIG.mongodb.uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });

    const users = mongoose.connection.collection('users');
    const missing = await users.find({
        $or: [
            { 'auth.public_key': { $in: [null, ''] } },
            { 'auth.private_key': { $in: [null, ''] } }
        ]
    }).toArray();

    for (const user of missing) {
        await users.updateOne({ _id: user._id }, {
            $set: {
                'auth.public_key': crypto.randomBytes(32).toString('hex'),
                'auth.private_key': crypto.randomBytes(64).toString('hex')
            }
        });
    }

    console.log('Utilizadores corrigidos:', missing.length);
    await mongoose.disconnect();
}

main().catch(async error => {
    console.error(error);
    await mongoose.disconnect();
    process.exit(1);
});