//alert = This one we’ve seen already. It shows a message and waits for the user to press “OK”
alert("Hello");

//prompt =It shows a modal window with a text message, an input field for the visitor, and the buttons OK/Cancel
//The function prompt accepts two arguments:
//result = prompt(title, [default])
// title = the text to show the visitors
// default = An optional second parameter, the initial value for the input field

//The call to prompt returns the text from the input field or null if the input was canceled
let age = prompt('How old are you?', 100);
console.log(`You are ${age} years old`);//You are 100 year old


//confirm =The function confirm shows a modal window with a question and two buttons: OK and Cancel.
//The result is true if OK is pressed and false otherwise.
let isBoss = confirm("Are you the boss?");
console.log(isBoss);
