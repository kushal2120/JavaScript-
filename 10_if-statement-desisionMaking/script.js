//descision making in js
//prompt = taking user input through browser popup
const userName = prompt("enter your name") || "som";
const userAge = parseInt(prompt("enter your age")) || 22;
if(userAge >= 18 && userAge <= 24){
  console.log(`${userName} is a college student`);
  console.log("and he/she is learning computer science");//run only if above condition runs

if(userAge >= 5 && userAge <= 17){
  console.log(`${userName} is a school student`);
  console.log("and he/she is learning maths");

if(userAge >=26 && userAge <=45){
  console.log("user is a web developer");
  console.log("and he/she is a working professional")

if(userAge > 45){
  console.log("user is retired");
  console.log("and he/she is reads newsapaper")
   }
  }
 }
}
console.log("program is ended!!");


// using || operator we put default name and age in above code . if we didnt put any value on name and age it will default set the value i gave using || 


