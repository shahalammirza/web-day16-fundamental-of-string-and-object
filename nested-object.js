const college = {
    name: 'bpatc',
    class: ['11', '12'],
    event: ['pitha otshob', 'bijoydibosh', '21 FEB'],
    unique: {
        color: 'blue',
        result: {
            gpa: 5,
            merit: 'top'
        }
    }
}

// console.log(college.class)
// console.log(college.unique.color)


// nested object property ar value change
college.unique.result.merit = 'top top top most';

// object ar vitor property ar a moddhe j array ase tar value change ar upai
college.event[1] = "16 December";


//Property delete korar way
delete college['class']

console.log(college.event)
console.log(college.unique.result.merit)
console.log(college)