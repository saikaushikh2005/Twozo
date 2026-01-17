let p1={
    "Banana":200,
    "Apple":100,
    "Mango":300,
    "Grapes":400,
}
let p2={
    "Coconut":100,
    "Brinjal":200,
    "Tomato":100,
    "Potato":200
}

Object.assign(p1,p2);
console.log(p1);

const person={
    name:"Raj",
    age:20,
    address:"Bangalore"
}

let obj=Object.create(person);
obj.name="Kumar";
console.log(obj);

Object.defineProperties(p1,{
    "Banana":{value:1000,configurable:true},
    "Apple":{value:2000,configurable:false},
})
console.log(p1);

let students={
    name:"Raj",age:20,dept:"CSE"
}
let text=Object.entries(students);
console.log(text);
let kvp=[
    ["name","Raj","10","Hello"],
    ["age",20,"10","Hii"],
    ["dept","CSE","12","Welcome"]
]
let o=Object.fromEntries(kvp);
console.log(o);
