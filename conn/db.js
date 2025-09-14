const { connect } = require('mongoose');

connect(process.env.MONGO_DB)
  .then(() => console.log('db connected....'))
  .catch((error) => console.error('DB connetion error....', error));