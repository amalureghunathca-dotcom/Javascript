module.exports =class Person{   // Class Name always starts in Capital letter
    constructor(firstname, lastname){
        this.firstname = firstname
        this.lastname = lastname
    }
    fullname(){
        console.log(this.firstname + this.lastname)
    }
    age = 25
    get location(){
        return 'Canada'
    }
}
/*let person = new Person()
console.log(person.age)
console.log(person.location)

let person1 = new Person("tim" , "joseph")
    console.log(person.fullname())

    let person2 = new Person("Chris","johns")
    console.log(person2.fullname())
*/
