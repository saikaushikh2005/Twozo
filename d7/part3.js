const ages=[12,23,27,18,31];
function checkAge(age){
    return age>18;
}
console.log(ages.flatMap((x)=>x*2));
console.log(ages.find(checkAge));
const person=[
    {name:'john',age:12},
    {name:'jane',age:23},
    {name:'jim',age:27},
    {name:'jill',age:18},
    {name:'jack',age:31},
    {name:'joe',age:20},
    [
        {name:'john',age:12},
        {name:'jane',age:23}
    ]
]
console.log(person.find(check));
function check(person){
    return person.age>18;
}

console.log(person.findIndex(check));
console.log(person.findLast(check));
console.log(person.findLastIndex(check));
console.log(person.flat());
console.log(person);
