import { Locator, Page} from "@playwright/test";

export class NavigationPage{

    readonly page:Page
    


constructor(page : Page){
      this.page = page
      
    }

async formLayout(){
       await this.selectGroupItem("Forms")
    //await this.page.getByText('Forms').click()
    await this.page.getByText('Form Layouts').click()

}
async datepicker(){
   await this.selectGroupItem("Forms")
//await this.page.getByText('Forms').click()
    await this.page.getByText('Datepicker').click()
} 
    async Overlay(){
    await this.selectGroupItem("Modal & Overlays")
    //await this.page.getByText("Modal & Overlays").click()
    await this.page.getByText("Tooltip").click()
}
async Chart()
    {
         await this.selectGroupItem("Form")
        //await this.page.getByText("Charts",{exact :true}).first().click()
         await this.page.getByText("ECharts").click()
    }

private async selectGroupItem(groupItemTitle: string)
    {
        const groupmenuText =  this.page.getByTitle(groupItemTitle)
        const expandState = await groupmenuText.getAttribute('aria-expanded')
        if(expandState =="false")
        {
           await groupmenuText.click()
        }


    }

}