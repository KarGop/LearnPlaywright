/* To avoid the callback- callback hell -> Promise was introduced.

Promise is a JavaScript object used to handle asynchronous operations (like API calls, 
file read, timers) and gives a result in the future

it has 3 states
pending= still working
resolved = success
rejected = failed */

let promise = new Promise((resolve, reject) => {

  resolve("Task completed successfully");
  //reject("Something went wrong");

});

console.log(promise);

/* Output:
Promise {
  'Task completed successfully',
  [Symbol(async_id_symbol)]: 118,
  [Symbol(trigger_async_id_symbol)]: 100,
  [Symbol(kResourceStore)]: undefined
}
 */

/* Note: 
If a rejected Promise has no rejection handler, it may produce an unhandled rejection warning. 
*/