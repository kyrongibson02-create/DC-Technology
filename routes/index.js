const express = require('express');
const router = express.Router();

// Single-page home route - all sections live on one page with anchor links
router.get('/', (req, res) => {
  res.render('index', {
    pageTitle: 'DC Technology Company Limited | Computer Sales & Service',
    metaDescription:
      'DC Technology Company Limited offers expert computer sales, repairs, networking, and IT support services. Your trusted partner in technology solutions.',
  });
});

module.exports = router;
