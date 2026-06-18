const express = require('express');
const multer = require('multer');
const { v2: cloudinary } = require('cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const passport = require('passport');
const { addDog, getAll, getById, updateDog, deleteDog } = require('../controller/dogController');

const router = express.Router();

// Configure Cloudinary with environment variables
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
});

// Configure Multer to use Cloudinary Storage
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'dog_images', // The folder name in your Cloudinary account
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
    },
});

const upload = multer({ storage: storage });

// Protect the routes using passport jwt strategy
router.post('/add/dog', passport.authenticate('jwt', { session: false }), upload.single('image'), addDog);
router.get('/get/dog', getAll);
router.get('/get/dog/:id', getById);
router.put('/update/dog/:id', passport.authenticate('jwt', { session: false }), upload.single('image'), updateDog);
router.delete('/del/dog/:id', passport.authenticate('jwt', { session: false }), deleteDog);

module.exports = router;
