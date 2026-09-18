//შექმენით CreateCar ობიექტი, რომელიც არგუმენტად მოითხოვს manufacturer, model, year, plateNum, აქაც ანალოგიურად დააბრუნებს შედეგს (plateNum-ზე გამოიყენეთ LicensePlate() ფუნქცია და გადააწოდეთ ეს plateNum)

function CreateCar(manufacturer, model, year, plateNum) {
    this.manufacturer = manufacturer;
    this.model = model;
    this.year = year;
    this.plateNum = new LicensePlate(plateNum);
}

function getCarInfo(car) {
    return {
        manufacturer: car.manufacturer,
        model: car.model,
        year: car.year,
        plateNum: car.plateNum.getPlateNum()
    };
}
