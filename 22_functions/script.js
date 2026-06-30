// console.log('Hii');
// console.log('My name is kushal');
// console.log('I am a web developer.');
// console.log('***************************');
// console.log('Hii');
// console.log('My name is kushal');
// console.log('I am a web developer.');

//above code in function
//function do kaam karta hai , ek print karta hai input aur dusra result deta hai jo ki retun value ke through hota hai

//function definition
function introduceMe() {
  console.log("Hii");
  console.log("My name is kushal");
  console.log("I am a web developer.");
  return true;
}
//                  function call
// const returnValue = introduceMe();

//using fn multiple time
introduceMe();
console.log("*********************");
introduceMe();

//passing parameters and arguments
function introduceMe(username = "Procoder", profession = "Unemployed", age) {
  //agar kuch nhi pass kiya to procoder aur Unemployed ayega
  console.log("Hii,");
  console.log(`My name is ${username} || 'Procoder.`);
  console.log(`I am a ${profession}.`);
  console.log(`I am ${age} years old`);
}

introduceMe("kushal", "Student", 20);
introduceMe("som", "Software engineer", 22);
introduceMe("prashant", "Mechanical engineer", 21);
//here username is parameters
//som, prashant is arguments


//return value
// function addTwoNumbers() {
//   console.log(5 + 6);
// }

// addTwoNumbers(); //11 (its not a result)
//result will be undefined for this code bcs abhi ham return value nhi di hai


//giving return value
// function addTwoNumbers() {
//   return 5 + 6;
// }

// const result = addTwoNumbers();
// console.log(result); //11(its a result)


//giving return value with arguments and parameters
function addTwoNumbers(a, b) {
  return a + b;
}

const result = addTwoNumbers(5, 6);
console.log(result);//11

addTwoNumbers(addTwoNumbers(4, 6), addTwoNumbers(8, 12));//10, 20 = 30

//*we can return anything like objects strings array, fn also etc


//methods vs functions

//function
function add() {
  return a + b;
}

//jab ek fn ko object me rakha jata hai usse method kehte hai
const maths = {
  E: 2.7182828459045,
  a: function add(a, b) {
    return a + b
  },
  square: function(num) {
    return num * num
  },
  subtract(a, b) { //new js feature (small syntax)
    return a - b 
  },
  cube(num) {
    return num ** 3
  }
}
//method ko . ka use karke access karte hai
console.log(maths.a);
console.log(maths.square);
console.log(maths.subtract);
console.log(maths.cube);


