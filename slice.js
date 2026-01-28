// ========= slice method ======================

let name = "shahalam";
let part = name.slice(1,5); //1 hose start point and 5 ar before porjonto nibe.. ai vabe slice  kora hoi
console.log(part);

//=============== split method ===============
const sentence = "i am a good and hardworking person";
// console.log(sentence.split()) // string k array te convert kore.
console.log(sentence.split(' ')); //word by word alada kore rakbe
console.log(sentence.split('a')) //j khane a ace  syta alada kore


const friendsStr = "rahim,sagor,kalam,shahalam,shamim,sharmin";
const friends = friendsStr.split(','); // stringta array te convert hoye koma diye bivokto kore
console.log(friends);

const schoolFrind = [ 'rahim', 'sagor', 'kalam', 'shahalam', 'shamim', 'sharmin' ];
console.log(schoolFrind.join()); // join() array ar protita opadan koma(,),-,|, diye join kora hoi. 
console.log(schoolFrind.join('-'));
console.log(schoolFrind.join('|'));

