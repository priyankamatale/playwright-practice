import { Page } from "@playwright/test";

export class NavigationPageForm{

    readonly page : Page

     constructor(page : Page){

        this.page = page

         
     }

     async usingGridFormLayoutForm(email : string, password : string, optionText : string ){
        const usinggrid = this.page.locator('nb-card',{hasText : 'Using the Grid'})
       const email1 = await usinggrid.getByPlaceholder('Email').fill(email)
       const password1 = await usinggrid.getByPlaceholder('Password').fill(password)
       const radioption= await usinggrid.getByRole("radio", {name :optionText}).check({force :true})
        const submit= await usinggrid.getByRole('button',{name: 'Sign in'}).click()

     }

     async usingInlineFomSbmit(name : string, email : string){
        const inline = this.page.locator('nb-card', {hasText:'Inline form'})
        const email1 = await inline.getByPlaceholder('Jane Doe').fill(name)
        const pass =  await inline.getByPlaceholder('Email').fill(email)
        const checkbox = await inline.getByRole('checkbox',{name:'Remember me'} ).check({force :true})
       await inline.getByRole('button',{name : 'Submit'}).click()

     }

}