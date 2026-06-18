require('dotenv').config();
const express = require('express');
const connectDb = require('./config/db');
const passport = require('passport');

require('./config/passport')(passport);

const Dog = require('./models/Dog');
const dogRoute = require('./router/dogRoute');
const authRoute = require('./router/AuthRouter');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

app.use(passport.initialize());

connectDb();

app.use('/api/v1', dogRoute);
app.use('/auth', authRoute);

app.get('/', (req, res) => {
    res.send('Server is working');
});


app.use((err, req, res, next) => {
    console.error('Global Error Caught:', err);
    res.status(500).json({
        message: 'An internal server error occurred',
        error: err
    });
});

app.listen(PORT, () => {
    console.log(`Server started and listening on port ${PORT}`);
});