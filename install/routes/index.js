var express = require('express');
var router = express.Router();
const movie = require("./models/movies");

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.post('/add',function(req,res){
  var p1 =req.body;
  movie.create(p1)
  .then(()=>res.json({"status":"movie is added successfully"}))
  .catch((err)=>console.log(err))
})
module.exports = router;
