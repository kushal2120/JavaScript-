//logical operator

//&&(And) operator
//agar ek statement me dono true hai toh hi result true ayega but agar dono me se ek bhi false hua toh overall result bhi false
const userAge = 25;

console.log((userAge >=18) && (userAge <= 24));//false (isme ek true hai aur ek false)

//0 && 2 = 0 (yaha true ya false me value nhi ayi kyunki js start me hi check kiya aur usse falsy value mil gyi vo 0 matlab falssy value ayi to vo hi print kar diya aage nhi dekha )
//boolean(0 && 2) =  false

//"" && "hello" = ""(empty string kyunki empty string false hai to vo aage nhi gya toh ussi ko result print kar diya)

// "hello" && null = null

//"hello" && 4+8 = 12

//undefined && 4+8 = 

//Or operator(||)
//dono me se ek bhi true hai toh overall result true hoga 
const isSchoolStudents = (userAge >= 5) && (userAge <= 18)
const isCollegeStudent = (userAge >=18) && (userAge <= 24)

const isStudent = isSchoolStudents || isCollegeStudent
console.log(isStudent);//false

// 0 || 2 = 2(truthy value)
//boolean(0 || 2) = true

// "" || "hello" = "hello"(truthy value) 

// "hello" || null = "hello"(isme hello ayega kyunki or operator ko agar ek truthy value mil gyi to overall true hota hai toh usko pehla wala true mil gya to vhi vo print kar diya)

//"hello" && 4+8 = "hello"


//Not operator(!)
//truthy ko false karta hai
//falssy ko true 
console.log(Boolean(null));//false
console.log(Boolean(!null));//true
console.log(Boolean(!!null));//false

console.log(Boolean(""));//false
console.log(Boolean(!""));//true
console.log(Boolean(!!""));//false

//odd ! pe false ka true
//even ! pe true ka false