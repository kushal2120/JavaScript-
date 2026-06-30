 //we have excess this variable before declaration and its not showing any error then it is called hoisting

 console.log(userName);//undefined
 var userName = "kushal"
 //in case of let and const if we want to excess the variable before the decarartion it shows the error but in var it gives undefined value


hi()
function hi(){
  console.log("hello");
  
}



// sayHi()//gives error
const sayHi = function(){
  console.log("hii");
  
}
