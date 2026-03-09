import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Emulate an iPhone X
  await page.emulate(puppeteer.KnownDevices['iPhone X']);
  
  console.log("Navigating to Burger Lab...");
  await page.goto('https://burgerlab.com.pk/', { waitUntil: 'networkidle2', timeout: 60000 });
  
  await page.screenshot({ path: 'burger_lab_mobile.png', fullPage: true });
  console.log("Screenshot saved as burger_lab_mobile.png");

  await browser.close();
})();
