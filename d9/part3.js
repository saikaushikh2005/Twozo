let obj={
    name:"John",
    age:30,
    city:"New York"
}
let des=Object.getOwnPropertyDescriptors(obj);
console.log(des);

let arr=Object.getOwnPropertyNames(obj);
console.log(arr[2]);

const products = [
    { name: 'apples', category: 'fruits' },
    { name: 'oranges', category: 'fruits' },
    { name: 'potatoes', category: 'vegetables' }
  ];


  const groupByCategory = Object.groupBy(products, product => {
    return product.category;
  });
  
  console.log(groupByCategory); 
  