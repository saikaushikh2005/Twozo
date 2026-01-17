let obj={
    Bio_data1:{
        id1:[{name:"Rahul",last_name:"K",age:15}],
        id2:[{name:"Dinesh",last_name:"L",age:17}],
        id3:[{name:"Ashwin",last_name:"R",age:21}]
    },
    Bio_data2:{
        id1:[{name:"Sharukh",last_name:"K",age:24}],
        id2:[{name:"Aamir",last_name:"S",age:19}],
        id3:[{name:"Salman",last_name:"H",age:26}]
    }  
}

Object.defineProperties(obj.Bio_data1,{
    id1: {value:[{name:"Sanju",last_name:"D",age:20,address:"Chennai"}]},
    id2: {value:[{name:"Hrithik",last_name:"R",age:30,address:"Coimbatore"}]}
});

Object.defineProperties(obj.Bio_data2.id1[0],{
    name: {value:"Rajinikanth",writable:false},
})
console.log(obj.Bio_data1);
console.log(obj.Bio_data2);

let ent=Object.entries(obj.Bio_data1.id1[0]);
console.log(JSON.stringify(ent));