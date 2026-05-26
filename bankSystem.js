// Banking System

const { log } = require("node:console");
const accounts=[]

function createAccount(name , initialDeposite){
    if(initialDeposite<=0){
       console.log("inital Deposite must be Possitive");
       return; 
    }
    const account={
        id:accounts.length+1,
        name:name,
        balance:initialDeposite
    }
    accounts.push(account)
    console.log(`Account Created Successfuly for ${name} the Balance is ${initialDeposite}`);
}
function Deposit(accountId,ammount){
    const account =accounts.find((acc)=>acc.id===accountId)
    if(!account){
        console.log("Account is not Found")
        return;
    }
    if(ammount<=0){
        console.log("Ammount must be Possitive")
        return;
    }
    account.balance +=ammount
    console.log(`Deposit ${ammount} is success and Balance Now is ${account.balance}`); 
}
function withDraw(withDrawId,ammount){
    const account=accounts.find((acc)=>acc.id===withDrawId)
    if(!account){
        console.log("Account is not Found"); 
        return;
    }
    if(withDraw<=0){
        console.log(" Not Allow because WithDraw <=0");
        return;   
    }
    if(ammount > account.balance){
        console.log("insufficient Balance");
        return;  
    }
    account.balance -= ammount
    console.log(`WithDraw ${ammount} is success and Balance Now is ${account.balance}`); 
}
function checkBalance(accountId){
    const account=accounts.find((acc)=> acc.id===accountId)
    if(!account){
        console.log("Account is not Found"); 
        return;
    }
    console.log(`this your Account : id = ${account.id} , Name = ${account.name} , Balnce = ${account.balance}`);
}
function viewAccount(){
    if(accounts.length===0){
        console.log("not Accounts");
        return;
    }
    console.log("All Acounts :");
    accounts.forEach((acc)=>{
        console.log(`id ${acc.id} = Name : ${acc.name} , Balance : ${acc.balance}`);
    })
}
createAccount("ziad Emad",1750)
createAccount("Mohamed",1750)
createAccount("Ahmed",1750)
createAccount("Ali",1750)
Deposit(1,2000)
withDraw(1,200)
viewAccount()
