const school = "BPATC school and college";
console.log(school);
console.log(school.toLowerCase());
console.log(school.toUpperCase());

// uppercase = ABCD EFG
//Lowercase = abcd efg

const  subject = "Chemistry";
const book= "chemistry";
// important for string comparison
if(subject.toLowerCase() === book.toLowerCase()){ //ai function muloto email check koraar jonno use kora hoi.. karoon user coto hater and boro hater eamil o dite pare tai oi user email k lowercase a convert kore tarpor comparison kore.
    console.log("poira fataya felbo");
}
else{
    console.log("pormu na fail korle biye kore felbo");
}

// using trim function
const drink = " water";
const liquid = "water ";

if(drink.trim() === liquid.trim()){ //over all string ar agee and pise kono kono white space ba faka jaiga thakle ta trim kore dey
    console.log("panir opor nam jibon");
}
else{
    console.log("somudre pani ase khaite parina")
}