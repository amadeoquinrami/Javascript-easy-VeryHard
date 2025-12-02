
function PPI (name, ssn) { // this is my code with 
// the parameters (name, ssn).

const patientInfo = { // created a varible that cannot be reassigned
   // this is my key object pair.
    name: "Amadeo",
    SSN : "322-22-112"
   };
    return {
        getName: function() {
            return patientInfo.name;
        }
    };
}    
const patient2 = PPI ("Amadeo", "322-22-112");// this calls and knows that name and ssn = that
// make sure this is outside of the function

console.log(patient2.name);
console.log(patient2.ssn);
console.log(patient2.getName());