// core modules
const path = require("path");

module.exports = path.dirname(require.main.filename); // Get the directory name of the main module (the entry point of the application)
