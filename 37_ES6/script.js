//default parameters
function multiply(a, b = 1) { //by defualt 1
  return a * b;
}

multiply(2, 5) //10
multiply(2) //2 * 1 => 2
multiply(2, undefined)// 2
multiply(2, null) //0


//give random number between 1 to numberofsides i have provide
function rollDie(numberofSides = 6) {
  return Math.floor(Math.random() * 6) + 1
}

rollDie(9);


//spread operator => used to combine two arrays or object

//arrays
const nums1 = [1, 2, 3, 4]
const nums2 = [5, 5, 7, 8, 9, 10]
 //combined array
const joinedArray = nums1.concat(nums2);
console.log(joinedArray);

//another way using spread(easy and better)
//string also can be spread
const myName = 'kushal';
const combinedArray = [...nums1, ...nums2, ...myName];
console.log(combinedArray);

//object
const user = {
  name: 'kushal',
  age: 20,
}

const updatedUser = {...user, city: 'prayagraj'}


//function
function add() {
  let sum = 0

  for(let i=0; i<arguments.length; i++) {
    sum = sum + arguments[i]
  }

  return sum
}

add(2, 4, 6, 7);
// add(joinedArray[0], joinedArray[1], joinedArray[2]); (not a good method)
//using spread to add
add(...joinedArray);



//rest parameter => used to take infinite number of parameter
//combine all value and convert it into array
const nums3 = [1, 2, 3, 4]

function add(...nums) { //rest parameter
  console.log(nums);
  let sum = 0

  for(let i=0; i<nums.length; i++) {
    sum = sum + nums[i]
  }

  return sum
}
//without using argument keywords
const result = add(...nums3, 8, 67)
console.log(result);

//using reduce to add
function add(...nums) {
  return nums.reduce((acc, curr) => acc + curr)
}
add(...nums3)

//also write like this
function add(...nums) {
  return [...arguments].reduce((acc, curr) => acc + curr)
}
add(...nums3)

function add(...nums) {
  return Array.from(arguments).reduce((acc, curr) => acc + curr)
}
add(...nums3)


//destructuring => used with arrays and objects

//arrays
const colors = ['red', 'green', 'yellow', 'pink', 'black']

// const color1 = colors[0]
// const color2 = colors[1]
// const color3 = colors[2]
//same code using destructuring
const [color1, color2, c, i, b, u] = colors
console.log(color1);//red
console.log(color2);//green
console.log(c);//yellow
console.log(i);//pink
console.log(b);//black
console.log(u);//undefined
//if i want yellow only
const [,,color3] = colors


//objects
const user = {
  name: 'kushal',
  age: 20,
  address: {
    city: 'allahabad',
    state: 'banglore',
  },
}

// const age = user.age
// const name = user.name
//using destructuring
//const name should be same as in object
const {name, age: userAge, job} = user
console.log(name);
console.log(age);//undefined show hoga hame userAge ko print karna hoga
console.log(userAge);
console.log(job);//undefined

const {address: {city}} = user
console.log(city);


//destructing using parameters
//objects
function intro(userobj) {
  console.log(userobj);
}

intro(user)


function intro({age, name}) {
  console.log(name,age);
}

intro(user)

//arrays
function printColors([a, b,, g]) {
  console.log(a, b, g);
}
printColors(colors);//

