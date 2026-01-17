let array=[
    {
        id:[
            {
                first_name:"Sai",last_name:"Kaushik",age:10
            },
            {
                first_name:"Arjun",last_name:"Then",age:30
            },
            {
                first_name:"Ram",last_name:"Prakash",age:29
            }
        ],
        id2:[
            {
                first_name:"John",last_name:"Doe",age:20
            },
            {
                first_name:"Jane",last_name:"Jill",age:21
            }
        ]
    }
]
console.log( array.forEach((person)=>person.age===29));
console.log(array.forEach.some((person)=>person.age===22))
