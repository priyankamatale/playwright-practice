import { Page,expect} from "@playwright/test";

import{NavigationPage} from '../Page object/Navigaion'
import{NavigationPageForm} from '../Page object/FormLayoutPage'
import { DatPickerTest } from "../Page object/Datepicker";

 export class PageManager{

    private readonly page : Page
    private readonly groupform : NavigationPageForm
    private readonly navigationpage1 : NavigationPage
    private readonly datetest : DatPickerTest


constructor(page:Page){

    this.page=page
    this.groupform= new NavigationPageForm(this.page)
    this.navigationpage1=new NavigationPage(this.page)
    this.datetest=new DatPickerTest(this.page)

}
NavigateToFormLaout(){
    return this.groupform
}

OnUSingGrid()
{
    return this.navigationpage1
}

NbDatepickerDirective(){
    return this.datetest
}
 }