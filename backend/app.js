#!/usr/bin/env node

// This file is required by Phusion Passenger
// It loads the environment variables and starts the Express server

require('dotenv').config();
module.exports = require('./server.js');
