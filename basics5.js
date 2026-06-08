let day = "tuesday"
console.log(day.length)

let subDay = day.slice(0,4) // excluding 4
console.log(subDay)

console.log(day[1])

let splitDay = day.split("s")
console.log(splitDay[0])
console.log(splitDay[1])
console.log(splitDay)


let date = "23"
let nextDate = "27"
let diff = parseInt(nextDate)  - parseInt(date)
console.log(diff)


let newQuote = day + " is funday"
console.log(newQuote)
let val = newQuote.indexOf("day")
console.log(val)


let Value = newQuote.indexOf("day", 5)
console.log(Value)


let count = 0
while(val !== -1){
    count++;
    val = newQuote.indexOf( "day", val + 1)
}
console.log(count)




