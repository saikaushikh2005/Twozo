let bikes={
    name:"Yamaha",
    model:"R15",
    price:1.5,
    color:"red"
}
let list=Object.entries(bikes);
for(let [property,value] of list){
    console.log(property,value);
}

let fruits={
    apple:"red",
    orange:"orange",
    banana:"yellow"
}

let list1=Object.entries(fruits);
for(let [property,value] of list1){
    console.log(property,value);
}
"use strict"
let vegetables={
    carrot:"orange",
    potato:"white",
    tomato:"red"
}
Object.freeze(vegetables);


let kvp=[
    ["Bananas",200],
    ["Apples",100],
    ["Grapes",300]
]

let obj=Object.fromEntries(kvp);
console.log(obj);
console.log(kvp);