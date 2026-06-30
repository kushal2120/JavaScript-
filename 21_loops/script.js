//loops =  piece of code run repeatadly

//while loop
// //agar condition false rahegi tab loop endless chalegi
//hame aisa loop banana hai joki pehele true ho fir false ho jaye

//printing 1 to 100 numbers
// let i = 1;//1 se number print hoga
// while(i <= 100){ // 100 tak print hoga 101 pe false hoga to print hona band
//   console.log(i);
//   i++;// ek ek value increase karega 1 se
// }
// console.log("program ended");

//printing freinds name
const freinds = [
  "kushal",
  "rishabh",
  "tasnim",
  "prashant",
  "shohaib",
  "som",
  "ramesh",
];
// console.log(freinds[0]);
// console.log(freinds[1]);
// console.log(freinds[2]);
// console.log(freinds[3]);
// console.log(freinds[4]);

//printing using while loop
// let i = 0;
// while(i < 5){
//   console.log(freinds[i]);
//   i++;
// }
// console.log("program is ended");

// let i = 0;
// while(i < freinds.length){//agar ham kitne bhi name increase kare array me freinds.length hame baar baar value nhi likhna padega
//   console.log(freinds[i]);
//   i++;
// }
// console.log("program is ended");

// let i = 0;
// while(i < freinds.length){//agar ham kitne bhi name increase kare array me to freinds.length hame baar baar value nhi likhna deta
//   console.log(`${i + 1}. ${freinds[i]}`);
//   freinds[i] = freinds[i] + " procoder";//name ke baad procoder show hoga
//   i++;

// }
// console.log("program is ended");

//for loops
// for(let i = 0 ; i < 10; i++){
//   console.log(i + 1);
//   // console.log(i);
// }

//printing 0 to 100 all even numbers
// for(let i = 0; i <= 100; i++){
//   if(i % 2 === 0){
//     console.log(i);

//   }
// }


//do while loop(used when only once guaranteed run code then check condition)
let i = 0;
do {
  console.log(i);
  i++;
} while (i < 5);
console.log("program ended");
