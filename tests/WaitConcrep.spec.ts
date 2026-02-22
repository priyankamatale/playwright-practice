import{expect, test} from '@playwright/test'
import { timeout } from 'rxjs-compat/operator/timeout'
test.beforeEach(async({page}) =>{

await page.goto(process.env.URL)
await page.getByText("Button Triggering AJAX Request").click()

})

test('auto wait', async({page}) =>{
const Successbutton= page.locator('.bg-success')
await Successbutton.click()

//const text= await Successbutton.allTextContents()

//const text= await Successbutton.textContent()
//expect(text).toContain('Data loaded with AJAX get request.')

await expect(Successbutton).toHaveText('Data loaded with AJAX get request.',{timeout:20000})//default time ot is 5 sec

//await page.waitForResponse('http://uitestingplayground.com/ajaxdata')

})


test('timeout', async({page}) =>{
    test.setTimeout(10000)
    const Successbutton= page.locator('.bg-success')
await Successbutton.click({timeout:16000})//overwithe with action time outt
})
