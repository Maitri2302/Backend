const express=require('express');
const app=express();
const userModel=require("./models/user")
const postModel=require("./models/posts")

app.get('/',(req,res)=>{
  res.send("Hello")
});

app.get('/create',async (req,res)=>{
  let user=await userModel.create({
    username:'Adi',
    age:22,
    email:'adi@gmail.com'
  })

  res.send(user)
});

app.get('/post/create',async (req,res)=>{
  let post=await postModel.create({
    postdata:'data',
    user:"6b321f291f89935ae1caca38"
  })

  let user=await userModel.findOne({_id:"6b321f291f89935ae1caca38"});
  user.posts.push(post._id);
  await user.save();

  res.send({post,user});
});

app.listen(3000);