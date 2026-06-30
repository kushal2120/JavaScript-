//string conversion
let value = true;
console.log(typeof value);//boolean

value = String(value);//now value is a string "true"
console.log(typeof value);//string

// false becomes "false", null becomes "null", etc


//numeric conversion
console.log("6"/"3"); // 3, strings are converted to numbers

let str = "123";
console.log(typeof str); //string
let num = Number(str); //become a number 123
console.log(typeof num);//number

//If the string is not a valid number, the result of such a conversion is NaN:
let age = Number("an arbitrary string instead of a number");
console.log(age);//NaN, conversion failed

console.log(Number(undefined));//NaN
console.log(Number("  123  "));//123
console.log(Number("123z"));//NaN(error reading a number)
console.log(Number(true));//1
console.log(Number(false));//0
console.log(Number(null));//0


//boolean conversion
console.log(Boolean(0));//false
console.log(Boolean(null));//false
console.log(Boolean(""));//false
console.log(Boolean(undefined));//false
console.log(Boolean(NaN));//false
console.log(Boolean(1));//true
console.log(Boolean("hello"));//true
// Values that are “empty”, like 0, an empty string, null, undefined, and NaN, become false.
// Other values become true

//note:
console.log( Boolean("0") ); // true
console.log( Boolean(" ") ); // spaces, also true (any non-empty string is true)


