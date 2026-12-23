var arr=[1,2,4,5]
//forEach
arr.forEach(function(val){
  console.log(val+' Hello')
})

//map->returns new array  
var newArr=arr.map(val => val+12)
console.log(newArr)

//filter->returns new array based on certain conditions and returns only true and false;
let ans=arr.filter(function(val){
  if(val>3) { return true }
  else { return false;}
})

console.log(ans)

//indexOf->returns index of the element in the array
//find->returns the first element in the array that satisfies the provided testing function
let index=arr.indexOf(4)
console.log(index)

var value=arr.find(function(val){
  if(val===2) return val;
})
console.log(value)

//Object
var obj={
  name:'Adi',
  age:12
}

function abcd(a,b,c){

}