const person = {
    name: "shahalam",
    age: 28,
    profession: "developer",
    married: true,
    salary: 25000,
    'fav Places': ['bandorbon', 'kuwakata', 'sentmartin']
}

// DOT notaion diye property ar value update kora jai
person.salary = 400000;

// Third Bracket notaion diye property ar value update kora jai
person['name'] = "Mirza";
person['fav Places'] = ['thailand', 'china', 'japan'];
const keyWord = 'profession'

const propNamw = 'profession'
person[propNamw] = 'software enginner'
console.log(person)
console.log(person[keyWord])


