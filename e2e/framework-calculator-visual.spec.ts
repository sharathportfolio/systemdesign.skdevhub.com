import {test,expect} from '@playwright/test';
test('framework visual scenes, editable throughput and related calculator',async({page})=>{
 await page.goto('/reference/step-1/');
 await page.locator('.vr-timeline button').nth(2).click();
 await expect(page.locator('.vr-metrics')).toContainText('5,787.04');
 await page.getByLabel('Daily active users / clients',{exact:true}).fill('2000000');
 await expect(page.locator('.vr-metrics')).toContainText('200,000,000');
 await page.getByRole('link',{name:'Open related calculator'}).click();
 await expect(page.locator('.cv-reference')).toBeVisible();
});
test('calculator scenes and live visual data',async({page})=>{
 await page.goto('/reference/calc-0/');
 await expect(page.locator('.cv-chart')).toBeVisible();
 await page.getByRole('button',{name:'Next →',exact:true}).click();
 await expect(page.locator('.vr-stagehead')).toContainText('Scene 2 of 4');
 await page.getByLabel('Read operations/day').fill('2000000');
 await expect(page.locator('.cv-metrics')).toContainText('24.31');
 await page.getByLabel('Read operations/day').fill('-1');
 await expect(page.getByRole('alert')).toBeVisible();
 await expect(page.locator('.cv-chart')).toHaveCount(0);
 await page.getByRole('button',{name:'Reset',exact:true}).click();
 await expect(page.locator('.cv-chart')).toBeVisible();
});
