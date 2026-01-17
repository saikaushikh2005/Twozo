let array=[
  {
      PersonalDetails:[
          {
              "Name":"Rajesh",
              "Age":25,
              "Gender":"Male",
              "Address":"Bangalore"
          }
      ],
      Education:[
          {
              "College":"PES",
              "Branch":"CSE",
              "Percentage":94
          }
      ],
      Skills:[
          {
              "Skill":"Java",
              "Experience":5,
              "Company":"ABC"
          }
      ],
      Salary:[
        {
          "Salary":10000,
          "Bonus":2000,
          "Company":"XYZ"
        }
      ]

  }
]

array.forEach((element)=>{
  let personalDetails="PersonalDetails";
  if(element.hasOwnProperty(personalDetails)){
    let personalData=element[personalDetails];
    let mapped=personalData.map((item)=>{
      item.Age*=2;
      return item;
    })
    console.log(mapped);
  }
  let education="Education";
  if(element.hasOwnProperty(education)){
    let educationData=element[education];
    let mapped=educationData.map((item)=>{
      item.Branch="ECE";
      return item;
    })
    console.log(mapped);
  }
  let skills="Skills";
  if(element.hasOwnProperty(skills)){
    let skillsData=element[skills];
    let mapped=skillsData.map((item)=>{
      item.Company="ZYX";
      return item;
    })
    console.log(mapped);
  }
  let salary="Salary";
  if(element.hasOwnProperty(salary)){
    let salaryData=element[salary];
    let mapped=salaryData.map((item)=>{
      item.Bonus*=2;
      return item;
    })
    console.log(mapped);
  }
})