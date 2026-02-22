import { Page,expect } from "@playwright/test";

export class DatPickerTest {
    readonly page : Page

    constructor(page :Page)
    {
       this.page = page
    }


async SingleDateSelection(nmberOfDayfromoday : number)
{
    const date1= this.page.getByPlaceholder("Form Picker")
    await date1.click()
    const dateToAssert = await this.SingledateSeelcionReuse(nmberOfDayfromoday)
    expect(date1).toHaveValue(dateToAssert)

}
private async SingledateSeelcionReuse(nmberofdays :number)
{
   let date4=new Date()
      date4.setDate(date4.getDate() + nmberofdays)
      const expectD = date4.getDate().toString()
      const month1 = date4.toLocaleString('EN-US',{month :'short'})
       const monthlong = date4.toLocaleString('EN-US',{month :'long'})
      const fullyear= date4.getFullYear()
      const assertdate = `${month1} ${expectD}, ${fullyear}` 
      //await expect(date1).toHaveValue('Feb 10, 2026')
        //await expect(date1).toHaveValue(assertdate)
    
        let YearMonth= await this.page.locator('nb-calendar-view-mode').textContent()
        const expectedMonthYear = `${monthlong} ${fullyear}` 
    
    while(!YearMonth.includes(expectedMonthYear))     
    {
      await this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"] ').click()
      YearMonth= await this.page.locator('nb-calendar-view-mode').textContent()
    }
    await this.page.locator('.day-cell.ng-star-inserted').getByText(expectD,{exact:true}).click()
    return assertdate
     
}

async datepickerwithRaange(startday :number, endDay : number)
    {

        const date1= this.page.getByPlaceholder("Range Picker")
    await date1.click()
    const startday1= await this.SingledateSeelcionReuse(startday)
    const endday1 =await this.SingledateSeelcionReuse(endDay)
    const dateToassert2 = `${startday1} - ${endday1}`
    await expect(date1).toHaveValue(dateToassert2)

    }

}