const mongoose = require('mongoose');
const dogSchema = new mongoose.Schema({
    breedname: {
        type: String
    },
    age: {
        type: Number
    },
    description: {
        type: String
    },
    image: {
        type: String
    },
    origin: {
        type: String
    },
    lifespan: {
        type: String
    },
    temperament: {
        type: String
    },
    size: {
        type: String
    },
    weight: {
        type: String
    }
});

module.exports = mongoose.model('Dog', dogSchema);
