const express = require('express');
const path = require('path');

const indexRoutes = require('./routes/index');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parsing for form/JSON submissions
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static assets (css, js, images)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRoutes);
app.use('/api/contact', contactRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', {
    pageTitle: 'Page Not Found | DC Technology Company Limited',
  });
});

app.listen(PORT, () => {
  console.log(`DC Technology website running at http://localhost:${PORT}`);
});
