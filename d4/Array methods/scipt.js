const cars=[
    "BMW",
    "Audi",
    "Mercedes"
];
let cars2=cars.valueOf();
document.getElementById("arr_meth37").innerHTML=cars2;


const bikes=[
    11,
    2,
    7,
    4,
    8,
    13,
    7,
    10,
    9
]

let list=bikes.keys();
let text1="";
for(let x of list){
    text1+=x+"<br>"
}
document.getElementById("arr_meth17").innerHTML=text1;

const cycles=[
    "Hero",
    "TVS",
    "Captain"
]

cars[0] = "Opel";
cars.sort();
cars.push("MS");
cars.pop();
let l=cars.length;

document.getElementById("arr_meth").innerHTML=cars.concat(bikes,cycles);
const isBelowThreshold = (currentValue) => currentValue < 40;
document.getElementById("arr_meth1").innerHTML=bikes.every(isBelowThreshold);
document.getElementById("arr_meth2").innerHTML=l;
document.getElementById("arr_meth3").innerHTML=bikes.fill(2,2,4);
let res=bikes.filter((bikes)=>bikes<5);
document.getElementById("arr_meth4").innerHTML=res;

const arr=[-1,-2,-3,0,1,2,3,4,5,6,7,13];
function isPrime(num){
    for(let i=2;num>i;i++){
        if(num%i===0){
            return false;
        }
        return num>1;
    }
}

document.getElementById("arr_meth5").innerHTML=arr.filter((isPrime));
document.getElementById("arr_meth6").innerHTML=bikes.find((elements)=>elements>=5)
const people = [
    { name: 'John', age: 24, phno: 7927397223 },
    { name: 'Raja', age: 26, phno: 9234322343 },
    { name: 'Ravi', age: 28, phno: 9234322343 }
];



function isAged(person) {
    return person.age === 28;
}

const foundPerson = people.find(isAged);

document.getElementById("arr_meth7").innerHTML = foundPerson 
    ? `Name: ${foundPerson.name}, Age: ${foundPerson.age}, Phone Number: ${foundPerson.phno}`
    : "No person found";

const isLarger=((element)=>element>8);
document.getElementById("arr_meth8").innerHTML=bikes.findIndex(isLarger);

const isLastLargest=bikes.findLast((element)=>element>10);
let fou=bikes.indexOf(isLastLargest);
document.getElementById("arr_meth9").innerHTML=bikes[fou];

const isLastLargestindex=(element)=>element>10;
document.getElementById("arr_meth10").innerHTML=bikes.findLastIndex(isLastLargestindex);

const filtered=people.filter((people)=>people.age>25);
document.getElementById("arr_meth11").innerHTML=JSON.stringify(filtered, null, 2);;

const arr1=[1,[2,3,4],5,[6,[7,8]]];
document.getElementById("arr_meth12").innerHTML=arr1.flat();

const arr2=[2,4,5,6,8,13];
const op=arr2.flatMap((x)=>x*2);
document.getElementById("arr_meth13").innerHTML=op;

let a=10;
const numbers=[11,16,15,26,31];
numbers.forEach(func);

function func(numbers){
    a+=numbers;
}
document.getElementById("arr_meth14").innerHTML=a;

let text="jahgdsf";
const arrr=Array.from(text);
document.getElementById("arr_meth15").innerHTML=arrr;


document.getElementById("arr_meth16").innerHTML=arr.map(Math.sqrt);

const per=[
    {firstName:"John",Lastname:"Doe"},
    {firstName:"Anna",Lastname:"Smith"},
    {firstName:"Peter",Lastname:"Jones"}
]

per.pop();

document.getElementById("arr_meth18").innerHTML=per.map(getFullName);

function getFullName(item){
    return [item.firstName + " " + item.Lastname].join(" ");
}

let fruits=Array.of("Appla","Mango","Grapes");
fruits.pop();
document.getElementById("arr_meth19").innerHTML=fruits;

function parents(name,age,color){
    this.name=name;
    this.age=age;
    this.color=color;
}

