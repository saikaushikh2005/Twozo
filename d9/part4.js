Obj={
    name:"Helan",
    age:36,
    gender:"female",
    country:"USA"
}
console.log(Object.isExtensible(Obj));
let list=Object.keys(Obj);
console.log(list);
Object.defineProperties(Obj,{age:{enumerable:false}});
console.log(Object.keys(Obj));

let str="Hello";
console.log(Object.keys(str));

let array=[10,20,30]
console.log(Object.keys(array));

let string=Obj.toString();
console.log(string);

console.log(Obj.valueOf());
console.log(Object.values(Obj))