 let array=[
    {
        "John":[
            {FirstName:"John",LastName:"Doe",Age:23},
            {Group:"Science",Percentage:91},
            {Address:"B-40,forty street",City:"Texes"}
        ],
        "Jane":[
            {FirstName:"Jane",LastName:"Mary",Age:21},
            {Group:"Science",Percentage:73},
            {Address:"C-28,Holy street",City:"California"}
        ]
    },
    {
        "Sharukh":[
            {FirstName:"Sharukh",LastName:"Khan",Age:50},
            {Group:"Maths",Percentage:97},
            {Address:"G-11,George street",City:"Toronto"}
        ],
        "Kumar":[
            {FirstName:"Kumar",LastName:"Ganesh",Age:30},
            {Group:"Maths",Percentage:86},
            {Address:"414,Cross street",City:"Niagra"}
        ]
    }
]

array.forEach((element)=>{
    let john="John";
    if(element.hasOwnProperty(john)){
        johnData=element[john];
        let sliced=johnData.slice(-1);
        console.log(sliced);
    }
    let jane="Jane";
    if(element.hasOwnProperty(jane)){
        janeData=element[jane];
        let sliced=janeData.slice(-3,-1);
        console.log(sliced);
    }
    let sharukh="Sharukh";
    if(element.hasOwnProperty(sharukh)){
        let sharukhData=element[sharukh];
        let sliced=sharukhData.slice();
        console.log(sliced);
    }
    let kumar="Kumar";
    if(element.hasOwnProperty(kumar)){
        let kumarData=element[kumar];
        let sliced=kumarData.slice();
        console.log(sliced);

    }
})