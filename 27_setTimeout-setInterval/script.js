//setTimeout
// is function in which if we pass string it converts into js code and create file in backend and save normal code , not as string

// setTimeout("hi") //treat as js code code not as a string, shows an error

//we can delay our code using setTimeout function
// setTimeout("console.log('kushal')", 2000)
//means it rns this code after 2 sec(2000 = 2sec, 4000 = 4sec)

//for multiple line we use backticks
// setTimeout(`
// console.log("Hi")
// console.log("i am kushal")`,1000)


//clearTimeout is used to stop the code before its run
const timer1  = setTimeout(`console.log("Hi-1");`, 1000)
const timer2  = setTimeout(`console.log("Hi-3");`, 3000)
const timer3  = setTimeout(a, 4000, 'duxs', 99, [1,7]) //passing fn and different data types
// clearTimeout(timer3) //here timer3 never run
// clearTimeout(timer2) //here timer2 never run
// clearTimeout(timer1) //here timer1 never run

//unnnamed fn
function a(){
  console.log("hello world");
  console.log(arguments);  
}
console.log("djdcncoddc");//it will run first then run  setTimeout fn

//anonymous fn
setTimeout(function(){
  console.log("hiii");
  
})


//setInterval
const timer4  = setInterval(`console.log("Hi-3");`, 3000) //code run infinitly one by one after 3seconds
clearInterval(timer4)
//same as setTimeout


