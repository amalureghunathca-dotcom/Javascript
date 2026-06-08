function greet(){
    let name = "Amalu"
    function displayName(){
        return "hai" + " " +name
    }
    return displayName;  // clousure functionnallity.calls the function display
}
const g1 = greet()
console.log(g1)
console.log(g1())


function outer(){
    const outerval = "Hello"
    function inner(){
        console.log(outerval)
    }
    inner()
}
outer()
