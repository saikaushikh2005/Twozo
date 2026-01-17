let cine_stars=[
    {name:"Vijay",age:50},
    {name:"Ajith",age:54},
    {name:"Suriya",age:45},
    {name:"Rajinikanth",age:70},
    {name:"Ajith",age:54},
    {name:"Kamal",age:68}
]

let len=cine_stars.length;
console.log(len);
let newarr=cine_stars.map(cine=>cine.age*2);
console.log(newarr);
cine_stars.pop();
console.log(cine_stars);

Array.prototype.mul=function(){
  for(let i=0;i<cine_stars.length;i++){
    cine_stars[i].age*=2;
  }
}
cine_stars.mul();
console.log(cine_stars);
cine_stars.push({name:"Kamal",age:68});
console.log(cine_stars);

let tot=cine_stars.reduceRight(function (a,b) {
  return {age: b.age-a.age};
});

console.log(tot);