const express=require('express');
const app=express();

const userModel=require('./usermodel');

app.get('/',(req,res)=>{
  res.send('Heyy')
});

app.get('/create',async (req,res)=>{
  let createdUser=await userModel.create({
    name:"Aman",
    email:"Am@gmail.com",
    username:"ami"
  })

  res.send(createdUser);
})
  
app.get('/update', async (req, res) => {
    let updatedUser = await userModel.findOneAndUpdate(
        { username: "adi" },
        { name: "Aditya Bharadwaj" },
        { returnDocument: 'after' }
    );

    res.send(updatedUser);
});

app.get('/read',async (req,res)=>{
  let users=await userModel.find();
  res.send(users);
})

//
// app.get('/read',async (req,res)=>{
//   let user=await userModel.findOne ({username:"adi"})
//   res.send(user)
// })

app.get('/delete',async(req,res)=>{
  let users=await userModel.findOneAndDelete({username:"ami"})
  res.send(users)
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});