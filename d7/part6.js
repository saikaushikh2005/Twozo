let superheroes=[
    {name:"Batman",age:40},
    {name:"Superman",age:30},
    {name:"Spiderman",age:25},
    {name:"Ironman",age:35},
    {name:"Hulk",age:45}
]

let arr=[45,20,25,30,35];
function check(num){
    return num>30
}
let val=arr.findLast(check);
console.log(val);

let A=["10","20","30","40"];
let B=A.includes("20");
console.log(B);

let v=superheroes.shift();
console.log(superheroes);
console.log(superheroes);
superheroes.unshift({name:"Batman",age:40});
console.log(superheroes);

let sliced=superheroes.slice(-3);
console.log(sliced);

let va=superheroes.some(CheckAge);
function CheckAge(val){
    return val.age<20;
}
console.log(va);
console.log(superheroes.sort((a,b)=>a.name.localeCompare(b.name)));
let alphabets=['a','d','x','g'];
alphabets.sort();
console.log(alphabets);