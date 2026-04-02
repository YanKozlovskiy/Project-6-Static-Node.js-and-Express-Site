const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
const {projects} = require('./data.json');
app.use('/static', express.static(path.join(__dirname, 'public')));

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));


app.get('/', (req, res) => {
  res.render('index', { title: 'My Awesome App', projects });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'About Me' });
});

app.get('/projects/:id', (req, res, next) => {
  const { id } = req.params;
  const project = projects.find(p => p.id === parseInt(id));

  if (project) {
    res.render('project', { project });
  } else {
    const err = new Error('Project not found');
    err.status = 404;
    next(err);
  }
});

app.get('/500test', (req, res) => {
  res.render('secret');
});

app.use((req, res, next) => {
  const err = new Error('Page Not Found');
  err.status = 404;
  next(err);
});

app.use((err, req, res, next) => {
  err.status = err.status || 500;
  err.message = err.message || 'Internal Server Error';
  
  console.error(`Error Status: ${err.status} - ${err.message}`);
  res.status(err.status);
  if (err.status === 404) {
    res.render('page-not-found', {err});
  } else {
    res.render('error', {err});
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

