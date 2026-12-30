// TestScript/AdminPageScript.spec.js
import { test, expect } from '@playwright/test';
import { LoginAction } from '../PageAction/PageLoginAction.js';
import { AdminAction } from '../PageAction/AdminAction.js';

test.describe('Admin Tests', () => {
    test('Create new Admin user', async ({ page }) => {
        const loginAction = new LoginAction(page);
        const adminAction = new AdminAction(page);

        await loginAction.launchBrowserAndGoToUrl(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );
        await loginAction.login('Admin', 'admin123');
        await expect(page).toHaveURL(/dashboard/);
        const uniqueName = `admin_${Date.now()}`;

        await adminAction.createAdminUser({
            employee: 'a',
            username: uniqueName,
            password: 'Admin@12345',
        });

        await adminAction.verifyUserCreated(uniqueName);   // <-- must pass uniqueName
    });
});