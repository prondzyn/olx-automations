const puppeteer = require('puppeteer');

const credentials = require('./credentials.json');

const username = credentials.username;
const password = credentials.password;

const posting = require('./posting.json');

const title = posting.title;
const description = posting.description;
const price = posting.price;
const condition = posting.condition;
const images = posting.images;

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getRandomDelay() {
  var min = 500;
  var max = 900;
  //return Math.floor(Math.random() * (max - min + 1)) + min;
  return 200;
}

(async () => {
  const browser = await puppeteer.launch({headless: false});
  const page = await browser.newPage();

  await page.goto('https://olx.pl/adding/');

  await page.setViewport({width: 1080, height: 1024});

  const acceptCookiesButton = '#onetrust-accept-btn-handler';
  await page.waitForSelector(acceptCookiesButton);
  await page.click(acceptCookiesButton);

  await delay(2000);

  const usernameInput = 'input#username';
  await page.waitForSelector(usernameInput);
  await page.type(usernameInput, username, { delay: getRandomDelay() }); 

  await delay(getRandomDelay());

  const passwordInput = 'input#password';
  await page.waitForSelector(passwordInput);
  await page.type(passwordInput, password, { delay: getRandomDelay() });

  await delay(getRandomDelay());

  const loginButton = 'button#Login';
  await page.waitForSelector(loginButton);
  await page.click(loginButton);

  await delay(getRandomDelay());

  const postingTitleInput = 'textarea#title';
  await page.waitForSelector(postingTitleInput);
  await page.type(postingTitleInput, title, { delay: getRandomDelay() }); 

  await delay(2000);
  
  // Czasami pojawia sie przycisk "Dalej"
  var buttons = await page.$$('button[type="button"]');

  for (const btn of buttons) {
    const spanText = await page.evaluate(el => {
      const span = el.querySelector('span');
      return span ? span.textContent.trim() : null;
    }, btn);

    if (spanText === 'Dalej') {
      await btn.click();
      break;
    }
  }

  await delay(getRandomDelay());

  for (let i = 0; i < images.length; i++) {
    const inputFile = await page.$(`input[id="${i}"]`);
    if (inputFile) {
      await inputFile.uploadFile(images[i]);
      await delay(getRandomDelay());
    }
  }

  await delay(getRandomDelay());

  // const postingDescriptionInput = 'textarea#description';
  // await page.waitForSelector(postingDescriptionInput);
  // await page.type(postingDescriptionInput, description, { delay: getRandomDelay() }); 

  // await delay(getRandomDelay());

  // const postingPriceInput = 'input[data-testid="price-input"]';
  // await page.waitForSelector(postingPriceInput);
  // await page.type(postingPriceInput, price, { delay: getRandomDelay() }); 

  // await delay(getRandomDelay());

  // buttons = await page.$$('button[type="button"]');

  // for (const btn of buttons) {
  //   const spanText = await page.evaluate(el => {
  //     const span = el.querySelector('div');
  //     return span ? span.textContent.trim() : null;
  //   }, btn);

  //   if (spanText === condition) {
  //     await btn.click();
  //     break;
  //   }
  // }

  // await delay(getRandomDelay());

  // const autoExtensionCheckboxLabel = '#auto-extension';
  // const isChecked = await page.$eval(autoExtensionCheckboxLabel, el => el.checked);
  // if (!isChecked) {
  //   await page.click(autoExtensionCheckboxLabel);
  // }

  // await delay(getRandomDelay());

  // const parcelSizeHeader = await page.$('header[role="button"] div[data-testid="band-M-toggle"]');
  // if (parcelSizeHeader) {
  //   const parentHeader = await parcelSizeHeader.getProperty('parentElement');
  //   await (await parentHeader).click();
  // }

  // await delay(getRandomDelay());

  // await page.click('input[aria-label="INPOST package size M"]');

  // await delay(getRandomDelay());

  // const buttonText = await page.$eval('button[data-testid="submit-btn"] span.n-button-text-wrapper', el => el.textContent.trim());
  // if (buttonText === 'Dodaj ogłoszenie') {
  //   await page.click('button[data-testid="submit-btn"]');
  // }

  // await page.waitForNavigation({ waitUntil: 'load' })

  // await page.goto('https://www.olx.pl/mojolx/waiting');

  // await page.waitForSelector('a[data-testid="inventory-item-link"]')

  // const links = await page.$$('a[data-testid="inventory-item-link"]');

  // let hrefValue = null;

  // for (const link of links) {
  //   const inventoryTitle = await link.$eval('h4[data-cy="inventory-title"]', el => el.textContent.trim());
  //   if (inventoryTitle === title) {
  //     hrefValue = await page.evaluate(el => el.getAttribute('href'), link);
  //     break;
  //   }
  // }

  // const path = hrefValue.split('?')[0];
  // const newPostUrl = "https://olx.pl" + path;
  
  // console.log(newPostUrl);

  //await browser.close();
})();