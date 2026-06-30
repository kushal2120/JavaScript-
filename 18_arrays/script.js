//arrays:used to store same type of data
//creating an array
const fruitsCollection = ["Apple", "Banana", "Grapes", "Dates"];
console.log(fruitsCollection);
//indexes
// 0: "Apple"
// 1: "Banana"
// 2: "Grapes"
// 3: "Dates"
// length: 4
console.log(typeof fruitsCollection); //object

//if we want to access grapes, dates
console.log(fruitsCollection[2]); //grapes
console.log(fruitsCollection[3]); //dates

//if we want to replace or update grapes to mango
console.log((fruitsCollection[2] = "mango"));
console.log(fruitsCollection);

//if we want to add one more fruit
console.log((fruitsCollection[4] = "Elon musk melon"));
console.log(fruitsCollection);

//if we add something direct at 23 index
console.log((fruitsCollection[23] = "water melon"));
console.log(fruitsCollection);

//now check the total index
console.log(fruitsCollection.length); //24

//another way to add at last
console.log((fruitsCollection[fruitsCollection.length] = "hello"));
console.log(fruitsCollection);

//best way to add something at last on array(push)
console.log(fruitsCollection.push("seeta fal", null, "hi"));
console.log(fruitsCollection);
//we can also add multiple things at onece using push

//removing something in array at last(pop)
console.log(fruitsCollection.pop());
console.log(fruitsCollection);

console.log(fruitsCollection.pop());
console.log(fruitsCollection);

//we can store different data types in an array but same data type is recommended
const DataTypes = [
  "apple",
  "banana",
  23,
  null,
  undefined,
  true,
  false,
  { name: "kushal", as: { age: 19 } },
];
console.log(DataTypes);
//we can store object also with nested object

//we can store key value pain array
//work like object
// const newArray = [firstName: "kushal"] (show error)
const newArray = [];
console.log((newArray.firstName = "kushal"));
console.log(newArray);
//not recommended to store like this

//shift(remove array element from starting)
const evenNumbers = [0, 4, 6, 8, 22, 20, 18, 16, 10];
console.log(evenNumbers.shift()); //0
console.log(evenNumbers);
//not recommend to use this everytime(use pop )

//unshift
console.log(evenNumbers.unshift()); //3(give length)
console.log(evenNumbers.unshift(8)); //8(add element at start)
console.log(evenNumbers);

//concat(add two different arrays)
const animals = ["Elephant", "Lion", "Dog", "cat", "Cow"];
const oddNumbers = [3, 7, 9, 5];
console.log(evenNumbers.concat(animals));
console.log(animals.concat(evenNumbers));
console.log(animals.concat(evenNumbers, oddNumbers)); //added multiple arrays

//indexOf(shows index positioning in an array)
console.log(evenNumbers.indexOf(8)); //0 (if two elements with same , then it gives the first one)
console.log(evenNumbers.indexOf(4)); //1
console.log(evenNumbers.indexOf(10)); //-1(not available)

//includes(shows the element which we are searching is present in an array or not)
console.log(animals.includes("cat")); //true
console.log(animals.includes("Cat")); //fasle(bcs C is in capital letter but we have stored in small letter )
console.log(animals.includes("bat")); //false

//reverse(reverse the array element)
console.log(animals.reverse());

//sort(sort the elements alphabetically like dictionary but give capial letter priority first then samll letter )
//use short when all elements are capital or small letter
console.log(animals.sort());

console.log(evenNumbers.sort()); //not good for sorting numbers( numbers also sort in alphabetical order)

//slice()
console.log(animals.slice(2)); // ['Elephant', 'Lion', 'cat'] (index 2 se last value tak show)
console.log(animals.at(2, 3)); //elephant(kaha se kaha tak ki value show karni hai)

//splice(kaha se kaha tak value remove karni hai)
// console.log(animals.splice(2 , 2));
// console.log(animals);

// console.log(animals.splice(3, 1, "tiger"));//remove and replace with tiger
// console.log(animals);

// console.log(animals.splice(3,1, "tiger", "giraffe", 231));//we can remove and add multiple element in place of removed element
// console.log(animals);

//multidimentional arraay(arrays inside array)
const nameAndNumberList = [
  ["kushal", 75],
  ["som", 67],
];
console.log(nameAndNumberList);
//accessing array inside array
// console.log(nameAndNumberList[0]);
// console.log(nameAndNumberList[0][1]);
// console.log(nameAndNumberList[1]);
// console.log(nameAndNumberList[1][1]);//67

//updating or adding elements in multidimentional array
// console.log(nameAndNumberList[1][4]);//undefined(bcs no array available at 4 index)
console.log((nameAndNumberList[1][4] = "ramesh"));
console.log(nameAndNumberList);



const ticTacToe = [
  ["X", null, null],
  [null, null, "0"],
  ["0", null, "X"],
]
console.log(ticTacToe[0][2]);
