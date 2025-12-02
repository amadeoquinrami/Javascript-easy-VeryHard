 function TodayFreeExercise() {
    let today = 0;   //a way for us to remember 
   return function(todayExercise) {
        today++;  //this amakes the counter go up
        return `Day ${today} - Today's exercise: ${todayExercise}`;
    };
 } 
 const exercise = TodayFreeExercise();   

 console.log(exercise("Running"));//this is the first day 
 console.log(exercise("Swimming")); 
 console.log(exercise("Dancing"));
 console.log(exercise("Fencing"));
 



