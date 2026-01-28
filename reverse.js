const sentence = "i am learning web dev";

// reverse solution1
// let reverse = '';
// for(const letter of sentence){
//     // console.log(letter);
//     reverse = letter + reverse;
// }
// console.log(reverse);

// reverse solution2
// let rev = '';
// for(let i= 0; i<sentence.length; i++){
//     // console.log(sentence[i]);
//     const letter = sentence[i];
//     rev = letter + rev;
// }
// console.log(rev);

// solution 2 shortcut way
let reversed = sentence.split('').reverse().join('');
console.log(reversed);
