const fruits = ["banana", "apple", "peach", "mango", "grapes"]
//using for loop to access fruits
for(let i=0; i < fruits.length; i++){
  console.log(fruits[i]);
  
}

//using for Of loop for accessing fruits(use const or let in for of loop bcs we have to define fruit first)
for(const fruit of fruits){
  console.log(fruit); 
}

//for of loop in string
const user = "kushal"
for(const letter of user){
  console.log(letter);
  
}

//we can use it with array also but not in object
//we have to use for in loop in objects
const person = {
  firstName: "kushal",
  lastName: "kesarwani",
  age: 50,
  eyeColor: "blue",
  city: "banglore"
}
for(const key in person){
  console.log(key, ": ",person[key]); //we can access all value
}
//better way to access keys and values in objects
const personKeys = Object.keys(person);
const personValues = Object.values(person);
const personEntries = Object.entries(person)//both keys and values together
for(const key of personKeys){ //used for of loop here
  console.log(person[key]);
}



