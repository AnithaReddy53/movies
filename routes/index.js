var express = require('express');
const Movie = require('../models/movie');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/view',(req,res)=>{
  Movie.find({})
  .then((data)=>res.json(data))
  .catch((err)=>console.log(err))
});
router.post('/add',(req,res)=>{
  var p1=req.body;
  Movie.create(p1)
  .then(()=>res.json({"status":"movie added successfully"}))
  .catch((err)=>console.log(err))
});
router.get('/Movie',(req,res)=>{
  const {search} = req.query;
  Movie.find({
    $or:[{movieName:{$regex:search,$options:'i'}
    },
    {
      moviereleasedate:{$regex:search,$options:'i'}
    },
    {
      movielocation:{$regex:search,$options:'i'}
    }
  ]
  })
  .then((data)=>res.json(data))
  .catch((err)=>console.log(err))
})

module.exports = router;