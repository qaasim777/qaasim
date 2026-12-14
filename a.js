// student = {
//     name:'Ali',
//     age:18,
//     major:'computer science',
//     grade:'A'
// };
// console.log(student);
// // 2
// car = {
//     brand:'Toyota',
//     model:'Corolla',
//     color:'Blue',
//     year:2023
// }
// console.log(car.brand)
// console.log(car.model)
// // 3
// book = {
//     title:'The Great Gatsby',
//     author:'F. Scott Fitzgerald',
//     pages:180,
//     genre:'Fiction'
// }
// console.log(book['title'])
// console.log(book['author'])
// // 4
// student = {
//     name:'Ali',
//     age:20,
//     major:'computer science',
//     grade:'B'
// }
// student.age=21
// student.grade='A'
// console.log(student)
// // 5
// customer={
//     name:'hodan',
//     phone:'0612345678',
//     city: "Mogadishu"
// }
// customer['city']='Hargeisa'
// console.log(customer)
// // 6
// student={
//      name: "Amina",
//      major: "Data Science",
// }
// student.nationality='somali'
// student.phoneNumber= "0615555555" 
// console.log(student)
// // 7
// student={
//     name: 'Ahmed',
//     age: 22,
//     major:"Information Technology",
//     greet:function(){
//         console.log('hello my name is ',this.name)
//     }
// }
// student.greet()
// // 8
// bankAccount={
//     holderName: "Mohamed" ,
//     balance: 2500,
//     showBlance:function(){
//         console.log(this.holderName)
//         console.log(this.balance)
//     }
// }
// bankAccount.showBlance()
// // 9

//  product = {
//     name: "Laptop",
//     price: 750,
//     quantity: 10,
//     calculateTotal: function() {
//         return this.price * this.quantity;
//     }
// };
// console.log(product.calculateTotal());
// // 10
// employee={
//     name: "Fatima", 
//     position: "Developer",
//     department: "IT", 
//     salary: 900
// }
// for(key in employee){
//     console.log(key,employee[key])
// }
// // 11
// student={
//     name:'farhia',
//     age:21,
//     major:'computer science'
// }
// console.log(Object.keys(student))
// // 12
// student={
//     name: "Maryan",
//     age: 20, 
//     major: "Data Science",
//     grade: "B"
// }
// console.log(Object.values(student))
// // 13
// product={
//     name: "Phone",
//     price:350,
//     category: "Electronics",
//     stock: 20
// }
// console.log(Object.entries(product))
// // 14
// student={
//     name:'Ahmed',
//     age:21,
//     major:'Computer Science',
//     courses:["JavaScript", "Python", "SQL" ]
// }
// console.log(student.name)
// console.log(student.courses)
// // 15
// employee={
//     name: "Hodan", 
//     position: "Data Analyst",
//     skills:["Python", "SQL", "Excel","Power BI" ]
// }
// console.log(employee.name)
// console.log(employee.skills)
// // 16
// resturant={
//     name: "Hodan Restaurant", 
//    location:  "Mogadishu",
//    menu:["Rice", "Pasta", "Chicken", "Fish"]
// }
// console.log(resturant.name)
// console.log(resturant.menu[0])
// console.log(resturant.menu[3])
// // 
// // 17
//  student8 = {
//     name: "Amina",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"]
// };
// student8.courses.push("NLP");
// student8.courses[3] = "SQL";
// console.log(student8);
// //  18
//  student9 = {
//     name: "Abdullahi",
//     address: {
//         city: "Mogadishu",
//         district: "Hodan",
//         street: "Makaar"
//     }
// };
// console.log(student9.name);
// console.log(student9.address.city);
// // 19
//  customer2 = {
//     name: "Khadra",
//     account: {
//         accountNumber: "ACC5001",
//         accountType: "Savings",
//         balance: 3200
//     }
// };
// console.log(customer2.name);
// console.log(customer2.account.balance);
// // 20
//  employee3 = {
//     name: "Hassan",
//     position: "IT Manager",
//     contact: {
//         phone: "0611122334",
//         email: "hassan@company.com"
//     }
// };
// employee3.contact.phone = "0614905538";
// console.log(employee3.contact);
// //  21
//  student10 = {
//     name: "Mohamed",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],
//     address: {
//         city: "Mogadishu",
//         district: "Wadajir"
//     }
// };
// console.log(student10.name);
// console.log(student10.courses[1]);
// console.log(student10.address.city);
// //  22
//  product3 = {
//     name: "Laptop",
//     price: 900,
//     features: ["8GB RAM", "256GB SSD", "Core i5"],
//     supplier: {
//         name: "SomTech",
//         country: "Somalia"
//     }
// };
// console.log(product3.name);
// console.log(product3.features);
// console.log(product3.supplier.name);
// //  23
// function Student(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
// }
//  studentN = new Student("Ali", 20, "Computer Science");
//  studentM = new Student("Amina", 22, "Data Science");
// console.log(studentN);
// console.log(studentM);
// // 24
// class Car {
//     constructor(brand, year) {
//         this.brand = brand;
//         this.year = year;
//     }
//     showInfo() {
//         console.log(this.brand);
//         console.log(this.year);
//     }
// }
//  car1 = new Car("Toyota", 2022);
//  car2 = new Car("BMW", 2024);
// car1.showInfo();
// car2.showInfo();
// // 25
//  jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
//  studentX = JSON.parse(jsonData);
// console.log(studentX.name);
// console.log(studentX.courses);
// studentX.university = "Jamhuriya University";
//  updatedData = JSON.stringify(studentX);
// console.log(updatedData);