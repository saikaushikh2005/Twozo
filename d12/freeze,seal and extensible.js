let obj={
    John:{
        name:[{firstName:"John",LastName:"Doe"}],
        Contact:[{Email:"johndoe@gmail.com",Contact:9893679876}],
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
        console.log(JSON.stringify(Object.entries(johnData)));
        Object.freeze(johnData);
        console.log(Object.isFrozen(johnData));
        console.log(Object.getOwnPropertyDescriptors(johnData));
    }
    let billy="Billy";
    if(key===billy){
        let billyData=value;
        Object.seal(billyData);
        Object.freeze(billyData);
        Object.preventExtensions(billyData);
        console.log(Object.isSealed(billyData));
        console.log(Object.isFrozen(billyData));
        console.log(Object.isExtensible(billyData));
        console.log(Object.getOwnPropertyDescriptors(billyData));
    }
    let sheldon="Sheldon";
    if(key===sheldon){
        let sheldonData=value;
        Object.freeze(sheldonData);
        Object.seal(sheldonData);
        Object.preventExtensions(sheldonData);
        console.log(Object.isSealed(sheldonData));
        console.log(Object.isFrozen(sheldonData));
        console.log(Object.isExtensible(sheldonData));
        console.log(JSON.stringify(Object.getOwnPropertyDescriptors(sheldonData)));
    }
})