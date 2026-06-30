//operands = An operand – is what operators are applied to. For instance, in the multiplication of 5 * 2 there are two operands: the left operand is 5 and the right operand is 2. Sometimes, people call these “arguments” instead of operands

//An operator is unary if it has a single operand. For example, the unary negation - reverses the sign of a number:
let x = 1;
x = -x ;
console.log(x);//-1,unary negation was applied

//An operator is binary if it has two operands. The same minus exists in binary form as well:
let x = 1, y = 3;
console.log(y - x);


//maths
// Addition +,
// Subtraction -,
// Multiplication *,
// Division /,
// Remainder %,
// Exponentiation **.
// The first four are straightforward, while % and ** need a few words about them

//remainder%
console.log( 5 % 2 ); // 1, the remainder of 5 divided by 2
console.log( 8 % 4 ); // 0, the remainder of 8 divided by 4

//exponetial **
alert( 2 ** 3 ); // 2³ = 8
alert( 2 ** 4 ); // 2⁴ = 16
alert( 4 ** (1/2) ); // 2 (power of 1/2 is the same as a square root)
alert( 8 ** (1/3) ); // 2 (power of 1/3 is the same as a cubic root)


//String concatenation with binary +

// Usually, the plus operator + sums numbers.
// But, if the binary + is applied to strings, it merges (concatenates) them:
let s = "my" + "string";
console.log(s);//mystring

// Note that if any of the operands is a string, then the other one is converted to a string too.
console.log('1' + 2);//"12"
console.log(2 + '1');//"21"

// Here, operators work one after another. The first + sums two numbers, so it returns 4, then the next + adds the string 1 to it, so it’s like 4 + '1' = '41'.
console.log(2 + 2 + '1');//"41" and not "221"

// Here, the first operand is a string, the compiler treats the other two operands as strings too. The 2 gets concatenated to '1', so it’s like '1' + 2 = "12" and "12" + 2 = "122"
console.log('1' + 2 + 2);

//Here’s the demo for subtraction and division:
console.log(6 - '2');//4, converts '2' to a number
console.log('6'/'2');//3, converts both operands to numbers

//number conversion, unary +

//no effct on numbers
let x = 1;
console.log(+x);//1

let y = -2;
console.log(+y);//-2

//convert non numbers
console.log(+true);//1
console.log(+"");//0

//The binary plus would add them as strings:
let apples = "2";
let oranges = "3";
console.log(apples + oranges);//"23", he binary plus concatenates strings

//If we want to treat them as numbers, we need to convert and then sum them:
//both values converted to numbers before the binary plus
console.log(+apples + +oranges);//5
//the longer variant
// alert( Number(apples) + Number(oranges) ); // 5


//operator precendence =From school, we all know that the multiplication in the expression 1 + 2 * 2 should be calculated before the addition. That’s exactly the precedence thing.

//asssignment - =
// when we assign a variable, like x = 2 * 2 + 1, the calculations are done first and then the = is evaluated, storing the result in x
let x = 2 * 2 + 1;
console.log(x);//5

//assignment =return a value
let a = 1;
let b = 2;
let c = 3 - (a = b + 1);
console.log(a);//3
console.log(c);//0
//please don’t write the code like that. Such tricks definitely don’t make code clearer or readable.

//chaining assignmnent
let a, b, c;
a = b = c = 2 + 2;
console.log(a);//4
console.log(b);//4
console.log(c);//5
//Once again, for the purposes of readability it’s better to split such code into a few lines:
c = 2 + 2;
b = c;
a =c;


//modify in place
//We often need to apply an operator to a variable and store the new result in that same variable.
let n = 2;
 n = n + 5;
 n = n * 2;
//This notation can be shortened using the operators += and *=:
let n = 2;
n += 5;// now n = 7 (same  as n = n + 5)
n *= 2;//now n = 14 (same as n = n * 2)
console.log(n);//14
//modify-and-assign operators exist for all arithmetical and bitwise operators: /=, -=, etc.


let n =  2;
n *= 3 + 5;//right part evaluted first , ssame as n *= 8;
console.log(n);//16


//increment and decremnet = Increasing or decreasing a number by one is among the most common numerical operations.

//Increment ++ increases a variale by 1:
let counter = 2; 
counter++; // works the same as counter = counter + 1, but is shorter
console.log(counter); //3

//Decrement -- decreases a variable by 1:
let counter = 2;
counter--; //works the same as counter = counter - 1, but is shorter
console.log(counter); //1

//When the operator goes after the variable, it is in “postfix form”: counter++.
//The “prefix form” is when the operator goes before the variable: ++counter
let counter = 1;
let a = ++counter; //
// console.log(counter);//2
//the prefix form ++counter increments counter and returns the new value, 2. So, the alert shows 2

let a = counter++;
console.log(counter);//1
//he postfix form counter++ also increments counter but returns the old value (prior to increment). So, the alert shows 1.

let counter = 1;
console.log(2 * ++counter);//4
console.log(2 * counter ++);//2


//bitwise operators

