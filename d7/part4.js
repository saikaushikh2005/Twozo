let text="";
let values=[12,23,43,87,39];
console.log(values.includes(4));
values.forEach(myfunc);
function myfunc(item,index){
    text=text+index+": "+item;
}
console.log(text);
let tx="";
let countries = [
    {name: "India", capital: "Delhi"},
    {name: "USA", capital: "Washington D.C."},
    {name: "China", capital: "Beijing"},
    {name: "Japan", capital: "Tokyo"},
    {name: "Germany", capital: "Berlin"}
];
let c="hello";
console.log(Array.isArray(c));

let index = countries.findIndex(country => country.name === "USA");
console.log(index); // 1

countries.forEach(func)
function func(countries){
    tx+=countries.name+" "+countries.capital+"\n";
}
console.log(tx);

let tex="gfsakjhgfryfckyfcbsbas";
console.log(Array.from(tex));
console.log(tex);
console.log(JSON.stringify(countries.join("#")));

let valu=[10,20,30,40,50];
console.log(valu.reduce((a,b)=>a+b));

let people=[
    {name: "John", age: 20},
    {name: "Mary", age: 25},
    {name: "Pete", age: 30}
]

let filobj=people.find(checkAge);
function checkAge(person){
    return person.age > 20;
}
console.log(filobj);
