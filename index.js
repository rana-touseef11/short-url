const express = require('express');
const morgan = require('morgan');
const app = express();
require('dotenv').config();
require('./conn/db')
const port = process.env.PORT || 3001;

app.use(express.json());
app.use(morgan('dev'));

require('./routers')(app);

app.listen(port, () => console.log('server is listen at....', port));
