//non primitive type or refrence type
  const myName = "kushal"
 //creating object
 const user1 = {
  firstName: "kushal",
  lastName: "kesarwani",
  age: 19,
  education: 12,
  city: "prayagraj",
  kushal: "developer",
 }
//  firstName, lastName , age, education, city - key
//  kushal, kesarwani, age, education, city - value

//how to access values from user1
console.log(user1.lastName);//kesarwani
//another way to access values if want to acccesss from variale
console.log(user1["kushal"]);//developer
//if some keys are not there values will be undefined
console.log(user1.schhol);//undefined
//access from js expressions
console.log(user1["first" + "Name"]);//kushal


//if we want to add new values in user1 object
console.log(user1.school = "MPVM");
//checking
console.log(user1.school);//MPVM
console.log(user1);
//adding and accesing these type of values with (-),we have to only use [] notation, not dot(.) notation
console.log(user1["is-student"] = true);
console.log(user1);


//creating object in objects
 const user2 = {
  firstName: "kushal",
  lastName: "kesarwani",
  age: 19,
  education: 12,
  address: {
    city: "prayagraj",
    pinCode: "393843",
    state: "uttarPradesh",
    moreDetails: {
      population: 384928348,
      area: "784 sq km",
    }
  }
 }
//accessing values
console.log(user2.address);
console.log(user2.address.pinCode);

console.log(user2.address.moreDetails);
console.log(user2.address.moreDetails.population);


//
 const user = {
  firstName: "kushal",
  lastName: "kesarwani",
  age: 19,
  education: 12,
  address: {
    city: "prayagraj",
    pinCode: "393843",
    state: "uttarPradesh",
    moreDetails: {
      population: 384928348,
      area: "784 sq km",
    }
  }
 }

//deleting keys
console.log(delete user.firstName);
console.log(user);

console.log(delete user.address);
console.log(user);
//if we want that no one delete or add in object
console.log(Object.seal(user));
console.log(user);//looks same but now if we want to delete or add
console.log(delete user.age);//false
console.log(user);

//if we want that no one can delete, add, and change anything with existing property(very strict)
console.log(Object.freeze(user));


//if we want to check that particular object value is exist or not
console.log("education" in user);//true
console.log("pata" in user);//false(bcs not exist in user object)


