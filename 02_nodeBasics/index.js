const fs=require('fs');
// fs.writeFile("hey.txt","Hello!!",function(err){
//   if(err) console.error(err);
//   else console.log("done")
// })
// fs.appendFile("hey.txt","How are you??",function(err){
//   if(err) console.error(err)
//   else console.log("append Done")
// })

// fs.copyFile("hey.txt","./copy.txt",function(err){
//   if(err) console.error(err.name)
//   else console.log("copy done")  
// })

fs.unlink("copy.txt",function(err){
  if(err) console.error(err)
  else console.log("deleted!!")
})