// Asynchronous - continue running other code while waiting for the prev result

console.log("Step1")
setTimeout(()=>{console.log("Step2")},3000)
console.log("Step3")

/* Output:

 Step1
 Step3
 Step2 */
