import { type Locator, type Page } from '@playwright/test'

export class LoginPage{
    readonly page: Page; 
    readonly username: Locator; 
    readonly password: Locator; 
    readonly loginButton: Locator; 

    constructor(page: Page) {
        this.page = page;
        this.username = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async open() {
        await this.page.goto('https://www.saucedemo.com/');
    }
    
    async login(user: string, pass: string){
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }
}

/**
 * Respuestas: 
 * 1. Completa la dirección despues de ?? 'https://www.saucedemo.com',
 * 2. Parece que al llegar a goto sobre escribe la url y toma la de saucedemo.
 * 3. Usaria la url que esta despues de los ?? y el nombre de las variables estan contenidos en los tests.
 */