let obj={
    John:{
        name:[
            {firstName:"John",LastName:"Doe"}
        ],
        Contact:[
            {Email:"johndoe@gmail.com",Contact:9893679876}
        ],
        Address:[{Address:"New York",Country:"USA"}]
    },
    Jane:{
        name:[{firstName:"Jane",LastName:"Peter"}],
        Contact:[{Email:"janepeter@gmail.com",Contact:8925383680}],
        Address:[{Address:"California",Country:"USA"}]
    },
    Sheldon:{
        name:[{firstName:"Sheldon",LastName:"Cooper"}],
        Contact:[{Email:"sheldoncooper@gmail.com",Contact:9876543210}],
        Address:[{Address:"Texes",Country:"USA"}]
    },
    Billy:{
        name:[{firstName:"Billy",LastName:"Bob"}],
        Contact:[{Email:"billybob@gmail.com",Contact:7589236114}],
        Address:[{Address:"New York",Country:"USA"}]
    }
}

let entry=Object.entries(obj);
entry.forEach(([key,value])=>{
    let john="John";
    if(key===john){
        let johnData=value;

        let keyss=Object.keys(johnData);
        console.log(keyss);
    }
    let billy="Billy";
    if(key===billy){
        let billyData=value;
        let names=Object.getOwnPropertyNames(billyData);
        console.log(names);
        let values=Object.values(billyData);
        console.log(values);
        let str=billyData.toString()
        console.log(JSON.stringify(billyData.toString()))
    }
    let sheldon="Sheldon";
    if(key===sheldon){
        let sheldonData=value;
        let names=Object.getOwnPropertyNames(sheldonData);
        console.log(names);
        let keys=Object.keys(sheldonData);
        console.log(keys);
        console.log(Object.values(sheldonData));
    }
})