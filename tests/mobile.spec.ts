import {test,expect} from '@playwright/test'


test('inpuut field', async({page}) =>{
await page.goto('/')
await page.getByText('Forms').click()
await page.getByText('Form Layouts').click()
const usingtheGrid = page.locator('nb-card', {hasText:"Using the Grid"})
const Email = usingtheGrid.getByRole("textbox",{name : "Email"})
await Email.fill('abc@com')
await Email.clear()
await Email.pressSequentially("abc@abc")

})
