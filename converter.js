function celsiusToFahrenheit(celsius) {     
    return (celsius/(9/5))+32;
}

function fahrenheitToCelsius(fahrenheit){
    return (fahrenheit-32)*5/9;    
}


let resultF = celsiusToFahrenheit(80);
let resultC = fahrenheitToCelsius(50);

console.log(resultF);
console.log(resultC);
