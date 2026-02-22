import{test} from '@playwright/test'

test.beforeEach(async ({page}) =>{
await page.goto('http://localhost:4200/')

})

test.describe('Test suit1',() => {

test.beforeEach(async ({page}) =>{

await page.getByText('Forms').click()
})

test ('first test', async ({page}) =>{

await page.getByText('Form Layout').click()

})

test ('navigate to date picke test', async ({page}) =>{

await page.getByText('Datepicker ').click()

})
})

test.describe.only('Test suit2',() => {

test.beforeEach(async ({page}) =>{

await page.getByText('Charts').first().click();
})

test ('first test1', async ({page}) =>{

await page.getByText('Echarts').click()

})
})

