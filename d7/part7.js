let arr=[12,23,47,69,51];
let newarr=arr.toString();
console.log(newarr);
let values=arr.values();
let text=""
for(let x of values){
    text+=x+" ";
}
console.log(text);
let countries=[
    {name:"India",capital:"New Delhi"},
    {name:"USA",capital:"Washington D.C."},
    {name:"China",capital:"Beijing"},
    {name:"Japan",capital:"Tokyo"}
]
let rev=countries.toReversed();
console.log(rev);
let dsc=countries.toSorted((a,b)=>b.name.localeCompare(a.name));
console.log(dsc);
let splic=countries.toSpliced(2,1,{name:"Germany",capital:"Berlin"});
console.log(splic);
let coun=JSON.stringify(countries.toString());
console.log(coun);
let coun_values=countries.values();
for(let y of coun_values){
    console.log(y.name+" "+y.capital);
}
console.log(countries.valueOf());
let arr_new=countries.with(3,{name:"Russia",capital:"Moscow"});
console.log(arr_new);
let t=arr.constructor;
console.log(t);