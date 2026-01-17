let obj={
    Bio_data1:{
        id1:[{name:"Rahul",last_name:"K",age:15}],
        id2:[{name:"Dinesh",last_name:"L",age:17}],
        id3:[{name:"Ashwin",last_name:"R",age:21}]
    },
    Bio_data2:{
        id1:[{name:"Sharukh",last_name:"K",age:24}],
        id2:[{name:"Aamir",last_name:"S",age:19}],
        id3:[{name:"Salman"}]
    }  
}

Object.assign(obj.Bio_data1.id1[0],obj.Bio_data2.id3[0]);
console.log(obj.Bio_data1);
let text=obj.Bio_data1.constructor;
console.log(text);

let Bio_data3=Object.create(obj.Bio_data2.id1[0]);
Bio_data3.id1=[{name:"Rahul",last_name:"B",age:15}];
console.log(Bio_data3);
console.log(JSON.stringify(obj));