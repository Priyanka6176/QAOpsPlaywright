const ExcelJs= require('exceljs');
const {test, expect}= require('@playwright/test');

const workbook= new ExcelJs.Workbook();
//We use .then() because readFile() takes time to read the Excel file.
//.then() means: Execute the code only after the Excel file is successfully loaded.
//workbook.xlsx.readFile("\\Users\\priya\\Downloads\\download.xlsx").then(function(){ enter promise code all under this} or else use async/await

async function WriteFile(searchText,replaceName,change,filePath){

await workbook.xlsx.readFile(filePath);
const worksheet= workbook.getWorksheet('Sheet1');
console.log(worksheet.name);
const output= readFile(worksheet, searchText);
const cell=worksheet.getCell(output.row, output.column+change.colChange);
cell.value=replaceName ;
await workbook.xlsx.writeFile(filePath);

}


function readFile(worksheet,searchText){
        let output={row:-1, column:-1};
worksheet.eachRow((row, rowNumber)=>
    {
row.eachCell((cell,colNumber)=>
    {
if(cell.value===searchText){
  output = { row: rowNumber, column: colNumber };

}
})

})
return(output);
}

//update mango price to 350
//WriteFile("Apple", 350, {rowChange:0, colChange:2},"\\Users\\priya\\Downloads\\download.xlsx", );

test("download and upload the excel file", async({page})=>{
     const textSearch = 'Mango';
  const updateValue = '350';
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
const download= page.waitForEvent('download');
await page.getByRole('button',{name: 'Download'}).click();


 const dl = await download;
   const filePath = await dl.path();

    console.log("Downloaded file path:", filePath);

await WriteFile(textSearch, updateValue, {rowChange:0, colChange:2},filePath);
await page.locator("#fileinput").click();
await page.locator("#fileinput").setInputFiles(filePath)
  const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);

})

