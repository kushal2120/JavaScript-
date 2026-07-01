//dom => document object model
//used to manipulate the html elements using javascript

console.dir(document); //document is a global object which represents the html document 

//dom tree => document is the root node of the dom tree and all the html elements are child nodes of the document object 
//all html elemsnt are reresented as nodes in the dom tree and we can access them using the document object in javasript in console we can see the dom tree structure of the html document


console.log(document.children); //returns the html element 
console.log(document.body); //returns the body element 
console.log(document.body.children[0]); //first child of the body element which is the h1 element 
console.dir(document.body.children[0]); //returns the h1 element as an object and we can see all the properties and methods of the h1 element in the console 
console.log(document.body.children[0].innerHTML); //the innethtml of  the h1 element in text format and show tags also if present in the h1 element
console.log(document.body.children[0].innerHTML = 'Kushal'); //changing the innerHtml of the h1 element to 'Kushal'and priting it on the console
console.log(document.body.children[0].innertext); //the innettext of  the h1 element in text format and not show tags also if present in the h1 element

console.log(document.body.children[1].innertext = 'Hello wolrd');

console.log(document.body.children[4].src = 'https://images.unsplash.com/photo-1682685790910-1e7f3b8c5d6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2NlbmVyeXxlbnwwfHwwfHx8&w=1000&q=80'); //changing the src of the image element to a new image url and printing it on the console


const myPragraph = document.body.children[6]; //selecting the 6th child of the body element which is the p element and storing it in a variable
console.log(myPragraph);