
/*let accountDetails = [
    {accountNumber:100123, holderName: "Amalu", balance: 10000},
    {accountNumber:100345, holderName: "Sarath", balance: 75000},
    {accountNumber:100678, holderName: "Aira", balance: 100000}
]
console.log(accountDetails)
for(let account of accountDetails){
console.log(account.holderName+": " + account.balance)
}
const deposit = (account, amount)=>{
    account.balance = account.balance + amount
    return account.balance
  
}


  let newBalance = deposit(accountDetails[0],5000)

    console.log(accountDetails[0].holderName + "-"+"New Balance: " + newBalance)

    const withdrawal = (account , amount)=>{
        if(account.balance>= amount){
        account.balance = account.balance - amount
        return account.balance
    }
    else{
        console.log("Insufficient Balance")
        return(account.balance)
    }
}
    let balanceAfterWithdrawal = withdrawal(accountDetails[0] , 75000)
    console.log(accountDetails[0].holderName + "-"+"New Balance: " + balanceAfterWithdrawal)

    const interest = (account , rate)=>{
        let interestAmount = account.balance * rate
        return(interestAmount)
    }

        for(let account of accountDetails){
            let interestAmount = interest(account , 0.10)
            account.balance = account.balance + interestAmount
            console.log(account.holderName + "\n" + account.balance)
            console.log("Interest: " + interestAmount)
            
        }
        let highestBalance = 0
        let highestAccount = null
    for(let account of accountDetails){
       if(account.balance> highestBalance){
        highestBalance = account.balance
        highestAccount = account
       }

    }
    console.log("Highest Balance:" + highestAccount.holderName + " - " + highestBalance)*/



    //   Inventory Managment System


    