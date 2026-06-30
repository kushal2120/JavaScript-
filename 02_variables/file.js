//variables = used to store information data like users, message, etc

let message;//declaration
message = 'Hello'; //store the string 'Hello' in the variable named message(assignment)
alert(message);

//best practice to write above code
let message = 'Hello';
alert(message);

//we can declare multiple varaible in one line
let user = 'john', age = 25, message = 'Hello';
//better practice
let user = 'John';
let age = 25;
let message = 'Hello';

//changing value
message = 'World' //value changes(reassigning value)
alert(message)//World

//we can also declare two variables and copy data from into the other
let hello = 'Hello world';
let message;
// copy 'Hello world' from hello into message
message = hello;
// now two variables hold the same data
alert(hello); // Hello world!
alert(message); // Hello world


//*** a variable should be declared only once ,A repeated declaration of the same variable is an error***/


// variable naming

// The name must contain only letters, digits, or the symbols $ and _.
// The first character must not be a digit.
//example of valid names:
let userName;
let test123;
let $ = 1; // declared a variable with the name "$"
let _ = 2; // and now a variable with the name "_"
//example of invalid names
// let 1a;  // cannot start with a digit
// let my-name;  // hyphens '-' aren't allowed in the name

//Variables named apple and APPLE are two different variables.

//It is possible to use any language, including Cyrillic letters, Chinese logograms and so on, like this: (not recommnded)
let имя = '...';
let 我 = '...';

//reserved names cannot be used as variable :
// let, class, return, and function are reserved word
// let let = 5; // can't name a variable "let", error!
// let return = 5; // also can't name it "return", error!


//constant =To declare a constant (unchanging) variable, use const instead of let
const mybirthday = '18.04.1934'
// myBirthday =  02.043.493; //error, can't reassign the constant!


//Some good-to-follow rules are:
// Use human-readable names like userName or shoppingCart.
// Stay away from abbreviations or short names like a, b, and c, unless you know what you’re doing.
// Make names maximally descriptive and concise. Examples of bad names are data and value. Such names say nothing. It’s only okay to use them if the context of the code makes it exceptionally obvious which data or value the variable is referencing.
// Agree on terms within your team and in your mind. If a site visitor is called a “user” then we should name related variables currentUser or newUser instead of currentVisitor or newManInTown.


// Reuse or create?
// And the last note. There are some lazy programmers who, instead of declaring new variables, tend to reuse existing ones.
// As a result, their variables are like boxes into which people throw different things without changing their stickers. What’s inside the box now? Who knows? We need to come closer and check.Such programmers save a little bit on variable declaration but lose ten times more on debugging.
// An extra variable is good, not evil.
// Modern JavaScript minifiers and browsers optimize code well enough, so it won’t create performance issues. Using different variables for different values can even help the engine optimize your code.