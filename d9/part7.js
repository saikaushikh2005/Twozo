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
Object.seal(att);
Object.freeze(att);
Object.isExtensible(att);
console.log(Object.isFrozen(att));
console.log(att);

let d=Object.getOwnPropertyDescriptor(att, "dept");
console.log(d.configurable);

Object.assign(att,att2);
console.log(att);

let prop=Object.getOwnPropertyNames(att);
console.log(prop);