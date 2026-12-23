const express=require('express');
const app=express();
const path=require('path');

//parser
app.use(express.json());
app.use(express.urlencoded({extended:true}))
//public static files-images,CSS,JS
app.use(express.static(path.join(__dirname,'public')))
//backend will render/show ejs pages
app.set('view engine','ejs')


app.get('/',function(req,res){
  // res.render("page to render")
  res.render("index")
})


//Dynamic Routing
app.get('/profile/:username',function(req,res){
  res.send(`Welcome!!, ${req.params.username}`)
})

app.listen(3000,function(){
  console.log("it is running!!")
})