

function launchBrowser(browser)
{
if(browser==='Chrome'){
 console.log("Browser value is "+ browser)
}
}
launchBrowser('Chrome')


let testType='Sanity'
function runTests(){
    switch(testType) {
        case "smoke":
            console.log("Test type is "+ testType)
            break
            case "smoke":
            console.log("Test type is "+ testType)
            break
        case "Sanity":
            console.log("Test type is "+ testType)
            break
        case "Regression":
            console.log("Test type is "+ testType)
            break        
        default:
            console.log("Test type is Smoke")
    }

}
runTests()