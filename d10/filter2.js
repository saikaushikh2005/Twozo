 let array=[
    {
        "John":[
            {FirstName:"John",LastName:"Doe",Age:23},
            {Group:"Science",Percentage:91},
            {Group:"Maths",Percentage:69},
            {Group:"Languge",Percentage:80}
        ],
        "Jane":[
            {FirstName:"Jane",LastName:"Mary",Age:21},
            {Group:"Science",Percentage:73},
            {Group:"Maths",Percentage:89},
            {Group:"Languge",Percentage:67}
        ]
    },
    {
        "Sharukh":[
            {FirstName:"Sharukh",LastName:"Khan",Age:50},
            {Group:"Science",Percentage:91},
            {Group:"Maths",Percentage:97},
            {Group:"Languge",Percentage:90}
        ],
        "Kumar":[
            {FirstName:"Kumar",LastName:"Ganesh",Age:30},
            {Group:"Science",Percentage:67},
            {Group:"Maths",Percentage:86},
            {Group:"Languge",Percentage:67}
        ]
    }
]

array.forEach((element)=>{
    let jane="Jane";
    if(element.hasOwnProperty(jane)){
        let janeData=element[jane];
        let filtered=janeData.filter((item)=>{
            return item.Percentage>70;
        })
        console.log(filtered);  
    }
    let john="John";
    if(element.hasOwnProperty(john)){
        let johnData=element[john];
        let filtered=johnData.filter((item)=>{
            return item.Group==="Science";
        })
        console.log(filtered);
    }
    let kumar="Kumar";
    if(element.hasOwnProperty(kumar)){
        let kumarData=element[kumar];
        let filtered=kumarData.filter((item)=>{
            return item.Percentage===67;
        })
        console.log(filtered);
    }
    let sharukh="Sharukh";
    if(element.hasOwnProperty(sharukh)){
        let sharukhData=element[sharukh];
        let filtered=sharukhData.filter((item)=>{
            return item.Percentage<95;
        })
        console.log(filtered);
    }
})