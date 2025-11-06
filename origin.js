// Scenario

// You’ve been hired to help a logistics company build a system to manage its fleet of
// vehicles. The system should be able to:

// 1. Create individual vehicles with properties like type, make, model, year, and
// mileage.
// 2. Add a method to update the mileage of a vehicle when it is used.
// 3. Add a method to display the details of the vehicle in a user-friendly format.
// 4. Instantiate multiple vehicles from the class and test your methods.

// Tasks
// 1. Define the Vehicle Class:
// ○ The constructor should include properties: type, make, model, year,
// and mileage.
// ○ Use default values for mileage (e.g., 0).

// 2. Add Methods:
// ○ drive(distance): Increases the vehicle’s mileage by the given
// distance (in kilometers or miles).
// ○ getDetails(): Returns a formatted string describing the vehicle’s
// details.

// 3. Create and Use Vehicle Objects:
// ○ Instantiate at least three vehicle objects with different properties (e.g.,
// a car, a truck, and a motorcycle).
// ○ Use the drive method to simulate trips and update mileage.
// ○ Use the getDetails method to print each vehicle’s updated
// information.


/*

Pseudo-code

constructors: type, make, model, year = current year, milege = 0;

methods:
1. update the mileage when it's used. Will need to take in a number of miles for which
the vehicle has been used and add that to the total mileage.
2. print details - print most of the constructors using object literals

test using different objects

*/

class Vehicle {
    constructor (type, make, model, year = 2025, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }

    addMileage (miles) {
        this.mileage += miles;
        return this.mileage;
    }

    printDeets () {
        console.log(`
            Type: ${this.type}
            Make: ${this.make}
            Model: ${this.model}
            Year: ${this.year}
            Mileage: ${this.mileage}`)
    }

}

const motorcycle = new Vehicle("motorcycle", "Honda", "Gold");
const car = new Vehicle("car", "Honda", "Civic");
const truck = new Vehicle("truck", "Ford", "F150", 2015);

//testing with the car
car.printDeets();
car.addMileage(50);
car.printDeets();
car.printDeets();
car.addMileage(100);
car.printDeets();

//testing with the truck
truck.addMileage(45);
truck.printDeets();

//testing with motorcycle
motorcycle.addMileage(60);
motorcycle.printDeets();