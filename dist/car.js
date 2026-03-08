// definition de classe
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// instance
const myCar = new Car("Renault", "Clio", 2026);
const maVoiture = new Car("VW", "Golf", 2026);
// appel de la méthode
myCar.start();
export {};
//# sourceMappingURL=car.js.map