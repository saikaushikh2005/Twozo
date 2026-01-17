let array=[
    {
        id1:[
            {
                first_name:"Sai",last_name:"Kaushik",age:20
            },
            {
                first_name:"Arjun",last_name:"Then",age:21
            }
        ],
       id2:[
            {
                first_name:"Ram",last_name:"Prakash",age:25
            },
            {
                first_name:"Naveen",last_name:"Parthi"
            }
        ]
    },
    {
        id1:[
            {
                first_name:"Adhi",last_name:"V",age:50
            },
            {
                first_name:"Sri",last_name:"P",age:29
            }
        ]
    }
]

let spliced=array[1].id1.splice(0,1,{first_name:"Kumar",last_name:"Surya",age:15});
console.log(JSON.stringify(array));
console.log(JSON.stringify(spliced));

let spli=array[0].id2.splice(0,0,{first_name:"Ravi",last_name:"Shankar",age:24});
console.log(JSON.stringify(array));
console.log(spli);