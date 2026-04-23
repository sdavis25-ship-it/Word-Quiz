const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/quiz', require('./routes/quiz'));

app.get('/', (req, res) => {
    res.redirect('/quiz');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});