// async and await

/*async function myfunction() {
    const result = await somePromise();
    console.log(result)    
}
    */

//without await


const demo = async()=>
{
    let a = await "Hello , welcome to obsqura"
    console.log(a)
}
console.log(1)
demo()
console.log(2)

async function fetchdata() 
{
try {
    let respone = await  fakeapicall()
    console.log(" datareceived" , response)
}
catch(error){
    console.error("Error occured", error.message)
}
}    
function fakeapicall(){
    return new Promise((_, reject) => 
        {
      setTimeout(()=> {
        reject(new Error("Fail to fetch data")); }, 1000)  
    })
}
fetchdata()