// arrays declaration
var marks = Array(6) // empty array

var marks = Array(20,40,35,10,27,100)

var marks = [20,40,35,10,27,100]  // array indexing should start from 0

console.log(marks[2])

marks[3] = 14
console.log(marks)

//methods of Array



console.log(marks.length) // length of array

//push

marks.push(65)  // adds an element at end of the array

console.log(marks) 

//pop

marks.pop  // deletes an element at the end of the array

console.log(marks)

//unshift

marks.unshift(12)   // to add an element at the beginning of the array

console.log(marks)

//shift

marks.shift() // to remove an element from the beginning of the array
console.log(marks)

//indexof

console.log(marks.indexOf(100)) // to find the index of the element

//includes 
console.log(marks.includes(100)) // to find the element is present or not in an array

//slice
submarks = marks.slice(2,5)  // in this case 5th index will not count
console.log(submarks)

var sum =0 
for(let i = 0; i<marks.length;i++){
    console.log (marks[i])

    sum  = sum + marks[i]

}
console.log( "sum:" + sum)


let total = marks.reduce((sum,m)=> sum + m,0)
console.log("sum using reduce method :" + total)


let Average = marks.reduce((avg,m)=> avg + m /marks.length, 0)
console.log("Average using reduce method :" + Average )


let evenScores = []
var scores = [12,14,13,16]

for(let i =0; i < scores.length; i++){
    if(scores[i]% 2 == 0) {
        evenScores.push(scores[i])
    }
}
console.log(evenScores)                                                                                                             


//filter

let newFilterEvenscores = scores.filter(score => score%2 == 0)
console.log(newFilterEvenscores)


//map method
let mappedarray = newFilterEvenscores.map(score => score *3)
console.log(mappedarray)

let totalVal = mappedarray.reduce((sum,val)=> sum + val, 0)
console.log(totalVal)

var Scores1 = [12,13,14,16]
let sumValue = Scores1.filter(score => score%2 == 0).map (score => score*3).reduce ((sum,val)=> sum + val, 0)
console.log(sumValue)

// string Array

let fruits = ["banana", "mango", "apple", "grapes"]
    console.log(fruits.sort())  // sort method is used to sort string in ascending order 


    // reverse method

    console.log(fruits.reverse())

    var  scores2 = [12,3,19,16,14] 
    console.log(scores2.sort())  // may not work properly
    console.log(scores2.sort((a,b)=> a- b))   // asc

    console.log(scores2.sort((a,b)=> b - a))  // desc