const mobile = {
    name: "samsung",
    price: 25000,
    color: "black",
    isNew: true
}

// array k loop a anar jonno amra: for of
// aobject k loop a anar jonno amra: for in

for(const prop in mobile){
    // console.log(prop);
    // console.log(mobile[prop]);
}

const keys = Object.keys(mobile);
console.log(keys)
for(const key of keys){
    console.log(key, ':', mobile[key]);
}