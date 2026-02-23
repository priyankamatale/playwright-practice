import { Expect,test} from "@playwright/test";
import { PageManager } from "../Page object/Page_Manager";
import { NavigationPage } from "../Page object/Navigaion";
import{ NavigationPageForm } from "../Page object/FormLayoutPage";
import { Overlay } from "@angular/cdk/overlay";
import { DatPickerTest } from "../Page object/Datepicker";
import { constants } from "crypto";
import{faker} from '@faker-js/faker'

test.beforeEach (async({page}) => {

    await page.goto('http://localhost:4200/')

})
test('navigation', async({page}) =>{

const pm = new PageManager(page)

    //const navigation= new NavigationPage(page)
    await pm.OnUSingGrid().formLayout()
    await pm.OnUSingGrid().Overlay()
    //await navigation.Chart()

}
)

test('Using grid submit parameterized', async({page}) =>{
    
    const navigation= new NavigationPage(page)
    const submit= new NavigationPageForm(page)
    const fakerdata = faker.person.fullName()
    const radomemail=`${fakerdata.replace(' ','')}${faker.number.int(100)}@test.com`
    //const datepicker1= new DatPickerTest(page)
    await navigation.formLayout()
    await submit.usingGridFormLayoutForm(fakerdata,'1245','Option 1')
    await page.screenshot({path : 'screenshot/grid.png'})
    await submit.usingInlineFomSbmit(fakerdata,radomemail)
   // await page.locator('nb-card',{hasText : 'Using the Grid'}).screenshot({path :'screenshot/inline.png'})
      //await navigation.datepicker()
      //await datepicker1.SingleDateSelection(5)
      //await datepicker1.datepickerwithRaange(5,6)


    


})
test('navigation test using git 7', async({page}) =>{

const pm = new PageManager(page)

    //const navigation= new NavigationPage(page)
    await pm.OnUSingGrid().formLayout()
    await pm.OnUSingGrid().Overlay()
    //await navigation.Chart()

}
)
test.only('Using grid submit parameterized use git test 7', async({page}) =>{
    
    const navigation= new NavigationPage(page)
    const submit= new NavigationPageForm(page)
    const fakerdata = faker.person.fullName()
    const radomemail=`${fakerdata.replace(' ','')}${faker.number.int(100)}@test.com`
    //const datepicker1= new DatPickerTest(page)
    await navigation.formLayout()
    await submit.usingGridFormLayoutForm(fakerdata,'1245','Option 1')
    await page.screenshot({path : 'screenshot/grid.png'})
    await submit.usingInlineFomSbmit(fakerdata,radomemail)
   // await page.locator('nb-card',{hasText : 'Using the Grid'}).screenshot({path :'screenshot/inline.png'})
      //await navigation.datepicker()
      //await datepicker1.SingleDateSelection(5)
      //await datepicker1.datepickerwithRaange(5,6)

})