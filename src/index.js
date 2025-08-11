const express = require('express');
const { engine } = require('express-handlebars')
const morgan = require('morgan');
const path = require('path');
const app = express();
const port = 3000;

app.use(morgan('combined'));
app.use(express.static(path.join(__dirname, 'public')));
// Template engine
app.engine('handlebars', engine ());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'resources', 'views'));

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/new', (req, res) => {
  res.render('new');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
