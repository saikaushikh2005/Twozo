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
Object.freeze(obj.Bio_data1);
Object.seal(obj.Bio_data1);
Object.preventExtensions(obj.Bio_data1);
let text1=Object.getOwnPropertyDescriptors(obj.Bio_data1);
console.log(Object.isFrozen(obj.Bio_data1));
console.log(Object.isSealed(obj.Bio_data1));

console.log(Object.isExtensible(obj.Bio_data1));
let text2=Object.getOwnPropertyDescriptors(obj.Bio_data2);
console.log(JSON.stringify(text1));
console.log(JSON.stringify(text2));
console.log(obj.Bio_data1)