import { test, expect, type Page } from '@playwright/test';
import { applyAction, parseAction } from '../../src/lib/record-actions';
import { emptyRecords, type CentreRecords } from '../../src/lib/records';

async function login(page: Page, role = 'admin') {
  await page.goto('/login');
  await page.getByLabel('Email', { exact: true }).fill(`${role}@example.test`);
  await page.getByLabel('Password', { exact: true }).fill(`browser-${role}-password-123`);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page).toHaveURL('/home');
}

test('coaching homepage stays dark and mobile navigation works without overflow', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Your ambition/ })).toBeVisible();
  await page.getByRole('img', { name: /Students working through/ }).evaluate(image => (image as HTMLImageElement).decode());
  await page.screenshot({ path: '.verification/home-desktop.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  await page.screenshot({ path: '.verification/home-mobile.png', fullPage: true });
  await page.evaluate(() => localStorage.setItem('ff-theme', 'light'));
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.getByRole('link', { name: 'Contact', exact: true }).last().click();
  await expect(page).toHaveURL('/contact');
  await expect(page.getByRole('link', { name: 'Get In Touch' })).toHaveAttribute('href', /^mailto:/);
  expect(errors).toEqual([]);
});

test('programme links preselect admissions and failed enquiries preserve the form', async ({ page }) => {
  await page.goto('/courses');
  await page.locator('#jee').getByRole('link', { name: 'Explore programme' }).click();
  await expect(page).toHaveURL('/admissions?programme=jee');
  await expect(page.getByLabel('Programme of interest')).toHaveValue('jee');
  await page.getByLabel('Student name').fill('Test Student');
  await page.getByLabel('Email address').fill('student@example.test');
  await page.getByLabel('Current class').selectOption('Class 11');
  await page.getByRole('button', { name: 'Send admission enquiry' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'not configured' })).toBeVisible();
  await expect(page.getByLabel('Student name')).toHaveValue('Test Student');
  await expect(page.getByRole('link', { name: 'Send your enquiry by email' })).toHaveAttribute('href', /mailto:.*Admission%20enquiry/);
  await page.getByText('Does this form confirm my admission?', { exact: true }).click();
  await expect(page.getByText('The form sends an admission enquiry.')).toBeVisible();
  await page.evaluate(() => { (document.activeElement as HTMLElement)?.blur(); window.scrollTo(0, 0); });
  await page.screenshot({ path: '.verification/admissions.png', fullPage: true });
});

test('protected routes and APIs reject unauthenticated access and forged browser storage', async ({ page, request }) => {
  await page.goto('/login');
  await page.evaluate(() => localStorage.setItem('isAuthenticated', 'true'));
  await page.goto('/admin-dashboard');
  await expect(page).toHaveURL('/login');
  expect((await request.get('/api/records')).status()).toBe(401);
  await page.goto('/auth');
  await expect(page).toHaveURL('/login');
});

test('login rejects wrong passwords, remembers the session and logs out', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email', { exact: true }).fill('admin@example.test');
  await page.getByLabel('Password', { exact: true }).fill('wrong-password');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Invalid email or password' })).toBeVisible();
  await login(page);
  await page.reload();
  await expect(page.getByRole('link', { name: 'Admin Dashboard' })).toBeVisible();
  await page.getByRole('button', { name: 'Logout', exact: true }).first().click();
  await expect(page).toHaveURL('/login');
  expect((await page.request.get('/api/auth/session')).ok()).toBeTruthy();
  expect((await (await page.request.get('/api/auth/session')).json()).user).toBeNull();
});

test('teacher sessions cannot access administrator pages or change records', async ({ page }) => {
  await login(page, 'teacher');
  await expect(page.getByRole('link', { name: 'Admin Dashboard' })).toHaveCount(0);
  await page.goto('/admin-dashboard');
  await expect(page).toHaveURL('/home');
  expect((await page.request.patch('/api/records', { data: { type: 'delete-student', id: 'any' } })).status()).toBe(403);
});

