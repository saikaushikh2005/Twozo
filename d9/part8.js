let att={
    name:"Raj",
    age:20,
    dept:"CSE"
}

let att2={
    name:"Sri",
    age:27,
    Address:"Tvl"
} 
let d=Object.getOwnPropertyDescriptor(att, "dept");
console.log(d.configurable);

Object.assign(att,att2);
console.log(att);

let prop=Object.getOwnPropertyNames(att);
console.log(prop);

let fruits={
    "apple":"red",
    "orange":"orange",
    "mango":"yellow"
}
console.log(Object.getOwnPropertyNames(fruits));