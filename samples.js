console.log("My name is Amalu");
let age = 25
console.log(age);



let wallet = 500
console.log("starting:", wallet);

wallet = wallet - 120
console.log("after burger:", wallet);

wallet = wallet - 60
console.log("after drinks;", wallet);

wallet = wallet + 30
console.log("after discount:", wallet);


let battery = 20
console.log(battery);

battery = battery + 35
console.log("after charging:", battery);

battery = battery - 10
console.log("after viedo watching:", battery);

battery = battery - 15
console.log("after calling:", battery);

// type of 
const name10 = "amalu"
const age35 = 25
const isStudent = true

console.log(typeof name10)
console.log(typeof age35)
console.log(typeof isStudent)




// string
let firstName = "amalu"
let lastName = "Reghunath"
let city = "Mississauga"
let phoneNumber = "548 398 5467"
let fullName = firstName + " " +lastName//"" is used to add space between first name and last name
console.log(fullName.toUpperCase());// toUpperCase() is a method that converts a string to uppercase letters.
console.log(letters =fullName.length);


let username = "amz"
let characterName = "sar"
let userRank = "5"
let fulluser = username + " " + characterName + " " + userRank // string joining 
console.log(fulluser.toUpperCase());


let score = null;
console.log(score);

const name = "sara"
let score2 = 0
const points = 10
score2 = score2 +  points  // Math Operations no ""

console.log("sara")
console.log(score2)

let num1 = 20
let num2 = 30
let word = "100"
let addition = num1 + num2
let joined = word + num1 // number joining 

console.log(addition)
console.log(joined)


let peru = "Kala"
let secondperu = "Reghu" 
let fullperu = peru + " " + secondperu
const age1 = 22
let age1after1 = age1 + 10
let age1after2 = age1 + "5"
let countryResidency = "India"
const score10 = 100
let scorenow = score10 + 50
console.log(fullperu)
console.log(age1after1)
console.log(age1after2)
console.log(countryResidency)
console.log(scorenow)



const accountholdername = "Amalu Reghunath"
const accountnumber = 1234567890
let openingbalance = 50000
let bankname = "HDFC"
let deposit = 245
let afterdeposit = openingbalance + deposit
let withdrawamount = 10000
let afterwithdraws = afterdeposit - withdrawamount
console.log("Account Holder: " +   accountholdername  + "\n" +  "Bank:" + bankname + "\n" + "Opening Balance:" + openingbalance + "\n" + "After Deposit:" + afterdeposit + "\n" + "After Withdrawal:" + afterwithdraws) 
// joining variable and string :labels


const age3 = 20
if (age3 >= 18){
    console.log("You can vote") 
}
else{ // else never had a condition (for example :else(age3 <= 18 ))
    console.log("you cannot vote")
}


// if checks all conditions 
const age4 =45


if (age4<= 13){
    console.log("child")
}
if (age4<13 && age4 <17){    //&& means x to y (10-15)
    console.log("Teenager") 
}
if (age4>=10 && age <=60){
    console.log("Adult")
}
if(age4>=60){
    console.log("Senior")
}

const age5 = 34

if(age5 < 13){
    console.log("child")
}
else if(age5 >= 13 && age5 >= 17){
    console.log("Teenager")

}
else if(age5 >=18 && age5 <= 60){
    console.log("Adult")

}
else{
    console.log("senior")
}
// else if check on only one block runs , condition = true skip others
// elso has conditions 

const purchase = 7500;

if(purchase >= 10000){
    console.log("Platinum Member - 20% discount");

}
else if(purchase >= 5000 && purchase <= 9999){
    console.log("Gold Member - 10% discount")
}
else if(purchase >= 1000 && purchase <= 4999){
    console.log("Silver Member - 5% discount")
}
else{
    console.log("No Discount")
}


const score11 = 72
if(score11 >= 90 && score11 <= 100){
    console.log("A Grade - Excellent");
}
else if(score11 >= 75 && score11 <= 89){
    console.log("B Grade - Good");
}
else if(score11 >= 50 && score11 <= 74){
    console.log("C Grade - Average");
}
else if(score11 >=35 && score11 <= 49){
    console.log("D Grade - Poor");
}
else{
    console.log("F Grade - Fail")
}


