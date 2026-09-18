//შექმენით CarPark ობიექტი, ტევადობა -> 10 მანქანა, ცარიელი მასივი parkedCars, ასევე ექნება ორი ფუნქცია: Park და UnPark
 
//Park: დაამატოთ მანქანა ავტოსადგომში (parkedCars მასივში), თუ ავტოსადგომი სავსეა, უნდა დააბრუნოს false, თუ მანქანა უკვე დგას ავტოსადგურში, მაშინ დააბრუნოს "ისედაც დგას"
//UnPark: ამოშლის კონკრეტულ მანქანას ავტოსადგომიდან (parkedCars მასივიდან). თუ მანქანა ვერ მოიძებნა, ანუ არ დგას ავტოსადგურში დააბრუნოს false

function CarPark() {
    this.capacity = 10;
    this.parkedCars = [];

    this.Park = function(car) {
        if (this.parkedCars.length >= this.capacity) {
            return false;
        }
        if (this.parkedCars.includes(car)) {
            return "ისედაც დგას";
        }
        this.parkedCars.push(car);
        return true;
    };

    this.UnPark = function(car) {
        const index = this.parkedCars.indexOf(car);
        if (index === -1) {
            return false;
        }
        this.parkedCars.splice(index, 1);
        return true;
    };
}