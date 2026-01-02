console.log("Program start");

function getNumber(){
    console.log("getNumber called");

    return new Promise(function(resolve){
        setTimeout(function(){
            console.log("inside timeout");
            resolve(42);
        },1000);
    });
}

getNumber().then(function(value){
    console.log("then received value:",value);
});

console.log("Program end");
