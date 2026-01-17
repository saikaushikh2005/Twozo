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
                "Salary":50000,
                "Bonus":10000,
                "Company":"XYZ"
            }
        ]

    }
]
array.forEach((element)=>{
    let personalDetails="PersonalDetails";
    if(element.hasOwnProperty(personalDetails)){
        let personalData=element[personalDetails];
        let txt=personalData.some((age)=>{
            return age.Age<20;
        })
        console.log(txt);
    }

    let education="Education";
    if(element.hasOwnProperty(education)){
        let educationData=element[education];
        let txt=educationData.some((branch)=>{
            return branch.Branch==="CSE";
        })
        console.log(txt);
    }

    let skills="Skills";
    if(element.hasOwnProperty(skills)){
        let skillsData=element[skills];
        let txt=skillsData.every((skill)=>{
            return skill.Experience<=5;
        })
        console.log(txt);
    }

    let salary="Salary";
    if(element.hasOwnProperty(salary)){
        let salaryData=element[salary];
        let txt=salaryData.some((item)=>{
            return item.Bonus>8000
        })
        console.log(txt);
    }
})