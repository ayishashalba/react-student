// export{}
// class User {
//   constructor(public name: string) {}
// }
// class UserService {
//   save(user: User) {
//     console.log(`Saving user: ${user.name}`);
//   }
// }
// const user = new User("Ayisha");
// const service = new UserService();
// service.save(user);




// interface Shape {
//   area(): number;
// }
// class Circle implements Shape {
//   constructor(private r: number) {}
//   area() {
//     return Math.PI * this.r * this.r;
//   }
// }
// class Square implements Shape {
//   constructor(private s: number) {}
//   area() {
//     return this.s * this.s;
//   }
// }
// const circle = new Circle(2);
// const square = new Square(4);
// console.log(`Circle Area: ${circle.area()}`);
// console.log(`Square Area: ${square.area()}`);




// class Bird {}
// class FlyingBird extends Bird {
//   fly() {
//     console.log("Flying...");
//   }
// }
// class Sparrow extends FlyingBird {}
// const sparrow = new Sparrow();
// sparrow.fly();




// interface Workable {
//   work(): void;
// }
// class Robot implements Workable {
//   work() {
//     console.log("Robot is working");
//   }
// }
// const robot = new Robot();
// robot.work();




// interface Database {
//   connect(): void;
// }
// class MySQL implements Database {
//   connect() {
//     console.log("MySQL connected");
//   }
// }
// class App {
//   constructor(private db: Database) {}
//   start() {
//     this.db.connect();
//   }
// }
// const app = new App(new MySQL());
// app.start();