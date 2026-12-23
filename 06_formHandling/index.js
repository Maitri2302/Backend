const express = require('express');
const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS configuration
app.set('view engine', 'ejs');

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Home route
app.get('/', (req, res) => {
    res.render('index');
});


//Dynmic Routing
app.get("/profile/:username",function(req,res){
  
  res.send(`Welcome, ${req.params.username}`);
})

app.get("/profile/:username/:age",function(req,res){
  res.send(`welcome,${req.params.username} ${req.params.age}`);
})

// Start server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
