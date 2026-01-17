const ages=[12,23,27,18,31];
let op=ages.entries();
let text=""
for(let x of op){
    text+= x+" ";
}
console.log(text);
function checkAge(age){
    return age>=18;
}
let op1=ages.filter(checkAge);
console.log(op1);

console.log(ages.every(checkAge));

const person=[
    {name:'john',age:12},
    {name:'jane',age:23},
    {name:'jim',age:27},
    {name:'jill',age:18}
]
function checkAg(age){
    return person.age>18;
}
console.log(ages.every(checkAge));
person.fill("{name:'jack',age:31}",2,4);
console.log(person);
let fil=person.filter((person)=>person.age==18);
console.log(fil)

