// PageObject/AdminPageObject.js
import { BaseClass } from '../BaseLibrary/BaseClass.js';

export class AdminPage extends BaseClass {
    constructor(page) {
        super(page);
        this.adminMenu = page.getByRole('link', { name: 'Admin' });
        this.addButton = page.getByRole('button', { name: 'Add' });

        // Add User form
        this.userRoleDropdown = page.locator("//label[text()='User Role']/ancestor::div[contains(@class,'oxd-input-group')]//div[@class='oxd-select-text-input']");
        this.statusDropdown = page.locator("//label[text()='Status']/ancestor::div[contains(@class,'oxd-input-group')]//div[@class='oxd-select-text-input']");
        this.employeeName = page.getByPlaceholder('Type for hints...');
        this.username = page.locator("//label[text()='Username']/ancestor::div[contains(@class,'oxd-input-group')]//input");
        this.password = page.locator("//label[text()='Password']/ancestor::div[contains(@class,'oxd-input-group')]//input");
        this.confirmPassword = page.locator("//label[text()='Confirm Password']/ancestor::div[contains(@class,'oxd-input-group')]//input");
        this.saveButton = page.getByRole('button', { name: 'Save' });

        this.successToast = page.locator('.oxd-toast--success');
    }
}