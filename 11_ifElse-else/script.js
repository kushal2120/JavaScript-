//optimize descision making using elseIf and else

const userName = prompt("enter your name") || "som";
const userAge = parseInt(prompt("enter your age")) || 22;
if (userAge >= 18 && userAge <= 24) {
  console.log(`${userName} is a college student`);
  console.log("and he/she is learning computer science"); //run only if above condition runs
} else if (userAge >= 5 && userAge <= 17) {
  console.log(`${userName} is a school student`);
  console.log("and he/she is learning maths");
} else if (userAge >= 26 && userAge <= 45) {
  console.log("user is a web developer");
  console.log("and he/she is a working professional");
} else if (userAge > 45 && userAge <= 121) {
  console.log("user is retired");
  console.log("and he/she is reads newsapaper");
} else if (userAge >= 121) {
  console.log("user is immortal");
  console.log("and he/she is god/goddess");
} else {
  console.log("please enter valid age"); //if someone enter invalid age. then program ended shows direct
}
console.log("program is ended!!");

//else if optimize version hai if ka
//isme agar condition true ho gya pehle hi toh vo aage ka code nhi check karega


//nested if else = else if ke andar else if 
