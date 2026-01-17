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
                first_name:"Ravi",last_name: "Raj",age:34
            }
        ]
    }
]
let sliced=array[0].id2.slice(0,1);
console.log(JSON.stringify(sliced));

let sli=array[0].id1.slice(0);
console.log(JSON.stringify(sli));