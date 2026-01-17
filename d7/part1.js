const city1=[
    "Mumbai",
     1.24,
     603,
     2050
]
const city2=[
   "Delhi",
    1.24,
    541,
    3100
]
const cities=city1.concat(city2);
console.log(cities);
const fruits=[
    {name:"Apple",Rate:120},
    {name:"Banana",Rate:80},
    {name:"Mango",Rate:100},
    {name:"Orange",Rate:90},
]
fruits.copyWithin(2,0,2);
console.log(fruits);
let con=fruits.constructor;
console.log(con);
const list=fruits.entries();
let text="";
for(let x of fruits){
    text+=x;
}
console.log(list);
