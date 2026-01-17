let array=[
    {
        id1:[
            {
                first_name:"Sai",last_name:"Kaushik",age:20
            },
            {
                first_name:"Arjun",last_name:"Then",age:21
            },
            {
                first_name:"Ram",last_name:"Prakash",age:30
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

array.map(array.forEach(person => {
    person.age *= 2; 
}));
console.log(JSON.stringify(array));



