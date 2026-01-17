let array=[
    {
        id1:[
            {
                first_name:"Sai",last_name:"Kaushik",age:20
            },
            {
                first_name:"Arjun",last_name:"Then",age:20
            },
            {
                first_name:"Gopal",last_name:"L",age:30
            }
        ],
       id2:[
            {
                first_name:"Ram",last_name:"Prakash",age:25
            }
        ]
    },
    {
        id1:[
            {
                first_name:"Adhi",last_name:"V",age:20
            }
        ]
    }
]

let filtered=array[1].id1.filter((person)=>person.age===20);
console.log(filtered);

let fil=array[0].id2.filter((person)=>person.first_name="Sai");
console.log(fil);