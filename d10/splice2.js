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
    let spliced=johnData.splice(1,1,{Father:"Peter",Mother:"Nicholes"});
    console.log(spliced);
    console.log(johnData);
  }
  let jane="Jane";
  if(element.hasOwnProperty(jane)){
    janeData=element[jane];
    let spliced=janeData.splice(2,2);
    console.log(spliced);
    console.log(janeData);
  }
  let sharukh="Sharukh";
  if(element.hasOwnProperty(sharukh)){
    let shahrukhData=element[sharukh];
    let spliced=shahrukhData.splice(1,1,{Group:"Science",Percentage:99});
    console.log(spliced);
    console.log(shahrukhData);
  }
})
  
  