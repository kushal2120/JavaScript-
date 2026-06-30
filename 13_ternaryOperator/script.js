console.log(true? "kushal": 100);//kushal
//here values after question marks act as a condition
console.log(false? "kushal": 100);//10
//true or false : giving condition that its a truthy or falssy

//agar condition true hai to first value print hogi, agr false hai toh second value

const username = 5>2 ? "kushal" : "som"
console.log(username);//kushal (kushal isliye aya kyunki 5 2 se bada hai jo ki true hai)

//gender check
const gender = "J"
const userMessage = `${gender === "F" ? "she" : "he"} is a college student`
console.log(userMessage);


//chained ternary operator
const result = null ? "kushal" : "kesarwani" ? "12" : 0
console.log(result);//12 
//learn more about this on mdn

 