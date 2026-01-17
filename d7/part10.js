let footBallers=[
    {name:"Messi",age:34},
    {name:"Ronaldo",age:35},
    {name:"Neymar",age:28},
    {name:"Mbappe",age:22}
]

footBallers.forEach(func);
function func(footBallers){
    footBallers.age*=2;
}
console.log(footBallers);
let people=["John","Doe","Jane"]
Array.prototype.Ucase=function(){
    for(let i=0;i<this.length;i++){
        this[i]=this[i].toUpperCase();
    }
}
people.Ucase();
console.log(people);

let fruits = Array.of("Banana", "Orange", "Apple", "Mango");
console.log(fruits[2]);
