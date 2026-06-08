
//variables in Objects

let person=   // is the object
{
    firstName: "tim",
    lastName: "jo", //: is the format
    age : 24, 
    fullName: function(){
        console.log(this.firstName + this.lastName)

    }
}
console.log(person.fullName())
console.log(person.lastName)
console.log(person['lastName'])
console.log(person.firstName)
person.firstName = "tim dane"
console.log(person.firstName)
person.gender = "male"
console.log(person)

delete person.gender
console.log(person)
console.log('gender' in person)

console.log('firstName' in person)


for(let key in person){
    console.log(person[key])
}
console.log(person.fullName())



