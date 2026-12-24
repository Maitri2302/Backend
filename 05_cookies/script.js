const express=require('require')
const app=express()

app.use(express.json());
app.use(express.urlencoded({extended:true}));

// app.use(function(req,res,next){
//   console.log("");
//   next();
// })

app.get("/",function(req,res){
  res.send("Working with Cookies and Sessions...")
})

app.listen(3000)