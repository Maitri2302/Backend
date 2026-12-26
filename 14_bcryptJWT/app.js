const express = require('express');
const app = express();

const cookieParser=require('cookie-parser')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken');

app.use(cookieParser())

app.get('/',(req,res)=>{
  //res.cookie("name","a")
  bcrypt.genSalt(10,function(err,salt){
    bcrypt.hash("passwordcanbeanything",salt,function(err,hash){
      //store hash in our password DB
      console.log(hash)
    })
  })
  res.send("done")
})

app.get('/read',(req,res)=>{
  //console.log(req.cookies)
  const token=jwt.sign({email:"a@gmail.com"},"secretString" )

  console.log(token)

  res.cookie("token",token)

  res.send("done")
})

app.get('/readcookies',(req,res)=>{
  let data=jwt.verify(req.cookies.token,"secretString");
  
  console.log(data);
  res.send(data);
})

app.listen(3000);