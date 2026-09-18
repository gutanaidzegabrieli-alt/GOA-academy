//შექმენით LicensePlate ობიექტი, რომელიც შეინახავს მანქანის ნომერს, ერთი არგუმენტი -> plateNum

function LicensePlate(plateNum) {
    this.plateNum = plateNum;
    this.getPlateNum = function() {
        return this.plateNum;
    };
}