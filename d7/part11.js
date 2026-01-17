let cars= ["BMW","Maruthi","Honda"]
let t=cars.entries();
let te="";
for(let i of t){
    te+=i;
}
console.log(te);

let bikes=[
    {name:"Yamaha",price:10000},
    {name:"Bajaj",price:5000},
    {name:"Hero",price:3000},
    {name:"TVS",price:2000},
    {name:"Honda",price:4000}
]
console.log(bikes.at(2));
let arr=cars.concat(bikes);
console.log(arr);
let text=arr.constructor;
console.log(text);
bikes.copyWithin(0,2,4);
console.log(bikes);
let list=bikes.entries();
let tex="";
for(let i of list){
    tex+=" "+i[1].name+" "+i[1].price+" ";
}
console.log(tex);

let con=bikes.every(myFunc);
function myFunc(item){
    return item.price>3000;
}
console.log(con);

bikes.fill({name:"KTM",price:15000},2,4);
console.log(bikes);
let fil=bikes.findLastIndex((item)=>item.price>3000);
console.log(fil);

numbers=[12,23,48,[14,32]];
console.log(numbers.flat(2));
console.log(numbers)
let arra=[15,43,27,30,73];
let arrb=arra.flatMap((item)=>item*2);
console.log(arrb);
let arrc=numbers.flatMap((item)=>[item*2]);
console.log(arrc);

