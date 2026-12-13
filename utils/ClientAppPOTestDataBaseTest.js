const base = require('@playwright/test');

exports.customTestData= base.test.extend(
    {
testDataForPlaceAnOrder: {
    username: "priyankaindulkar032@gmail.com",
    password: "Priyanka@6176",
    productName: "ZARA COAT 3"
}})