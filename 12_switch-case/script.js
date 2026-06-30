// const dayNumber = 3;

if (dayNumber === 0) {
  console.log("sunday");
} else if (dayNumber === 1) {
  console.log("monday");
} else if (dayNumber === 2) {
  console.log("tuesday");
} else if (dayNumber === 3) {
  console.log("wednesday");
} else if (dayNumber === 4) {
  console.log("thursday");
} else if (dayNumber === 5) {
  console.log("friday");
} else if (dayNumber === 6) {
  console.log("saturday");
} else {
  console.log("please enter a valid day number");
}
console.log("program ended!!");

//using switch case to convert this code
const dayNumber = 5;

switch (dayNumber) {
  case 0:
    console.log("sunday");
    break;
  case 1:
    console.log("monday");
    break;
  case 2:
    console.log("tuesday");
    break;
  case 3:
    console.log("wednesday");
    break;
  case 4:
    console.log("thursay");
    break;
  case 5:
    console.log("friday");
    break;
  case 6:
    console.log("saturday");
    break;
  default:
    console.log("please enter thw valid number");
}
console.log("program ended");

//else if code feom previous
// const userName = "kushal";
// const userAge = 19;
if (userAge >= 18 && userAge <= 24) {
  console.log(`${userName} is a college student`);
  console.log("and he/she is learning computer science"); //run only if above condition runs
} else if (userAge >= 5 && userAge <= 17) {
  console.log(`${userName} is a school student`);
  console.log("and he/she is learning maths");
} else if (userAge >= 0 && userAge <= 4) {
  console.log(`${userName} is a kid`);
  console.log("and he/she is playing");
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

//switch case of above code
const userName = "kushal";
const userAge = 19;
switch (true) {
  case userAge >= 0 && userAge <= 4:
    console.log(`${userName} is a kid`);
    console.log("and he/she is playing");
    break;
  case userAge >= 5 && userAge <= 17:
    console.log(`${userName} is a school student`);
    break;
  case userAge >= 18 && userAge <= 26:
    console.log(`${userName} is a college student`);
    break;
  case userAge >= 27 && userAge <= 44:
    console.log(`${userName} is a working professional`);
    break;
  case userAge >= 45 && userAge < 121:
    console.log(`${userName} is retired`);
    break;
  default:
    console.log("please enter a valid age");
}
console.log("program ended!!");

//switch ke adnar wali aur case ke samne value jab match hoogi tabhi code run hoga switch case me


//new swtich case program(grade marks)
const grade = "B";

switch (grade) {
  case "A":
    console.log("your score is between 85% to 100%");
    break;
  case "B":
    console.log("your score is between 75% to 85%");
    break;
  case "C":
    console.log("your score is between 60% to 85%");
    break;
  case "D":
    console.log("your score is between 50% to 60%");
    break;
  case "E":
    console.log("your score is between 30% to 50%");
    break;
  default:
    console.log("Sorry, you failed");
}

//ager code me do case me true hua toh vo pehle wale ko run karega switch case me
//switch case strictly chek karna same data types only 
//agar different data types ko match karayenge toh default value run hoga ya fir uske value match nhi hogi kisi reason se toh bhi default value run hogi 
