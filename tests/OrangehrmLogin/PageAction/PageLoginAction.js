// PageAction/PageLoginAction.js
import { LoginPage } from '../PageObject/LoginPageObject.js';

export class LoginAction extends LoginPage {
    constructor(page, expect) {
        super(page, expect);
    }

    async enterusername(username) {
        await this.username.fill(username);
    }

    async enterpassword(password) {
        await this.password.fill(password);
    }

    async clickonloginbutton() {
        await this.login_button.click();
    }

    async login(username, password) {
        await this.enterusername(username);
        await this.enterpassword(password);
        await this.clickonloginbutton();
    }
}