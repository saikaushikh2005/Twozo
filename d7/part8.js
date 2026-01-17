let people=[
    {name:"John",age:30},
    {name:"Mike",age:20},
    {name:"Jane",age:25},
    {name:"Bob",age:35},
    {name:"Alice",age:40},
    {name:"Mary",age:45}
]
let cond=people.every(checkAge);
function checkAge(person){
    return person.age>30;
}
console.log(cond);

people.copyWithin(3,0,2);
console.log(people);

let arr=people.entries();
let txt="";
for(let i of arr){
    txt+=i.name+" "+i.age;
}
console.log(txt);

let values=["abc","cbj","djf","efsd"];
let values_entries=values.entries();
let txt2="";

    for(let i of values_entries){
        txt2+=i+" "+"\n";
    }


console.log(txt2);