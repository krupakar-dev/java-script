console.log("Hello World");

/*
Data types

1. String
2. Number
3. Boolean
4. Null
5. Undefined
6. Array
7. Object
*/

/*
const, let, var
*/

let name="Krupakar";
console.log("name:" +name); //String
let age=24;
console.log("age:" +age); //number
let isValid=true;
console.log("isValid:" +isValid); //Boolean
let address=null;
console.log("address:" +address);
let phoneNumber;
console.log("phoneNumber:" +phoneNumber);
let hobbies=["reading","writing","eating"];
console.log("hobbies:" +hobbies);
let product= {
    id:1,
    name:"Laptop",
    price: 90090,
    discountPercentage:10,
    rating:4.5,
    stock:50,
    brand:"TechBrand",
    category: "Electronic",
    address:{
        Street:"123 main st",
        city:"techvile",
    },
};
console.log(product);
console.log(product.name);
