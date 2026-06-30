debugger
let useraName = "kushal"
const UserAge = 19
var a = 23

function add(){
  const x = 5
  const y = 8
  console.log(x + y);//13
  console.log(UserAge);//19
  
}
add()
// console.log(x);//error(bcs agar ham function ke andar variable declare kiya hai toh bahar access nhi hoga error show hoga)


//if we want to access 
console.log(window.a);//23
console.log(window.userName);//undefined(bcs let and const is not in window object , it is available in script object)
console.log(window.UserAge);//undefined
