//Promise
//-->pending
// -->fulfilled
//-->rejected

const { error } = require("node:console")
const { resolve } = require("node:dns")


/*let Promise = new promises(function(resolve, reject){  // (resolve = fulfilled , reject = rejected  )

})*/

const promise = Promise.resolve("Hello , Welcome to Obsqura") 
promise.then(message=>{
    console.log(message)
})


// error
new Promise((resolve, reject)=> {
    throw new Error("something went wrong")
})
.then(result => {
console.log(result)
})
.catch(error=>{

    console.error(error.message)
})


new Promise((resolve , reject)=>{
    setTimeout(()=>
        resolve("Data Loaded"), 1000

    )
})

.then(result =>{
    console.log("Sucess" , result)
})

.catch(error => {
    console.error("error" , error)

})

.finally(()=>{
    console.log("Operation completed")
}
)