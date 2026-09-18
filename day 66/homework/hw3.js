//შექმენით ფუნქცია light, გადააწოდეთ isOn = false. დაამატეთ ფუნქცია turnOn, რომელიც isOnს მიანიჭებს true-ს. შემდეგ მეორე 
// ფუნქცია turnOff, რომელიც  isOn-ს მიანიჭებს false-ს


const light = {
    isOn: false,

    turnOn() {
        this.isOn = true;
    },

    turnOff() {
        this.isOn = false;
    }
};

console.log(light.isOn); 
light.turnOn();
console.log(light.isOn);
light.turnOff();
console.log(light.isOn); 