const age6 = 25
const salary = 30000
let creditscore = 750

if(age6 > 18 && salary > 25000 && creditscore > 700){    // both condition should be satisfied
    console.log("All 3 conditions met        → Loan Approved - Full Amount");

} 
else if (age6 > 18 && salary > 25000){
    console.log("Only age and salary met     → Loan Approved - Partial Amount");
}
else if (age6 > 18){
    console.log("Only age met                → Loan Rejected - Low Salary");
}
else{
    console.log("Nothing met                 → Loan Rejected - Not Eligible");
}

// == check 



//loops

for(let i = 2 ; i<=10; i+=2){
console.log(i) // i++ add 1 line each   , i+=2 add 2 line each  , i+=4
}



let balance = 10000;
const interest =500;
for(let i = 1 ; i <= 6; i++){
     balance  = balance + interest
    console.log("month" + i + " : " + balance);
}

const cost = 200
let total = 0;
for(let i = 1 ; i <= 5; i++){
    total = total + cost
    console.log("Item "+ i + ": " + total);
}



let battery1 = 20;
const charge = 10;
for(let time = 30 ; time <=240; time +=30){
battery1 = battery1 + charge
console.log("After " + time + " mins: " + battery1 + "%");
}   



//Distance starts at 0 km
//Fare starts at 50 (base fare)
//Every 1 km adds 10 to fare
//Print distance and fare for 5 km

let baseFare = 50 
const adds = 10
for(let kms = 1; kms <= 5; kms++){     // start, condition, increment all in one line
baseFare = baseFare +  adds
console.log("Distance: " + kms + " km | Fare: " + baseFare  )
}

let i = 1;
while(i <= 10){
    console.log(i)
    i++
}

let check= 0;
while(check < 1000){
    check += 100
    console.log("Balance: " + check)
    
}

// Account balance = 10000
// Withdraw 2000 each time
// Stop when balance is less than 2000
// Print balance after each withdrawal

//After withdrawal: 8000
//After withdrawal: 6000
//After withdrawal: 4000
//After withdrawal: 2000

let accountBalance = 10000
const withdrawal = 2000
while(accountBalance > 2000){
accountBalance -= 2000
console.log("After withdrawal: " + accountBalance)
}


//Correct password = 1234
//User gets 3 attempts
//If correct → "Access Granted"
//If wrong → "Wrong password, X attempts left"
//If no attempts left → "Account Locked"

//Wrong password, 2 attempts left
//Wrong password, 1 attempts left
//Account Locked

let correctPassword = 1234
let userPassword = 1239
let attempts = 3
while(attempts > 0){
   if(userPassword == correctPassword){
console.log("Access Granted")
break;
}
else{
     attempts--;
     if(attempts > 0){
    console.log("Wrong password, " + attempts + " attempts left");
     }
     else{
    console.log("Account Locked")
   
}
}
}


//Movie ticket costs 500
//Student discount = 20%
//Senior discount = 30%
//No discount for others

//If isStudent = true → apply student discount
//If isSenior = true → apply senior discount
//Otherwise → full price

//Print final ticket price

let ticketCost = 500
const discount = 0.20
const discount2 = 0.30
const isStudents = false;
const isSenior = false;
if(isStudents == true){
    ticketCost = ticketCost - (ticketCost * discount)
    console.log(ticketCost)
}
else if(isSenior == true){
    ticketCost = ticketCost - (ticketCost * discount2)
    console.log(ticketCost)
}
else{
console.log(ticketCost)
}


let a = 1
do {
    console.log(a)
    a++;
}while(a<=5)


    let mealCost = 300
    const serviceCharge = 0.1  
    let costperOrder = mealCost + (mealCost * serviceCharge)
    let c = 1
    do{
        console.log("Order" + c +": " +costperOrder)
        costperOrder += 30
        c++
    }while(c<=3)




        for (let i = 1; i <= 15; i+=2)
        {
            console.log(i)
        }
        for (let i = 1; i <= 20; i++){
            console.log(i)
        }


   let j = 20
   while (j >=1){
    console.log(j)
    j--
   }


   for(let x = 1 ; x <=10 ; x++){
    console.log("5*" + x + " = " + 5 * x)
   }

   
