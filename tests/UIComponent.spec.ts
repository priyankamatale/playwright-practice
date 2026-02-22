import{expect, test} from '@playwright/test'
import { emit } from 'process'
import { delay } from 'rxjs/operators'
import { __await } from 'tslib'


test.beforeEach( async({page}) =>{

    await page.goto('/')

})

//test.describe.only('retry test', () =>{
//test.describe.configure({retries :0})
 // test.beforeEach(async({page})=> {
//await page.getByText('Forms').click()
//await page.getByText('Form Layouts').click()
//})
test('inpuut field', async({page}) =>{

    const usingtheGrid = page.locator('nb-card', {hasText:"Using the Grid"})
  const Email = usingtheGrid.getByRole("textbox",{name : "Email"})
await Email.fill('abc@com')
await Email.clear()
await Email.pressSequentially("abc@abc", {delay :500})
//assertion
const inputvalee=await Email.inputValue()
expect(inputvalee).toEqual("abc@abc")

//locator assertion
expect(Email).toHaveValue("abc@abc")
})


test.only('radio button', async({page}) => {
await page.getByText('Forms').click()
await page.getByText('Form Layouts').click()
    const usingtheGrid = page.locator('nb-card', {hasText:"Using the Grid"})
    //await usingtheGrid.getByLabel("Option 1").check( {force : true})//visually hidden so used commaand
    await usingtheGrid.getByRole('radio',{name : 'Option 1'}).check({force : true}) 
    //check status of btton is selected or not
    const status = usingtheGrid.getByRole('radio',{name : 'Option 1'}).isChecked()
    await expect(usingtheGrid).toHaveScreenshot()
    //expect(status).toBeTruthy()
    //expect(usingtheGrid.getByRole('radio',{name : 'Option 2'})).toBeChecked()

    //expect(await usingtheGrid.getByRole('radio',{name : 'Option 1'}).isChecked()).toBeFalsy()//not selec radio btton
        //expect(await usingtheGrid.getByRole('radio',{name : 'Option 2'}).isChecked()).toBeTruthy()

})
//})

test('check box', async({page}) =>{
   //await page.goto('http://localhost:4200/')
  await page.getByText("Modal & Overlays").click()
  await page.getByText("Toastr").click()
await page.getByRole('checkbox', {name : "Hide on click"}).uncheck({force : true})
await page.getByRole ('checkbox', {name : "Prevent arising of duplicate toast"}).check({force:true})

const allbox= page.getByRole('checkbox')
for (const box of await allbox.all()){
await box.uncheck({force : true})
expect(await box.isChecked()).toBeFalsy()
}
})

test('List', async({page}) => {
await page.goto('http://localhost:4200/')
const list=page.locator('ngx-header nb-select')
await list.click()
page.getByRole('list')//when list has ul tag

page.getByRole('listitem') ///when list has li tag

const listitem = page.getByRole('list').locator('nb-option')
expect(listitem).toHaveText(["Light"," Dark"," Cosmic"," Corporate"])
await listitem.filter({hasText:"Cosmic"}).click()


})

test('tooltip', async({page}) =>{
   await page.goto('http://localhost:4200/')
  await page.getByText("Modal & Overlays").click()
  await page.getByText("Tooltip").click()
  const tooltip= page.locator('nb-card', {hasText:"Tooltip Placements"})
await tooltip.getByRole('button', {name : 'Top'}).hover()
})

test('Dialog',async({page}) => {

  await page.goto('http://localhost:4200/')
  await page.getByText('Tables & Data').click()
  await page.getByText('Smart Table').click()
  page.on('dialog', dialog=>
  {
    expect(dialog.message()).toEqual("Are you sure you want to delete?")
    dialog.accept()

  })
 await page.getByRole('table').locator('tr',{hasText:'mdo@gmail.com'}).locator('.nb-trash').click()
 //await expect(page.locator('tr',{hasText:'mdo@gmail.com'}).first()).nottoHaveText('mdo@gmail.com')

})
test('table', async({page}) => {
  await page.goto('http://localhost:4200/')
  await page.getByText('Tables & Data').click()
  await page.getByText('Smart Table').click()
  //any row of table
  //const tableroww= page.getByRole('row',{name : 'twitter@outlook.com'})
  //await tableroww.locator('.nb-edit').click()
  //await tableroww.locator('input-editor').getByPlaceholder('age').clear()
  //await tableroww.locator('input-editor').getByPlaceholder('age').fill('35')
  //await page.locator('.nb-checkmark').click()

  //get row on any specific colmn
  //await page.locator('.ng2-smart-pagination-nav').getByText('2').click()
  //const targetrow= page.getByRole('row', {name:"11"}).filter({has : page.locator('td').nth(1).getByText('11')})
  //await targetrow.locator('.nb-edit').click()
  //await page.locator('input-editor').getByPlaceholder('E-mail').clear()
  //await page.locator('input-editor').getByPlaceholder("E-mail").fill('abc@abc')
//await page.locator('.nb-checkmark').click()

//Test fiter of the table
const searchfield = page.locator('input-filter').getByPlaceholder('age')
//await searchfield.click()

//await searchfield.fill('35')

const age =["20","30","40","200"]

for(const age1 of age){

   await searchfield.clear()

 await searchfield.fill(age1)
 await page.waitForTimeout(500)

 const ageros= page.locator('tbody tr')

 for(let age2 of await ageros.all()){
  const cellvale = await age2.locator('td').last().textContent()
  
  if( age1=="200"){
    expect(await page.getByRole('table').textContent()).toContain('No data found')
  }
  else{
    expect(cellvale).toEqual(age1)
  }
 }
}
})

test('date picker',async({page}) =>{
  await page.goto('http://localhost:4200/')
await page.getByText('Forms').click()
await page.getByText('Datepicker').click()

  const date1= page.getByPlaceholder("Form Picker")
date1.click()
  //const date=  page.locator('[class="day-cell ng-star-inserted"]').getByText("10")
  //await date.click()
  //await expect(date1).toHaveValue('Feb 10, 2026')

  let date4=new Date()
  date4.setDate(date4.getDate()+17)
  const expectD = date4.getDate().toString()
  const month1 = date4.toLocaleString('EN-US',{month :'short'})
   const monthlong = date4.toLocaleString('EN-US',{month :'long'})
  const fullyear= date4.getFullYear()
  const assertdate = `${month1} ${expectD},${fullyear}` 
   await expect(date1).toHaveValue('Feb 10, 2026')
    await expect(date1).toHaveValue(assertdate)

    let YearMonth= await page.locator('nb-calendar-view-mode').textContent()
    const expectedMonthYear = `${monthlong} ${fullyear}` 

while(!YearMonth.includes(expectedMonthYear))     
{
  await page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"] ').click()
  YearMonth= await page.locator('nb-calendar-view-mode').textContent()
}

})

test('slide', async({page}) => {
  //update attribute
await page.goto('http://localhost:4200/')
//const temp =  page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
//await temp.evaluate(node=> {
  //node.setAttribute('cx', '21.761327750168242')
    ///node.setAttribute('cy', '83.60304631811337')

//})
//await temp.click()
//mouse move
const temp=page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
await temp.scrollIntoViewIfNeeded()
const box = await temp.boundingBox()
const x =box.x + box.width/2
const y =box.x + box.height/2
await page.mouse.move(x,y)
await page.mouse.down()
await page.mouse.move(x +100,y)
await page.mouse.move(x +100,y+100)

})