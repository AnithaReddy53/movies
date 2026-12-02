const { default: mongoose } = require('mongoose');
var MovieSchema = new mongoose.Schema
    ({
        movieName: String,
        movieticketprice: Number,
        moviereleasedate: String,
        moviecast: String,
        movielocation: String,
    })
var Movie = mongoose.model('Movie', MovieSchema);
module.exports = Movie;