
import{test as baseTest} from '@playwright/test';
interface TestDataForPlaceAnOrder {
 username: string;
 password: string;
 productName: string;
}
export const customTestData= baseTest.extend<{testDataForPlaceAnOrder:TestDataForPlaceAnOrder}>(
    
    {
testDataForPlaceAnOrder: {
    username: "priyankaindulkar032@gmail.com",
    password: "Priyanka@6176",
    productName: "ZARA COAT 3"
}})