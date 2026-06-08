// Abstraction
class Vechile {
    getWheels(){

    } // since function is abstract , we cannot create an object of vechile class
}
class Car extends Vechile{
    getWheels(){
        console.log("Car has 4 wheels")
    }
}
let v = new Vechile()
v.getWheels()
let c = new Car()
c.getWheels()