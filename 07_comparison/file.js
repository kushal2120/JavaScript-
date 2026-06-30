//all comparison operstors returns a boolean value

console.log(2 > 1);// true
console.log(2 == 1);//false
console.log(2 != 1);//true

let result = 5 > 4;
console.log(result);//true

//string comparison 
//string is compared letter by letter
console.log("Z" > "A");//true
console.log("Glow" > "Glee");//true
console.log("Bee" > "Be");//true


//comparison of different types
console.log("2" > 1);//true, string "2" becomes a number 2
console.log("01" == 1);//true, string "01" becomes a number 1

console.log(true == 1);//true
console.log(false == 0);//false


//strict equality(===)
//A strict equality operator === checks the equality without type conversion.
console.log(0 === false);//false, because the types are different
//There is also a “strict non-equality” operator !== analogous to !=


//comparison with null and undefined
console.log(null === undefined);//false
console.log(null == undefined);//true

//For maths and other comparisons < > <= >=
//null/undefined are converted to numbers: null becomes 0, while undefined becomes NaN.
console.log(null > 0);//false
console.log(null == 0);//false
console.log(null >= 0);//true

//The value undefined shouldn’t be compared to other values:
alert( undefined > 0 ); // false (1)
alert( undefined < 0 ); // false (2)
alert( undefined == 0 ); // false (3
//Comparisons (1) and (2) return false because undefined gets converted to NaN and NaN is a special numeric value which returns false for all comparisons.
//The equality check (3) returns false because undefined only equals null, undefined, and no other value.