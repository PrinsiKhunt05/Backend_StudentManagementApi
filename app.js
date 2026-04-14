var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors')

var indexRouter = require('./routes/index');
var AuthRouter = require('./routes/authroute');
var StudentRouter = require('./routes/studentroute');
var MarksRouter = require('./routes/marksroute');

var app = express();

const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/crudApi')
.then(() => {
    console.log("connect successfull");
})
.catch((error) => {
    console.log(error);
})

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(cors())
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ROUTES
app.use('/', indexRouter);
app.use('/auth',AuthRouter);
app.use('/student',StudentRouter);
app.use('/marks',MarksRouter);

// error handler
app.use(function(req, res, next) {
  next(createError(404));
});

app.use(function(err, req, res, next) {
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;