test('shared records render in directories and dated attendance uses saved values', async ({ page }) => {
  const fixture = { revision: 1, students: [{ id: 'student-1', name: 'Ada Student', class: 'Class 10', phone: '1234567890', campus: 'Main Campus', feePaid: true, attendance: { '2026-02-02': true, '2026-02-03': false } }], teachers: [] };
  await page.route('**/api/records', route => route.fulfill({ json: fixture }));
  await login(page);
  await page.goto('/students');
  await expect(page.getByRole('cell', { name: 'Class 10', exact: true })).toBeVisible();
  await page.getByLabel('Search students').fill('no-match');
  await expect(page.getByText('No matches.')).toBeVisible();
  await page.goto('/academic-records');
  await page.getByLabel('Month', { exact: true }).fill('2026-02');
  await expect(page.getByText('1 present, 1 absent · 50% attendance')).toBeVisible();
  await expect(page.getByLabel('2026-02-2: Present', { exact: true })).toBeVisible();
  await expect(page.getByLabel('2026-02-4: Not recorded', { exact: true })).toBeVisible();
});

test('feedback errors preserve the form and never show a false thank-you', async ({ page }) => {
  await page.goto('/feedback');
  await page.getByLabel('Name *', { exact: true }).fill('Test Parent');
  await page.getByLabel('Email *', { exact: true }).fill('parent@example.test');
  await page.getByLabel('Subject *', { exact: true }).fill('Course feedback');
  await page.getByLabel('Message *', { exact: true }).fill('Please share the timetable.');
  await page.getByRole('button', { name: 'Submit Feedback' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'not configured' })).toBeVisible();
  await expect(page.getByLabel('Message *', { exact: true })).toHaveValue('Please share the timetable.');
  await expect(page.getByRole('heading', { name: 'Thank you!' })).toHaveCount(0);
});

test('administrator adds records, saves attendance and fees, and keeps failed forms', async ({ page }) => {
  let records: CentreRecords = structuredClone(emptyRecords);
  let failSave = false;
  let sequence = 0;
  await page.route('**/api/records', async route => {
    if (route.request().method() === 'PATCH') {
      if (failSave) return route.fulfill({ status: 503, json: { message: 'Your change could not be saved.' } });
      records = applyAction(records, parseAction(route.request().postDataJSON()), `record-${++sequence}`);
    }
    await route.fulfill({ json: records });
  });
  await login(page);
  await page.getByRole('link', { name: 'Admin Dashboard' }).click();
  await page.getByRole('tab', { name: 'Manage Students' }).click();
  await page.getByLabel('Name', { exact: true }).fill('New Student');
  await page.getByLabel('Class', { exact: true }).fill('Class 10');
  await page.getByRole('button', { name: 'Add Student', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'New Student' })).toBeVisible();
  await page.getByRole('tab', { name: 'Attendance', exact: true }).click();
  await page.getByLabel('Attendance date').fill('2026-02-02');
  await page.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Present', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('tab', { name: 'Student Fees', exact: true }).click();
  await page.getByRole('button', { name: 'Unpaid · Mark paid' }).click();
  await expect(page.getByRole('button', { name: 'Paid · Mark unpaid' })).toBeVisible();
  await page.reload();
  await page.getByRole('tab', { name: 'Student Fees', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Paid · Mark unpaid' })).toBeVisible();
  await page.getByRole('tab', { name: 'Manage Teachers' }).click();
  await page.getByLabel('Name', { exact: true }).fill('New Teacher');
  await page.getByLabel('Subject', { exact: true }).fill('Mathematics');
  failSave = true;
  await page.getByRole('button', { name: 'Add Teacher', exact: true }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'could not be saved' })).toBeVisible();
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('New Teacher');
  failSave = false;
  await page.getByRole('button', { name: 'Add Teacher', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'New Teacher' })).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: '.verification/admin-dashboard.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole('link', { name: 'Students', exact: true })).toBeHidden();
  await page.getByRole('button', { name: 'Open workspace menu' }).click();
  await page.getByRole('link', { name: 'Students', exact: true }).click();
  await expect(page).toHaveURL('/students');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  await page.screenshot({ path: '.verification/students-mobile.png', fullPage: true });
  await page.goto('/teachers');
  await expect(page.getByRole('rowheader', { name: 'New Teacher' })).toBeVisible();
});
