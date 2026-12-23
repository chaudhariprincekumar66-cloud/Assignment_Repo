Q:1
// What is a Class in JavaScript?
// class Laptop {
//     constructor(brand, ram) {
//         brand = brand;
//         ram = ram;
//     }
//     showSpecs() {
//         console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
//     }
// }
// const l1 = Laptop("HP", 16);
// l1.showSpecs();

Answer:1

// class Laptop {
//     constructor(brand, ram) {
//         this.brand = brand;
//         this.ram = ram;
//     }
//     showSpecs() {
//         console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
//     }
// }
// const l1 = new Laptop("HP", 16);
// l1.showSpecs();
// Brand: HP, RAM: 16GB

Q:2
// Debug the code & Guess the output
// class Temperature {
//     constructor(celsius) {
//         this.celsius = celsius;
//     }
//     toFahrenheit {
//         return (this.celsius * 9/5) + 32;
//     }
// }
// const t = new Temperature(25);
// console.log(t.toFahrenheit());

Answer:2

// class Temperature {
//     constructor(celsius) {
//         this.celsius = celsius;
//     }
//     toFahrenheit(){
//         return (this.celsius * 9/5) + 32;
//     }
// }
// const t = new Temperature(25);
// console.log(t.toFahrenheit());
// // 77

Q:3
// What is the difference between a class declaration and creating objects from it? Explain the role of the constructor and why methods defined inside a class are shared among all instances.

Answer:3



Q:4
// Create a class MovieTicket with properties movieName, seatNumber, and price. Add a method printTicket() that displays all details. Create three ticket objects and print their information.

Answer:4
// class MovieTicket{
//     constructor(movieName,seatNumber,price){
//         this.movieName = movieName;
//         this.seatNumber = seatNumber;
//         this.price = price;
//     }
//     printTicket(){
//         return `Movie name is ${this.movieName}, reserve seat number is ${this.seatNumber},
//         And price of ticket is ${this.price} $`
//     }
// }
// let a = new MovieTicket("Sarfira",5,4)
// console.log(a.printTicket())



Q:5
// Create a class WaterBottle with properties brand and capacityInLitres. Add a method isReusable() that returns true if capacity is greater than 1 litre, otherwise false. Create two objects and display the result of the method for each.

Answer:5 
// class WaterBottle{
//     constructor(brand,capacityInLitres){
//         this.brand = brand;
//         this.capacityInLitres = capacityInLitres;
//     }
//     isReusable(){
//         if (this.capacityInLitres>1){
//             return true
//         }else{
//             return false
//         }

//     }
// }
// let b = new WaterBottle("Amul",2)
// console.log(b.isReusable())


// What is Inheritance?

Q:1

// Debug the code & Guess the output

// class Appliance {
//     constructor(name) {
//         this.name = name;
//     }
//     turnOn() {
//         console.log(`${this.name} is now ON`);
//     }
// }
// class Fan extends Appliance {
//     rotate() {
//         console.log(`${this.name} is rotating`);
//     }
// }
// const f = new Fan();
// f.turnOn();
// f.rotate();

Answer:1

// class Appliance {
//     constructor(name) {
//         this.name = name;
//     }
//     turnOn() {
//         console.log(`${this.name} is now ON`);
//     }
// }
// class Fan extends Appliance {
//     constructor(name){
//         super(name)
//     }
    
//     rotate() {
//         console.log(`${this.name} is rotating`);
//     }
// }
// const f = new Fan("Jai");
// f.turnOn();
// f.rotate();
// //Jai is now ON
// // Jai is rotating

Q:2
// Debug the code & Guess the output
Answer:2

// class Instrument {
//     constructor(type) {
//         this.type = type;
//     }
// }
// class Guitar extends Instrument {
//     constructor(type) {
//         super(type)
//     }
//     play() {
//         console.log(`Playing the ${this.type}`);
//     }
// }
// const g = new Guitar("Acoustic");
// g.play();
// console.log(g.type);


Q:4
// Create a parent class Furniture with a method materialInfo() that prints “Made of wood”. Create a child class Chair that inherits from Furniture and adds a method hasArmrest(). Create an object of Chair and call both methods.

