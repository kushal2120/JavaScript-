//remainder operator(%) = gives remainder
console.log(13 % 2);//1

//exponentiation operator(**) = power
console.log(5**2);//25
console.log(5**3);//125

// properties on math object in js
console.log(Math.Pi);

console.log(Math.E);

console.log(Math.sqrt(16));//4
console.log(Math.sqrt(32));//5.656854249492381

console.log(Math.pow(2, 6));//64(means 2 to the power 6)

console.log(Math.floor(2.99));//2(removes decimal part only)
console.log(Math.floor(-2.45));//-3
console.log(Math.floor(-6.75));//-7

console.log(Math.ceil(2.2));//3(increses the value)
console.log(Math.ceil(2.99));//3
console.log(Math.ceil(-2.01));//-2(removes only decimal part)
console.log(Math.ceil(-4.01));//-4

console.log(Math.round(2.6));//3(roundoff)
console.log(Math.round(2.3));//2(roundoff)
console.log(Math.round(-2.6));//-3
console.log(Math.round(-2.2));//-2

console.log(Math.random());//0.5398984(gives just random value between 0 to 1)
//if we want number between 1 to 20
console.log(Math.random()*20);
//if we want to value in whole number
console.log(Math.floor(Math.random()*20));
//if we want value between 10 to 20 in whole number


//in js infinity is a keyword
console.log(typeof Infinity);//NaN
console.log(0/0);//NaN
console.log(8/0);//infinity
console.log(-8/0);//-infinity



