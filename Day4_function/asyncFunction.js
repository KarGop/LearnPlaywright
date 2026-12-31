/* 
Async/Await (introduced in ES2017)
----------------------------------
async/await was introduced in ES2017, async function always returns a Promise and await pauses 
execution until the Promise is resolved or rejected.

async means this function may take time to complete the task
it also allows using await inside the function 

await mean wait until the task is completed
after that go to next line
 */

let marks = 40

function getResult(){

    return new Promise((resolve,reject)=>{
        if(marks>35){
            resolve('passed')
        }else{
            reject('failed')
        }
    })
}

async function progress(){

    try{
        const result = await getResult()
        console.log(result); 
    }catch(error){
console.log(error);

    };

}
progress()

/* Output:
passed */


/* 
Functions that handle asynchronous tasks. Declared with async, they return a Promise, 
and you can use await inside them to pause until another Promise resolves.

ex:

async function data()=>{

await page.goto("url")
await page.locator("username").fill("demoslaesmanager")

}
 */