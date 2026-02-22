import { test} from "../test-option";
import { PageManager } from "../Page object/Page_Manager";
import { NavigationPage } from "../Page object/Navigaion";
import{ NavigationPageForm } from "../Page object/FormLayoutPage";
import { Overlay } from "@angular/cdk/overlay";
import { DatPickerTest } from "../Page object/Datepicker";
import { constants } from "crypto";
import{faker} from '@faker-js/faker'

//test.beforeEach (async({page}) => {

    //await page.goto('/')

//})

test('Using grid submit parameterized', async({page,FormLayout}) =>{
    
    const navigation= new NavigationPage(page)
    const submit= new NavigationPageForm(page)
    const fakerdata = faker.person.fullName()
    const radomemail=`${fakerdata.replace(' ','')}${faker.number.int(100)}@test.com`
    //await navigation.formLayout()
    await submit.usingGridFormLayoutForm(fakerdata,'1245','Option 1')
    await submit.usingInlineFomSbmit(fakerdata,radomemail)
    

    


})

