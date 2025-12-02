    function wholePizza (slice, person){ //think of it like (x,y) t
       const sharePizza = slice / person; //tells us what to do -- the (/) divides 
       return  `each person gets ${sharePizza.toFixed(2)} slices of pizza; from our ${slice} slice pizza`// interpolated string
//.toFixed(number) this and the number inside tells us how many decimals to have it. 
    }
console.log(wholePizza(8,2));
console.log(wholePizza(8,3));
console.log(wholePizza(21,20));
console.log(wholePizza(10,3));


