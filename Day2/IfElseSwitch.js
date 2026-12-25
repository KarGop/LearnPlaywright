//if statement : execute a block of code only if specified condition is true

//if-else : execute one block of code if the condition is true, otherwise
//execute another block

//else if : used to check multiple conditions

/* 
syntax
if (condition) {
    
} else {
    
} */

function student(marks){
    //let marks = 40

    if(marks>80){
        console.log('distinction');
        
    }else if(marks>60){
        console.log('First class');
        
    }
    else{
        console.log('second class');
        
    }
}

student(40)

//switch statemet is a conditional statement that executes one lock of code
//from multiple options based on the value of an expression

/* syntax
switch (key) {
    case value:
        
        break;

    default:
        break;
} */

    let alertType= 'prompt'
function alert(){
    switch (alertType) {
        case "simple":
           console.log('simple alert');
           break
           case "confirm":
            console.log('confirm alert');
            break
            case "prompt":
                console.log('prompt alert');
                break
        default:
            console.log('invalid alert');  
           
    }
}
alert()