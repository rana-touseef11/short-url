module.exports = (app) => {
  app.get('/health-check', (req, res) => res.sendStatus(200));

  app.use('/api/urls', require('./routes/urls'));
  app.use('/', require('./routes/urls'));
}