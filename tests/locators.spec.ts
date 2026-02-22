import { Input } from '@angular/core'
import{expect, test} from '@playwright/test'
import { filter } from 'rxjs-compat/operator/filter'

test.beforeEach(async({page}) =>{

await page.goto('http://localhost:4200/')
await page.getByText('Forms').click()
await page.getByText('Form Layouts').click()
})

test('locator test', async({page}) =>{

await page.goto('http://localhost:4200/')
await page.getByText('Forms').click()
await page.getByText('Form Layouts').click()

//by tag name
await page.locator('input').first().click()

//by attribute
await page.locator('[placeholder="Recipients"]').click() 

//by parial Text
await page.locator(':text("Inline")')

//by exact Text
await page.locator(':text-is("Remember me")').first().click()

//by class vale
//await page.locator ('.size-medium status-basic').click()
})

test('user facing elmen', async({page}) => {

    
await page.getByLabel('Email').first().click()
await page.getByRole('button', {name : "Sign in"}).first().click()

await page.getByText('Inline form').first().click()

await page.getByTitle('Inline form').first().click()


})

test('Child locator', async({page}) =>{

    await page.locator('nb-card nb-radio :text-is("Option 1")').click()
    await page.locator('nb-card').getByRole('button', {name:"Sign in"}).first().click()
})

test('locating parent element', async({page})=>{

await page.locator('nb-card' , {hasText : "Using the Grid"} ).getByRole('textbox', {name : "Email"}).click()
await page.locator('nb-card'). filter({has:page.locator('nb-checkbox')}).getByRole('button',{name : "Sign in"}).click()
})

test('reusing locators', async({page})=>{
const basicform = page.locator('nb-card'). filter({hasText :"Basic form"})
const Email =  basicform.getByRole('textbox',{name : "Email"})
const password =  basicform.getByRole('textbox',{name : "Password"})
const checkbox = page.locator('nb-checkbox')

await  Email.fill("abc.com")
await  password.fill("abcd")
await basicform.locator('nb-checkbox').click()
await basicform.getByRole("button", {name : "Submit"}).click()


})

test('Extracing values', async({page})=>{

    const basicform = page.locator('nb-card'). filter({hasText :"Basic form"})
    const buttontext = await basicform.locator('button').textContent() //single text value
    expect(buttontext).toEqual("Submit")

    //all text values
    const allradiobutttonvalues= await page.locator("nb-radio").allTextContents()
    expect(allradiobutttonvalues).toContain('Option 1')

    //input values
    const email =  basicform.getByRole('textbox',{name : 'Email'})
    await email.fill("abc.com")
     const emailvale = await email.inputValue()

    expect(emailvale).toEqual("abc.com")
})
