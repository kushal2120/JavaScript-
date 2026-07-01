//window property:
//go and saw more properties of the window object in the console of the browser
console.log(window); 


//location => get the current url of the page
console.log(window.location);
//reload our page infinite times 
console.log(window.reload());
//reload our page for some time
setTimeout(() => {
  location.reload()
}, 2000)
//href => it is used to get the current url of the page and we are changing the url of the page to index.html
console.log(location.href = 'index.html');


//history => it is used to go back and forward in the history of the browser
console.log(window.history);
//forward => it is used to go forward in the history of the browser
console.log(history.forward());
//back => it is used to go back in the history of the browser
console.log(history.back());
//go => it is used to go to a specific page in the history of the browser
console.log(history.go(-2));//means go back 2 pages in the history of the browser
console.log(history.go(3));//means go forward 3 pages in the history of the browser


//innerHeight => it is used to get the height of the window
console.log(window.innerHeight);
//innerWidth => it is used to get the width of the window
console.log(window.innerWidth);
//outerHeight => it is used to get the height of the window including the borwser chrome
console.log(window.outerHeight);
console.log(window.outerWidth - innerHeight); //get the height of the browser chrome


//open => to open a new window
console.log(window.open('https://www.google.com', '-blank', 'width=400, height=400', 'kushal')); //means opens a  new window with the url of google.com and the name of the window is kushal and window size is 400px width and 400px height

//close => to close the current window
console.log(window.close());//means closes the current window only close if the window is opened by the script and not by the user open()


//resizeTo => resize the window to a specifc size
//condition => it will only work if the window is opened by the script and not by the user open()
console.log(window.resizeTo(600, 800));//resize the window to 600px width and 800px height
//resizeBy

//moveTo => move the window to a specific position
//condition => only work if the window is opened by the script and not by the user open()
console.log(window.moveTo(100, 0));//move the window to 100px from left and 0px from top of the screen
//moveBy


//scrollTo => scroll the window to a specific positon 
console.log(window.scrollTo(0, 50));//scroll the window to 0px to the left and 50px to the top of the screen 
//scrollBy


//print => print the current page
console.log(window.print());


//document => get the document object of the current page

