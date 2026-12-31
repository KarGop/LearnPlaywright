/* A callback function is passed as an argument to another function 
and is executed after the completion of that function. */

function foodReady() {
    console.log("Your food is ready!");
}

function orderFood(callback) { 
    //callback = foodReady -> Callback receives the function

    console.log("Food ordered!");

    setTimeout(() => {
        callback();
    }, 2000);

}

orderFood(foodReady); //foodReady is passed as an argument.


/* Output:
Food ordered!
Your food is ready!
 */