let foodAvailable = false;

let promise1 = new Promise((resolve, reject) => {
  if (foodAvailable) {
    resolve("food is ready");
  } else {
    reject("no delivery");
  }
});

promise1
  .then(result => console.log(result)) //handel succeeds -> reslove
  .catch(error => console.log(error))  // handles error -> reject

/* Output:
no delivery
 */