Answer:4 
// class Furniture{
//     materialInfo(){
//         return `Made of wood`
//     }
// }
// class Chair extends Furniture{
//     hasArmrest(){
//         return `this is for nature`
//     }
// }
// let firstMethod = new Furniture()
// let secondMethod = new Chair()
// console.log(firstMethod.materialInfo())
// console.log(secondMethod.hasArmrest())


Q:5
// Create a parent class Account with properties username and email. Create a child class PremiumAccount that inherits from Account and adds a property subscriptionPlan. Create an object and demonstrate access to both parent and child members.
Answer:5
// class Account{
//     constructor(username,email){
//         this.username = username
//         this.email = email

//     }
// }
// class PremiumAccount extends Account{
//     constructor(username,email,subscriptionPlan){
//         super(username,email)
//         this.subscriptionPlan = subscriptionPlan


//     }
//     demonstrate(){
//         return `Username :${this.username}; user Email address ${this.email}; Have subscription plan ${this.subscriptionPlan}`
//     }
// }
// let a = new PremiumAccount("Jai","nifdfgh@gmail.com","yes")
// console.log(a.demonstrate())


Q:6
// Create a parent class VehiclePart with partName and cost. Create a child class Engine that adds horsePower. Use super() and write a method that prints all three values. Demonstrate with an object.
Answer:6 
// class VehiclePark{
//     constructor(partName,cost){
//         this.partName = partName;
//         this.cost = cost;
//     }
// }
// class Engine extends VehiclePark{
//     constructor(partName,cost,housePower){
//         super(partName,cost)
//         this.housePower = housePower
//     }
//     value(){
//         return `Partname : ${this.partName}; Cost : ${this.cost}; House Power : ${this.housePower}`
//     }
// }
// let q = new Engine("starter",5000,4)
// console.log(q.value())


// Method Overriding
Q:1
// Debug the code & Guess the output
// class MediaPlayer {
//     play() {
//         console.log("Playing media...");
//     }
// }
// class VideoPlayer extends MediaPlayer {
//     play(){
//         console.log("Playing video with subtitles");
//     }
// }
// const v = new VideoPlayer();
// v.play()



Q:2
// Create a parent class Transport with a method move(). Create child classes Train and Airplane that override move() with their own messages. Create objects of both and call move().
Answer:2
// class Transport{
//     move(){
//         return `Everything is removable`
//     }

// }
// class Train extends Transport{
//     move(){
//         return `Every work has reputation`
//     }

// }
// class Airplane extends Train{
//     move(){
//         return `changes is natural`
//     }
// }
// let a =new Airplane()
// console.log(a.move())


Q:5
// Create a parent class Report with a method generate(). Override it in PDFReport and ExcelReport. In both child classes, first call the parent method using super and then print a specific message. Show the output.

// class Report{
//     generate(){
//         return `Welcome back to India.`
//     }
// }
// class PDFReport extends Report{
//     generate(){
//         return `Welcome back to China.`
//     }
// }
// class ExcelReport extends PDFReport{
//     generate(){
//         return `Welcome back to Sounth Koria.`
//     }
// }
// let a = new ExcelReport()
// console.log(a.generate())


//  Types of Inheritance in JavaScript
Q:1
// Debug the code & Guess the output
// class X {
//     showX() { console.log("X"); }
// }
// class Y extends X {
//     showY() { console.log("Y"); }
// }
// class Z extends X {
//     showZ() { console.log("Z"); }
// }
// const obj = new Z();
// obj.showZ();


Q:2
// class Machine {
//     power() { console.log("Power ON"); }
// }
// class Computer extends Machine {
//     boot() { console.log("Booting OS"); }
// }
// class Laptop extends Computer {
//     fold() { console.log("Laptop folded"); }
// }
// const l = new Laptop();
// l.power();
// l.boot();
// l.fold();


Q:3
// Demonstrate multilevel inheritance with the structure:
// Gadget → Phone → SmartPhone
// Each class should have one unique method. Create a SmartPhone object and call methods from all three levels.

Answer:3
class Gadget{
    method1(){
        console.log("Hello everyone")

    }
}
class Phone extends Gadget{
    method2(){
        console.log("Hi everyone")

    }
}
class SmartPhone extends Phone{
    method3(){
        console.log("Kemchho everyone")

    }
}
let p = new SmartPhone()
p.method1()
p.method2()
p.method3()






