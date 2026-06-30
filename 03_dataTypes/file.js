// We can put any type in a variable. For example, a variable can at one moment be a string and then store a number:
let message = "hello";
messsage = 12334; //no error
//Programming languages that allow such things, such as JavaScript, are called “dynamically typed”

//infinity
alert(1/0); //infity
alert(Infinity); //infinity

//Nan (not a number)
alert( "not a number" / 2 ); //NaN
alert( NaN + 1 ); // NaN
alert( 3 * NaN ); // NaN
alert( "not a number" / 2 - 1 ); // NaN


//bigint =In JavaScript, the “number” type cannot safely represent integer values larger than (253-1) (that’s 9007199254740991), or less than -(253-1) for negatives.
// For example, these two numbers (right above the safe range) are the same:
console.log(9007199254740991 + 1); // 9007199254740992
console.log(9007199254740991 + 2); // 9007199254740992

// the "n" at the end means it's a BigInt
const bigInt = 1234567890123456789012345678901234567890n;


//string = surroinded by quotes
let str = "Hello"; //double quotes
let str2 = 'single quoyes are ok too'; //single quotes
let phrase = `can embed another ${str}`; //backticks


let name = "John";
//embed a variable 
alert(`Hello, ${name}!`);//Hello John
//embed a expression
alert(`the result is ${1+2}`);//the result is 3

//boolean(logical type) = true or false values only
let nameFieldChecked = true; // yes, name field is checked
let ageFieldChecked = false; // no, age field is not checked

let isGreater = 4>1;
console.log(isGreater); //true(the comaprison is "yes")


//null value
let age = null;
//In JavaScript, null is not a “reference to a non-existing object” or a “null pointer” like in some other languages.
//It’s just a special value which represents “nothing”, “empty” or “value unknown”

//undefined
let age;
console.log(age);//undefined

let month = 24;
//change the value to undefined 
age = undefined;
console.log(age);//undefined


//object =All other types are called “primitive” because their values can contain only a single thing (be it a string or a number or whatever). In contrast, objects are used to store collections of data and more complex entities.

//symbol = The symbol type is used to create unique identifiers for objects. We have to mention it here for the sake of completeness, but also postpone the details till we know objects.

//typeof operator
typeof undefined // "undefined"
typeof 0 // "number"
typeof 10n // "bigint"
typeof true // "boolean"
typeof "foo" // "string"
typeof Symbol("id") // symbol
typeof Math // "object"  (built in object)
typeof null // "object"  (it's an error)
typeof alert // "function"  