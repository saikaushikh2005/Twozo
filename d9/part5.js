function people(name,age,salary){
    this.name=name;
    this.age=age;
    this.salary=salary;
}
let p1=new people("John",21,10000);
let p2=new people("Mike",22,20000);
people.prototype.address="New York";
console.log(p1.address);
console.log(p2.address);
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue"
  };
  
  let descriptor = Object.getOwnPropertyDescriptor(person, "age");
  console.log(descriptor);