//forEach method useed on array
//used to do loop on array
//no return value
//undefined return show
const fruits = ["banana", "apple", "peach", "mango", "graps"]

//using for of loop
// for(const fruit of fruits){
//   console.log(fruit);
// }

//using for each
fruits.forEach(function(fruit){
  console.log(fruit);

})

//using arrow fn 
fruits.forEach((fruit) => {
  console.log(fruit.toUpperCase); //5 times print in capital  letter
})

//for each me kuch bhi return kara lo uska output undefined ata hai