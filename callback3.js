console.log("Program start");

function getNumber(callback){
    console.log("getNumber called");

    setTimeout(function(){
        console.log("inside timeout");
        callback(42);
    },1000);

    console.log("getNumber finished");
}

getNumber(function(value){
    console.log("callback received value:",value);
});

console.log("Program end");
