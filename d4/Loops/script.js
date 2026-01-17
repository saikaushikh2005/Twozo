const person=[
    "John",
    30,
    "Developer"
]
let txt="";
for(let i=0;i<person.length;i++){
    txt+=person[i]+" ";
}

document.getElementById("for_loop").innerHTML=txt;

let text="";
for(let x in person){
    text+=person[x]+" \n";
}

document.getElementById("forin_loop").innerHTML=text;

let tx="";
for(let y of person){
    tx+=y+" ";
}
document.getElementById("for_in").innerHTML=tx;

let t="";
let i=0;
while(i<person.length){
    t+=person[i]+" ";
    i++;
}
document.getElementById("while_loop").innerHTML=t;
