import {test as base} from '@playwright/test'
import { PageManager } from './Page object/Page_Manager'
export type testoptions={
    globalQAURL : string
    FormLayout :string
    pagemanager : PageManager

}
export const test=base.extend<testoptions>({
    globalQAURL:['',{option:true}],
     FormLayout: async({page},use )=>{
        await page.goto('/')
await page.getByText('Forms').click()
await page.getByText('Form Layouts').click()
await use('')
     },

     pagemanager : async({page},use)=>
     {
        const pm=new PageManager(page)
        await use(pm)
     }
})