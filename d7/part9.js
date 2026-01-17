const sports=[
    {name:"Cricket",teams:10},
    {name:"Football",teams:16},
    {name:"Hockey",teams:8},
    {name:"Tennis",teams:4}
]
let v=sports.values();
t="";
for(let i of v){
    t+=i.name+" ";
}
console.log(t);
let condi=sports.some(checkTeams);
function checkTeams(item){
    return item.teams>8;
}
console.log(condi);

let filtered=sports.filter((items)=>items.teams>9);
console.log(filtered);

const myArr = [1, 2, 3, 4, 5, 6,[7,8]];
const newArr = myArr.flatMap((x) => x * 2);
console.log(newArr);

let str="Sai Kaushik H";
const arr=Array.from(str);
console.log(arr);