const father=new parents("John",40,"black");
const mother=new parents("Anna",38,"white");

parents.prototype.nationality="Indian";
document.getElementById("arr_meth20").innerHTML=
"My father is "+father.nationality+"<br>"
+"My mother is "+mother.nationality;

const games=[
    {name:"Cricket",price:100},
    {name:"Football",price:200},
    {name:"Basketball",price:300}
]

games.push({name:"Soccer",price:300});
document.getElementById("arr_meth21").innerHTML=JSON.stringify(games);
document.getElementById("arr_meth22").innerHTML=JSON.stringify(games[0].name);

const numb=[100,20,45];
document.getElementById("arr_meth23").innerHTML=numb.reduce(getDiff);
function getDiff(total, num) {
    return total - num;
}
const numbs=[100.25,20.75,45.50];
document.getElementById("arr_meth24").innerHTML=numb.reduce(getSum1,0);
function getSum1(total1, num1) {
    return total1 + Math.round(num1);
}

const values=[10,12,17,36,125];
document.getElementById("arr_meth25").innerHTML=values.reduceRight(myfunc);
function myfunc(total, num) {
    return total + num;
}

const dept=[
    {name:"CSE",code:100},
    {name:"ECE",code:200},
    {name:"EEE",code:300}
]
const dep=dept.reverse();
document.getElementById("arr_meth26").innerHTML=JSON.stringify(dep);
document.getElementById("arr_meth27").innerHTML=JSON.stringify(dept.shift());

const companies=[
    {name:"Google",age:20},
    {name:"Amazon",age:15},
    {name:"Facebook",age:10}
]
document.getElementById("arr_meth28").innerHTML=JSON.stringify(companies.slice(-1));

const no=[12,32,43,67,91];
document.getElementById("arr_meth29").innerHTML=no.some(check);
function check(num) {
    return num < 2;
}

const movies=[
    {name:"Captain Miller",year:2023},
    {name:"Avengers:Endgame",year:2020},
    {name:"Avengers:Infinity War",year:2016}
]
document.getElementById("arr_meth30").innerHTML=movies.some(check);
function check(movie) {
    return movie.year == 2019;
}

document.getElementById("arr_meth31").innerHTML=JSON.stringify(movies.sort((a,b)=>a.year-b.year));

const cities=[
    {name:"London",population:1000000},
    {name:"Paris",population:2000000},
    {name:"Berlin",population:3000000}
]
const city=cities.toReversed();
document.getElementById("arr_meth32").innerHTML=JSON.stringify(city);
const citySorted=cities.toSorted((a,b)=>a.name-b.name);
document.getElementById("arr_meth34").innerHTML=JSON.stringify(citySorted);

const integers=[12,-37,53,41,-21];
integers.splice(2,0,"100");
document.getElementById("arr_meth33").innerHTML=integers;

const countries=[
    {name:"India",capital:"New Delhi",population:300000000},
    {name:"USA",capital:"Washington",population:2300000000},
    {name:"China",capital:"Beijing",population:50000000000}
]
let coun=countries.valueOf();
document.getElementById("arr_meth38").innerHTML=JSON.stringify(coun);

countries.unshift({name:"Japan",capital:"Tokyo",population:90000000})
document.getElementById("arr_meth35").innerHTML=JSON.stringify(countries);
const lis=countries.values();
let li="";
for(let i of lis){
    li+=i + "<br>";
}
document.getElementById("arr_meth36").innerHTML=JSON.stringify(li);

let cricketers=[
    {name:"Virat",age:30},
    {name:"Rohit",age:32},
    {name:"Rahul",age:28}
]
const new_cric=cricketers.with(2,{name:"Dhoni",age:40});
document.getElementById("arr_meth39").innerHTML=JSON.stringify(new_cric);
cricketers.copyWithin(2,0);
document.getElementById("arr_meth40").innerHTML=JSON.stringify(cricketers);
let newcric=new_cric.filter(new_cric => new_cric.age>31);
document.getElementById("arr_meth41").innerHTML=JSON.stringify(newcric);
