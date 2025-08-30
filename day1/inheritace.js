class Animal {
  constructor(name) {
    this.name = name;
  }
  run(){
    console.log(this.name+" is running ");
  }
  eat(){
    console.log(this.name+" is eating ");
  }

  speak() {
    console.log(this.name+" makes a sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log(this.name+" barks");
  }
}
let dog1 = new Dog("Tommy");
dog1.speak()
let monkey = new Animal("Monkey");
monkey.speak()
dog1.run()
dog1.eat()
