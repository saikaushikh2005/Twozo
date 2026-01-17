let obj=[
    {name:"den",price:10},
    {name:"book",price:20},
    {name:"cancil",price:30},
    {name:"cotebook",price:40}
]

obj.forEach(obj =>  obj.name);
console.log({obj});

let list=obj.entries();
for(let x of list){
    console.log(x[0],x[1],x[2]);
}
console.log(obj.valueOf());

obj.sort(Func);
function Func(a,b){
    return a.name.localeCompare(b.name);
}
console.log(obj);


let val=[12,31,47,85,[17,42]];
function func(val){
    if(Array.isArray(val)){
        console.log({val})
        return val.flat()
    }
    else{
        return val*2;
    }
}
func(val);
console.log(func(val))
let val2=val.flat();
console.log(val2);

let array=[10,20,30,40];
let condition=array.includes(20,2);
console.log(condition);