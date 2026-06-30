//function declaration
// function square(num) {
//   return num * num;
// }

// square(4);

//same above code in fn expression
// const square = function(num) {
//   return num * num
// }

// square(5);

//arrow fn expression (best way)
const square = (num) => {
  return num * num;
   return num
}

//agar ek paremeter return karani hoto aise bhi kar sakte hai
const square = (num) => num * num;
const add = (a, b) => a + b;
const random = () => Math.random();
