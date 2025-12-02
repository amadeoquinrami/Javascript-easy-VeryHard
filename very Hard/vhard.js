
//  beginning of constructor 
function Person (name, job, age) {
    this.name = name;
    this.job = job;
    this.age = age;
} 
// code above makes a "Person" object to recieve it own property everytime.

// creating a prototype with the exercise method ( "prototype" shares the methods like "exercise, and fetch")
Person.prototype.exercise = function (){  
console.log( "Pickle ball is my favorite sport, to watch.")
};
Person.prototype.fetchJob = function () { 
    console.log(`${this.name} is a ${this.job}.`); 
};
//code above allows for every "Person" to share (exercise, and fetch) also known inheritance


function Programmer(name, job, age, languages = []) {
    Person.call(this, name, job, age); // "Person" is being called inside of "Programmer" initiating the start.
    this.languages = languages;
    this.busy = true; //in this function it also creates new specific properties "this.languages" and "this.busy"
}
//essentially the "Person" is initiating and inheriting the new language array using "[]"

Programmer.prototype = Object.create(Person.prototype);// this links "Person.methods/fetch" and "Programmers" together
Programmer.prototype.constructor = Programmer; // need this line because it repairs the code before and relinks them
// (Person is like the parent and Programmer is the child)
// theses are the Programmer methoods
Programmer.prototype.completeTask = function () {
    this.busy = false; // settiing this = to false
  };
    Programmer.prototype.acceptNewTask = function (){
    this.busy = true;
};
Programmer.prototype.offerNewTask = function () {
    if (this.busy) {
        console.log(`${this.name} can't accept any new task right now.`);
    } else {
        console.log(`${this.name} would love to take on a new responsibilty.`);
    }
};
Programmer.prototype.learnlanguage = function (newLang) {
    this.languages.push(newLang);
};
Programmer.prototype.listlanguages = function () {
    return `${this.name} knows: ${this.languages.join(", ")}`;
};


// now the testing begins
const person1 = new Person("Harold", "Backend Engineer", 20);
// 
const c1 = new Programmer("Tina", "front of house", 45)
const c2 = new Programmer("Adam", "fullstack enginer", 49)
const c3 = new Programmer("Amadeo", "front-end UX designer", 21)

c1.learnlanguage("CSS");
c2.learnlanguage("C++");
c3.learnlanguage("JAVA");

console.log(c1.listlanguages());
console.log(c2.listlanguages());
console.log(c3.listlanguages());

console.log(person1);
console.log(c1);
console.log(c2);
console.log(c3);

person1.exercise();
person1.fetchJob();