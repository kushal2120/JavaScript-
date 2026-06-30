const message = "hello";
console.log(message);
//if we want to access e , o from hello
console.log(message[1]); //e
console.log(message[4]); //o
//here h = 0, e = 1, l = 2, l = 3 , o = 4
//these are string index

//lenth = total number of character
console.log(message.length); //5(means there are 5 letters in this hello word)

//methods in strings without arguments
console.log(message.toUpperCase()); //HELLO
console.log(message.toLowerCase()); //hello
//we can name these them to understand more
const upperMessage = message.toUpperCase();
console.log(upperMessage); //HELLO

//trim
const faltuMessage = "   hi, i am kushal  ";
console.log(faltuMessage);
//to remove this space from start and end we use trim
const acchaMessage = faltuMessage.trim();
console.log(acchaMessage);
//to remove only starting space only
console.log(faltuMessage.trimStart());
//to remove only end space only
console.log(faltuMessage.trimEnd());

//we can also use two methods in same variable called chaining
const finalMessage = faltuMessage.trim().toUpperCase();
console.log(finalMessage);

//methods in string with arguments
//includes = to check something on the string that it exist or not
const chatting = "i am kushal";
console.log(chatting.includes("kushal")); //true(it exist)
console.log(chatting.includes("i am k")); //true

//indexOf = give index number
console.log(chatting.indexOf("a")); //2
console.log(chatting.indexOf("kush")); //5
//if characters are not presents output will be -1

//replace = replace with another word or letter from same string
console.log(chatting.replace("i", "hello")); //hello am kushal
//for replacing multiple word or character from same string and with same character we use replaceAll

//concat = add multiple different strings
console.log(chatting.concat(finalMessage));

//padStart 
const lastFourDigits = "2896";
const maskedAccountNumber = lastFourDigits.padStart(16, "*");
console.log(maskedAccountNumber);
//16 shows how many stars(*)we have applied on numbers
//in place of stars we can use any special characters 
//padEnd

//charAt = give character at index number
console.log(chatting.charAt(3)); //m

//charCodeAt = give ASCII value
console.log(chatting.charCodeAt(3)); //109(gives caharacter code from ASCII)

//split = split strings into array
console.log(chatting.split());
//more on arrays

//strings template laterals = another way to add strings(good practice)
const templateString = `last four digits of my account number is ${lastFourDigits}`;
console.log(templateString);

const bankBalance = 987;
console.log(`i have $${bankBalance} in my account`); //i have $987 in my account
