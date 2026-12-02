const { default: mongoose } = require("mongoose")
var ProductSchema = new mongoose.Schema
    ({
        movieName: String,
        movieLocation: String,
        movieReleasedate: String,
        moviePrice: Number,
        movieCast: String
    })
const movie = mongoose.model("movie", ProductSchema);
module.exports = movie;