function factorial(n) {
    //check if the input parameter as a key in chche
    if(n in factorial.cache) { // if present
        return factorial.cache[n]
    }
    let result = 1;
    for(let i=n; i>0; i--){
        console.log("loading..")
        result = result * i
    }
    // before return result update the cache
    factorial.cache[n] = result;
    return result
}
console.log(typeof factorial)  // function -> sepecial objects in javascript - can have properties and methods
console.log(factorial.length);
factorial.cache = {}

console.log(factorial(5))
console.log(factorial(5))
console.log(factorial(6))
console.log(factorial(6))
console.log(factorial.cache)