let names = ["Sarath", "Amalu", "Regu", "John", "Mary"]
for(let y = 0; y < names.length; y++){
    console.log(names[y])
}

  for(let name of names){
    console.log(name)  
}

let marks = [20, 40, 35, 10, 27, 100]
for(let mark of marks){
     if (mark > 30){
    console.log(mark)
}
}

let prices = [100, 250, 75, 400, 150, 320]
console.log("----All Prices----")
for (let price of prices){
        console.log(price)
    }
    console.log("----Above 200----")
    for(let price of prices){
        if (price > 200){
            console.log(price)
        }
    }
    
    console.log("----Total----")
    let totals = 0
    for(let price of prices){
        totals = totals + price
    }
    console.log("Total:" + totals)

    let names1 = ["Sarath", "Amalu", "Regu"]
    for(let value of names1){
    console.log(value)
    }
    
    for(let index in names1){
        console.log(names1[index])
    }


        let day = 10
        switch(day){
        case 1:
            console.log("Monday")
            break
        case 2:
            console.log("Tuesday")
            break
        case 3:
            console.log("Wednesday")
            break
        case 4:
            console.log("Thursday")
            break
        case 5:
            console.log("Friday")
            break
        case 6:
            console.log("Saturday")
            break
        case 7:
            console.log("Sunday")
            break
        default:
            console.log("Invalid day")
            break

        }

        let option = 3
        switch(option){
        case 1:
            console.log("Check Balance")
            break
        case 2: 
            console.log("Deposit")
            break
        case 3:
            console.log("Withdraw")
            break
        case 4: 
            console.log("transfer")
            break
        default:
            console.log("Invalid Option")
            break

        }
//Function -Instead of writing same code multiple times — write it once in a function and call it anywhere!
//   function functionName(){
 // code here
 //}


 function greetUser(name){    // Declare
    console.log("Welcome" +" "+ name)
 }

 greetUser("Amalu")    // call
 greetUser("Sarath")
 greetUser("Reghu")

 function calculateArea(width , length){
    let area = width * length
    return area
 }
 let result = calculateArea(10, 5)
 console.log("Area : " + result)


function calculateTax(price, taxRate){
    let tax = price * taxRate
    return tax
}

let taxAmount = calculateTax(1000 , 0.18)
console.log("Tax: " + taxAmount)



function calculateBalance(balance1 , deposit){
    let newBalance = balance1 + deposit
    return newBalance

}

function calculateWithdraw(balance1, amount){
    let newBalance = balance1 - amount
    return newBalance
}

function calculateInterest(balance1 , rate){
    let interest = balance1 * rate
    return interest

}
let balance1 = 10000
 balance1 = calculateBalance(balance1 , 5000)
console.log("After Deposit: " + balance1)

 balance1 = calculateWithdraw(balance1 , 3000)
console.log("After Withdrawal: " + balance1)

let totalInterest = calculateInterest(balance1, 0.05)
console.log("Interest: " + totalInterest)


//Arrow function

const calculateTax1 = (price ,taxRate) => price * taxRate
console.log("Tax: " + calculateTax1(1000 , 0.18))


let calculateSubtotal = (price, quantity) => price * quantity
let calculateDiscount = (subtotal , discountRate) => subtotal - (subtotal * discountRate)
let calculateFinalbill = (subtotal , tax) => subtotal + tax


let subtotal = calculateSubtotal(500 , 3)
console.log("subtotal: " + subtotal)
let afterDiscount = calculateDiscount(subtotal, 0.10)
console.log(" After Discount: " + afterDiscount)
let finalBill = calculateFinalbill(afterDiscount, 50)
console.log("Final Bill: " + finalBill)


//Default Function


const greetUser1 = (name = "Guest")=>{
    console.log("welcome " + name)
}
greetUser1("Sarath")
greetUser1()


const calculateTax2 = (price , taxRate = 0.18)=>{
console.log ("Tax:" + price * taxRate)
}
calculateTax2(1000 , 0.10)
calculateTax2(1000)


const calculateTax3 = (Price , taxRate = 0.18)=>Price * taxRate
console.log("Tax:" + calculateTax3(1000, 0.10))
console.log("Tax:" + calculateTax3(1000))                                                                                       