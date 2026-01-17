let obj1={
    name:"Sai Kaushik",
    age:20,
    city:"Hyderabad",
    state:"Telangana"
}
let obj2={
    name:"Ram Prasath",
    age:22
}

Object.assign(obj1,obj2);
console.log(obj1);
console.log(obj2);
console.log(obj1.constructor)

let man=Object.create(obj1);
man.name="Sai Kaushik";
man.age=20;
console.log(man);

Object.defineProperties(obj1,{
    name:{value:"Sai Kaushik"},
    age:{value:27}
});
console.log(obj1);