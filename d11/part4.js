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

let names=Object.getOwnPropertyNames(obj.Bio_data1.id1[0]);
console.log(names)

let key=Object.keys(obj.Bio_data1.id1[0]);
console.log(key);

let v=obj.Bio_data1.id1[0];
let str1=v.toString();
console.log(str1);