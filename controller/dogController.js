const Dog = require('../models/Dog');

exports.addDog = async (req, res) => {
    try {
        const dog = await Dog.create({
            breedname: req.body.breedname,
            age: req.body.age,
            description: req.body.description,
            image: req.file ? req.file.path : null,
            origin: req.body.origin,
            lifespan: req.body.lifespan,
            temperament: req.body.temperament,
            size: req.body.size,
            weight: req.body.weight
        });

        res.status(201).json({
            message: 'Dog added successfully.',
            dog
        });
    } catch (err) {
        res.status(500).json({
            message: 'Failed to add dog.',
            error: err.message
        });
    }
};

exports.getAll = async (req, res) => {
    try {
        const dogList = await Dog.find();
        res.status(200).json({
            message: 'Retrieved details of all dogs.',
            dogs: dogList
        });
    } catch (err) {
        res.status(500).json({
            message: 'Failed to retrieve dogs.',
            error: err.message
        });
    }
};

exports.getById = async (req, res) => {
    try {
        const dog = await Dog.findById(req.params.id);

        if (!dog) {
            return res.status(404).json({
                message: 'Dog not found.'
            });
        }

        res.status(200).json({
            message: 'Retrieved dog details.',
            dog
        });
    } catch (err) {
        res.status(500).json({
            message: 'Failed to retrieve dog.',
            error: err.message
        });
    }
};

exports.updateDog = async (req, res) => {
    try {
        // If a new image was uploaded, assign its Cloudinary URL to req.body.image
        if (req.file) {
            req.body.image = req.file.path;
        }

        const dog = await Dog.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!dog) {
            return res.status(404).json({ message: 'Dog not found.' });
        }

        res.status(200).json({
            message: 'Dog updated successfully.',
            dog
        });
    } catch (err) {
        res.status(500).json({
            message: 'An error occurred while updating the dog.',
            error: err.message
        });
    }
};

exports.deleteDog = async (req, res) => {
    try {
        const dog = await Dog.findByIdAndDelete(req.params.id);
        
        if (!dog) {
            return res.status(404).json({ message: 'Dog not found.' });
        }

        res.status(200).json({
            message: 'Dog deleted successfully.'
        });
    } catch (err) {
        res.status(500).json({
            message: 'An error occurred while deleting the dog.',
            error: err.message
        });
    }
};
