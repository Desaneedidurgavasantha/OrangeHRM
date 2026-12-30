// PageAction/AdminAction.js
import { AdminPage } from '../PageObject/AdminPageObject.js';

export class AdminAction extends AdminPage {
    async openAddUserForm() {
        await this.page.goto(
            'https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser'
        );
        await this.expect(this.saveButton).toBeVisible();
    }

    async selectDropdown(dropdown, optionName) {
        await dropdown.click();
        await this.page.getByRole('option', { name: optionName }).click();
    }

    async selectEmployee(searchText) {
        await this.employeeName.fill(searchText);
        // ignore the "Searching...." placeholder and wait for a real suggestion
        const suggestion = this.page
            .locator('.oxd-autocomplete-option')
            .filter({ hasNotText: 'Searching' })
            .first();
        await suggestion.waitFor({ state: 'visible' });
        await suggestion.click();
    }

    async createAdminUser({ employee, username, password }) {
        this.createdUsername = username;
        await this.openAddUserForm();
        await this.selectDropdown(this.userRoleDropdown, 'Admin');
        await this.selectEmployee(employee);
        await this.selectDropdown(this.statusDropdown, 'Enabled');
        await this.username.fill(username);
        await this.password.fill(password);
        await this.confirmPassword.fill(password);
        await this.saveButton.click();
    }

// PageAction/AdminAction.js
async verifyUserCreated(username) {
    console.log('Verifying user:', username);
    // 1. Redirected to the users list, so the save succeeded
    await this.page.waitForURL(/viewSystemUsers/, { timeout: 15000 });

    // 2. Search for the new user and confirm it appears in the table
    await this.page.locator("//label[text()='Username']/ancestor::div[contains(@class,'oxd-input-group')]//input").fill(username);
    await this.page.getByRole('button', { name: 'Search' }).click();
    await this.expect(
        this.page.locator('.oxd-table-body').getByText(username, { exact: true })
    ).toBeVisible({ timeout: 10000 });
}
}