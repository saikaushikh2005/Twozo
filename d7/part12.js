let bikes=[
    {name:"Yamaha",price:10000},
    {name:"Bajaj",price:5000},
    {name:"Hero",price:3000},
    {name:"TVS",price:2000},
    {name:"Honda",price:4000}
]
let tof=bikes.some(bike=>bike.name==="Yamaha"&& bike.price===10000);
console.log(tof);

let index=bikes.findIndex(items=>items.name==="Yamaha");
console.log(index);

let text=Array.isArray(bikes);
console.log(text);
let num=123131;
let nu=Array.isArray(num);
console.log(nu);

let bi=["abcdefghi"];
let list=bi.keys();
let txt="";
for(let i of list){
    txt+=i+" ";
}
console.log(txt);

let mapped=bikes.map(Addprice);
function Addprice(item){
    return item.price+1000;
}
console.log(mapped);

const numbers=[100,27,32,10];
numbers.sort((a,b)=>b-a);
console.log(numbers);

const res=numbers.reduceRight(Myfunc);
function Myfunc(acc,curr){
    return curr-acc;
}
console.log(res);
