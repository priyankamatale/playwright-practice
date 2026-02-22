import{expect} from '@playwright/test'
import {test} from '../test-option'

test('Iframe',async({page,globalQAURL}) =>
{
    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')
    const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
await frame.locator('li', {hasText :"High Tatras 2"}).dragTo(frame.locator('#trash'))

//precise way
await frame.locator('li',{hasText : 'High Tatras 4'}).hover()
page.mouse.down()
await frame.locator(frame.locator('#trash')).hover()

page.mouse.up()

}
)
