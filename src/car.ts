// Definition de l'interface qui est un type propre au TS
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

// definition de classe
class Car implements Vehicle {
    constructor(
        public make: string,
        public model: string,
        public year: number,
    
    ) {}
    start(): void {
console.log("Car engine started");
    }
}
// instance
const myCar = new Car("Renault", "Clio", 2026)
const maVoiture = new Car ("VW", "Golf", 2026)

// appel de la méthode
myCar.start()
