const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { expect } = require('chai');

const options = new chrome.Options();
options.addArguments('--headless'); // executa sem abrir janela
options.addArguments('--no-sandbox');
options.addArguments('--disable-dev-shm-usage');
options.addArguments('--window-size=1920,1080');


async function main() {
let driver = await new Builder()
.forBrowser('chrome')
.setChromeOptions(options)
.build();
try {
console.log('Abrindo site...');
await driver.get('https://www.fatecsp.br/');

const titulo = await driver.getTitle();
console.log('Titulo:', titulo);
expect(titulo).to.include('Fatec');


const menu = await driver.findElement(By.css('nav'));
const visivel = await menu.isDisplayed();
console.log('Menu visível:', visivel);
expect(visivel).to.be.true;

const campoBusca = await driver.findElement(By.css('input[type="search"], input[name*="busca"]'));


await campoBusca.sendKeys('cursos\n');

await driver.wait(until.urlContains('cursos'), 5000);
console.log('Redirecionamento OK');
} finally {

await driver.quit();

}
}

main().catch((erro) => {
    console.error('Erro durante o teste: ', erro);

});

