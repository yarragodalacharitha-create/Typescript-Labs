//Lab5
// function greetUser(name: string, title: string = "Mr./Ms."): string {
//   if (title) {
//     return `Hello, ${title} ${name}!`;
//   } else {
//     return `Hello, ${name}!`;
//   }
// }
// console.log(greetUser("Charitha", "Dr."));
// console.log(greetUser("Charitha"));
//Task2
// Function type annotation
// type Operation = (a: number, b: number) => number;
// // Arrow functions using the Operation type
// const add: Operation = (a, b) => a + b;
// const multiply: Operation = (a, b) => a * b;
// // Function calls
// console.log(add(5, 3));
// console.log(multiply(5, 3));

//Lab 6 Task 1
// function calculateSquare(num: number): number {
//   return num * num;
// }
// console.log(calculateSquare(4));
// // Task 2
// function isEven(num: number): boolean {
//   return num % 2 === 0;
// }
// // Function calls
// console.log(isEven(8));
// console.log(isEven(5));


// Lab 7 Task1
// function greetUser(name: string, title?: string): string {
//   if (title) {
//     return "Hello"+" "+title +name;
//   } else {
//     return `Hello, ${name}!`;
//   }
// }
// console.log(greetUser("Charitha", "Dr."));
// console.log(greetUser("Charitha"));
// Task2
// const addNumbers = (a: number, b: number): number => {
//   return a + b;
// };
// const result = addNumbers(10, 20);
// console.log("Sum is:", result);

// lab 8 task1
// type Point = {
//   x: number;
//   y: number;
// };
// function printPoint(point: Point): void {
//   console.log(point.x, point.y);
// }
// const p1: Point = {
//   x: 10,
//   y: 20
// };
// printPoint(p1);
// task2
// type Point = {
//   x: number;
//   y: number;
// };
// function printPoint(point: Point): void {
//   console.log(point);
// }
// const p: Point = { x: 5, y: 10 };
// printPoint(p);

// Lab 9 task1
// function move(direction: "up" | "down" | "left" | "right"): void {
//   console.log(`Moving ${direction}`);
// }
// move("up");
// move("left");
// task2
// function formatValue(value: string | number): void {
//   if (typeof value === "string") {
//     console.log(value.toUpperCase());
//   } else {
//     console.log(Math.round(value));
//   }
// }
// formatValue("hello");
// formatValue(12.7);

// lab10 task1
// interface User{
//   readonly id:number;
//   name:string;
//   age?:number;
// }
// const user1:User={id:101,name:"Alice",age:25};
// console.log(user1.name);
// console.log(user1.age);
// console.log(user1.id);
// user1.name="Bob";
// user1.id=102;
// task2
// interface Calculator {
//   add(a: number, b: number): number;
//   multiply(a: number, b: number): number;
// }
// const calc: Calculator = {
//   add(a, b) {
//     return a + b;
//   },
//   multiply(a, b) {
//     return a * b;
//   }
// };
// console.log(calc.add(5, 3));      // 8
// console.log(calc.multiply(5, 3)); // 15


// Lab11 task1
// interface Student {
//   name: string;
//   marks: number;
// }
// const studentList: Student[] = [
//   { name: "Alice", marks: 85 },
//   { name: "Bob", marks: 92 },
//   { name: "Charlie", marks: 78 }
// ];
// for (const student of studentList) {
//   console.log(student.name, student.marks);
// }
// task2
// type PointType = {
//   x: number;
//   y: number;
// };
// interface PointInterface {
//   x: number;
//   y: number;
// }
// function printPoint(point: PointType | PointInterface): void {
//   console.log(`X: ${point.x}, Y: ${point.y}`);
// }
// const p1: PointType = { x: 10, y: 20 };
// const p2: PointInterface = { x: 30, y: 40 };
// printPoint(p1); // X: 10, Y: 20
// printPoint(p2); // X: 30, Y: 40


// lab 12 task1
// enum Direction {
//   Up,
//   Down,
//   Left,
//   Right
// }
// enum Status {
//   PENDING = "PENDING",
//   SUCCESS = "SUCCESS",
//   FAILED = "FAILED"
// }
// function printStatusOrDirection(value: Direction | Status): void {
//   console.log("Value is:", value);
// }
// const myDirection: Direction = Direction.Left;
// const myStatus: Status = Status.SUCCESS;
// printStatusOrDirection(myDirection);
// printStatusOrDirection(myStatus);
// console.log("Direction value:", myDirection);
//  console.log("Status value:", myStatus);
// task2
// const inputElement = document.getElementById("username") as HTMLInputElement;
// function printInputValue(input: unknown): void {
//   const el = input as HTMLInputElement;
//   console.log("Input value:", el.value);
// }
// printInputValue(inputElement);

// // Lab 13 task1
// class Student {
//   name: string;
//   age: number;
//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }
// }
// const student1 = new Student("Alice", 20);
// console.log("Name:", student1.name);
// console.log("Age:", student1.age);
// task2
// class Student {
//   public name: string;
//   private rollNo: number;
//   constructor(name: string, rollNo: number) {
//     this.name = name;
//     this.rollNo = rollNo;
//   }
//   showRollNo(): void {
//     console.log("Roll No:", this.rollNo);
//   }
// }
// const student1 = new Student("Alice", 101);
// console.log("Name:", student1.name); // Allowed
// student1.showRollNo();               // Allowed
// console.log(student1.rollNo);     //  Error: Property 'rollNo' is private and only accessible within class 'Student'.


// lab14 task1
// class Student {
//   readonly id: number;
//   public name: string;
//   private rollNo: number;
//   constructor(id: number, name: string, rollNo: number) {
//     this.id = id;
//     this.name = name;
//     this.rollNo = rollNo;
//   }
//   showRollNo(): void {
//     console.log("Roll No:", this.rollNo);
//   }
// }
// const student1 = new Student(1, "Alice", 101);
// console.log("ID:", student1.id);
// console.log("Name:", student1.name);
// student1.showRollNo();
// student1.id = 2; //  Error: Cannot assign to 'id' because it is a read-only property
// task2
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  makeSound(): void {
    console.log("Some generic animal sound");
  }
}
class Dog extends Animal {
  breed: string;
  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed;
  }
  makeSound(): void {
    console.log("Woof! Woof!");
  }
}
const animal1 = new Animal("GenericAnimal");
const dog1 = new Dog("Buddy", "Labrador");
animal1.makeSound(); // Some generic animal sound
dog1.makeSound();    // Woof! Woof!
console.log(dog1.name, dog1.breed); // Buddy Labrador
