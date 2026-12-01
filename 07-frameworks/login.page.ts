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
        await this.page.goto('/');
    }
    
    async login(user: string, pass: string){
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }
}

/**
 * Respuestas: 
 * 1. El navegador abre https://www.saucedemo.com/ porque goto('/') se junta con baseURL.
 * 2. Parece que al llegar a goto sobre escribe la url y toma la de saucedemo.
 * 3. Sin .env la config usa https://www.saucedemo.com, el valor después de ??. 
 * El nombre de la variable está en .env.example
 */