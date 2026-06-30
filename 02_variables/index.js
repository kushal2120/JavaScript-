//declaring variable using let
let firstName = "kushal";
let lastName = "kesarwani";
let age = 19;
let isHappy = true;
//we can change any variable in let
firstName = "som";

let userIntro =
 "hi i am " + 
 firstName + " " + 
 lastName + 
 " ,i am " + age + " year old";
console.log(userIntro); //hi i am som kesarwani ,i am 19 year old
 

//const: no change in variable
const hoursInDay = 24;
// hoursInDay = 25;//shows error

//var(not used now): variable can be changed and variable with same name is also valid that is not a good practice
var myName = "kushal"
var myName = "som";//variable is already used (no error, not a good practice)


//rules for naming variable
//1. no special character except _ , $
//2.start with letters , _ , $ but not with digits
//3.we can also start with different lanuages like hindi, marathi, telungu, bengali etc(but not recommended). use only english
//4.we have to use camelCase or Pascal Case in creating variable 


//use const maximum time . use let only if we know that the variable would be changed 