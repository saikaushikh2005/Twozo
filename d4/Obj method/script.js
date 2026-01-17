const person={
    name:"John",
    age:30,
    greet:function(){
        return "Hello "+this.name;
    }
}

document.getElementById("demo").innerHTML=person.greet();

const person1={
    name:"John",
    age:30,
    gender:"Male",
    color:"White"
}

const person2={
    name:"Joe",
}

Object.assign(person1,person2);
document.getElementById("Obj_meth1").innerHTML=JSON.stringify(person2);

let txt=person1.constructor;
document.getElementById("Obj_meth2").innerHTML=txt;

const person3=Object.create(person1);
person3.name="Ravi";
document.getElementById("Obj_meth3").innerHTML=JSON.stringify(person3);
Object.defineProperties(person1,{
    language:{value:"Tamil"}
});
document.getElementById("Obj_meth4").innerHTML=JSON.stringify(person1.language);

Object.freeze(person);
person.age=28;
document.getElementById("Obj_meth5").innerHTML=person.age;

let text=Object.entries(person1);
document.getElementById("Obj_meth6").innerHTML=text;

const fruits = [
    ["apples", 300],
    ["pears", 900],
    ["bananas", 500]
    ];
    
let new_person=Object.fromEntries(fruits);
document.getElementById("Obj_meth7").innerHTML=JSON.stringify(new_person.pears);

let descriptor=Object.getOwnPropertyDescriptors(person);
document.getElementById("Obj_meth8").innerHTML=JSON.stringify(descriptor);

let prop=Object.getOwnPropertyNames(person1);
document.getElementById("Obj_meth9").innerHTML=prop[1];

const vegetables=[
    {name:"potatoes", quantity:100},
    {name:"carrots", quantity:200},
    {name:"tomatoes", quantity:300},
    {name:"onions", quantity:400},
    {name:"garlic", quantity:500},
]
Object.preventExtensions(vegetables);
let ans=Object.isExtensible(vegetables);
document.getElementById("Obj_meth11").innerHTML=ans;

let ke=Object.keys(person1);
document.getElementById("Obj_meth12").innerHTML=ke;

let towns=[
    {name:"Salem", population:10000},
    {name:"Coimbatore", population:20000},
    {name:"Chennai", population:30000},
    {name:"Madurai", population:40000}
]

const tex=towns.toString();
document.getElementById("Obj_meth14").innerHTML=JSON.stringify(tex);
const keys=Object.toString(towns);
document.getElementById("Obj_meth13").innerHTML=keys;

const myarr=towns.valueOf();
document.getElementById("Obj_meth15").innerHTML=JSON.stringify(myarr);

const arr=Object.values(towns);
document.getElementById("Obj_meth16").innerHTML=JSON.stringify(arr);