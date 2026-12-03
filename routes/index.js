
var express = require('express');
const Movie = require('../models/movie');
var router = express.Router();

// Home route
router.get('/', (req, res) => {
  res.json({
    message: "Movie Ticket Backend is running successfully"
  });
});

// View all movies
router.get('/view', (req, res) => {
  Movie.find({})
    .then((data) => res.json(data))
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
});

// Add movie
router.post('/add', (req, res) => {
  var p1 = req.body;

  Movie.create(p1)
    .then(() => {
      res.json({ status: "movie added successfully" });
    })
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
});

// Search movies
router.get('/Movie', (req, res) => {
  const { search } = req.query;

  if (!search) {
    return res.status(400).json({
      message: "Please provide a search value"
    });
  }

  Movie.find({
    $or: [
      { movieName: { $regex: search, $options: 'i' } },
      { moviereleasedate: { $regex: search, $options: 'i' } },
      { movielocation: { $regex: search, $options: 'i' } }
    ]
  })
    .then((data) => res.json(data))
    .catch((err) => {
      res.status(500).json({ message: err.message });
    });
});

module.exports = router;
