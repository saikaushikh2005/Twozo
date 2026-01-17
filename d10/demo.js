let array = [
    {
      John: [
        {
          PersonalDetails:{ FirstName: "John", LastName: "Doe", Age: 23 }
        },
        {
          AcademicDetails:{ Group: "Science", Percentage: 91 },
        } 
      ],
      Jane: [
        {
          PersonalDetails:{ FirstName: "Jane", LastName: "Mary", Age: 21 }
        },
        {
          AcademicDetails:{ Group: "Science", Percentage: 73 }
        } 
      ],
    },
    {
      Sharukh: [
        {
          PersonalDetails:{ FirstName: "Sharukh", LastName: "Khan", Age: 50 }
        },
        {
          AcademicDetails:{ Group: "Maths", Percentage: 86 }
        } 
      ],
      Kumar: [
        {
          PersonalDetails:{ FirstName: "Kumar", LastName: "Muthu", Age: 29 }
        },
        {
          AcademicDetails:{ Group: "Maths", Percentage: 80 }
        } 
      ],
    }
  ];
  
  array.forEach((element) => {
    let john = "John";
    if (element.hasOwnProperty(john)) {
      let johnData = element[john];
      johnData.forEach((item)=>{
        if(item.hasOwnProperty("PersonalDetails")){
          item.PersonalDetails.Age*=2;
        }
      })
      console.log(johnData);
    }
    
  
  });
  
  
  