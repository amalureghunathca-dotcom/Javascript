//const { Agent } = require("undici-types")

const userInput = "18"
const requireAge =18
console.log(userInput == requireAge)
console.log(requireAge === userInput)


const accountNumber = 123456 
const userInputnumber = "123456"

console.log(accountNumber == userInputnumber)
console.log(userInputnumber === accountNumber)


//ternary operator
const balance = 5000
console.log(balance >= 7000 ? "sufficent balance"  : "low balance")   // ?- means if   ,   : means else


const mark = 50
console.log(mark >=20 ? "pass" : "Fail" )

const marks = 75
console.log(marks >= 90 ? "A Grade" : marks>=50 ? "B Grade" : "Fail" )   // nested ternary


for(let i =1; i <=10 ; i++){
    if(i%2 === 0){
        continue
    }
    console.log(i)
}

// % 2 === 0 → even number
// % 2 === 1 → odd number


//Objects
let student = {
    name: "Amalu",
    age:  23,
    grade: "B",
    city: "chengannur"
}
student.name = "Sarath"
student.grade = "C"
student.email = "amalureghunath@gmail.com"

console.log(student)