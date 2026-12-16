import {test} from '@playwright/test';
import { General } from '../lib/General';

test.describe('Regression Test Suite', () => {
test('TC001 - Login and Logout', async ({ page }) => {
    let  obj = new General(page);

    await obj.openApplication();
    await obj.login();
    await obj.logout();
});
test('TC002 - Add Employee', async ({ page }) => {
    let obj = new General(page);
    await obj.openApplication();
    await obj.waitStmt();
    await obj.login();
    await obj.waitStmt();
    await obj.addNewEmployee();
    await obj.waitStmt();
    await obj.logout();
    await obj.waitStmt();
});
});