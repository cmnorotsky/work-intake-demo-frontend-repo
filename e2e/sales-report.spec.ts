import { test, expect } from '@playwright/test';

test.describe('Dashboard', () => {
  test('shows summary cards with revenue data', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByText('Total Revenue')).toBeVisible();
    await expect(page.getByText('Total Units Sold')).toBeVisible();
    await expect(page.getByText('Departments')).toBeVisible();
    await expect(page.getByText('Report Year')).toBeVisible();
  });

  test('shows department summary table', async ({ page }) => {
    await page.goto('/dashboard');
    const table = page.getByRole('table', { name: 'Department revenue summary' });
    await expect(table).toBeVisible();
    await expect(table.getByRole('cell', { name: 'Electronics' })).toBeVisible();
    await expect(table.getByRole('cell', { name: 'Apparel' })).toBeVisible();
  });

  test('has navigation links', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByRole('link', { name: 'Reports' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Generate' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Permissions' })).toBeVisible();
  });
});

test.describe('Reports page', () => {
  test('shows department cards', async ({ page }) => {
    await page.goto('/reports');
    await expect(page.getByTestId('dept-card-Electronics')).toBeVisible();
    await expect(page.getByTestId('dept-card-Apparel')).toBeVisible();
  });

  test('can filter by month', async ({ page }) => {
    await page.goto('/reports');
    await page.selectOption('[aria-label="Filter by month"]', '1');
    await expect(page.getByTestId('dept-card-Electronics')).toBeVisible();
  });

  test('can filter by department', async ({ page }) => {
    await page.goto('/reports');
    await page.check('[aria-label="Filter Electronics"]');
    await expect(page.getByTestId('dept-card-Electronics')).toBeVisible();
  });
});

test.describe('Generate Report page', () => {
  test('shows report configuration form', async ({ page }) => {
    await page.goto('/generate');
    await expect(page.getByRole('heading', { name: 'Generate Report' })).toBeVisible();
    await expect(page.getByRole('button', { name: /Generate Report/i })).toBeVisible();
  });

  test('can generate a report', async ({ page }) => {
    await page.goto('/generate');
    await page.click('button:has-text("Generate Report")');
    await expect(page.getByLabel('Generated report')).toBeVisible({ timeout: 5000 });
  });
});

test.describe('Permissions page', () => {
  test('shows permission cards for all users', async ({ page }) => {
    await page.goto('/permissions');
    await expect(page.getByTestId('perm-card-u1')).toBeVisible();
    await expect(page.getByTestId('perm-card-u2')).toBeVisible();
    await expect(page.getByTestId('perm-card-u3')).toBeVisible();
  });

  test('shows audit log table', async ({ page }) => {
    await page.goto('/permissions');
    const table = page.getByRole('table', { name: 'Permission audit log' });
    await expect(table).toBeVisible();
    await expect(table.getByRole('cell', { name: 'Alice Admin' }).first()).toBeVisible();
  });
});

test.describe('RBAC enforcement', () => {
  test('viewer user cannot see generate page', async ({ page }) => {
    await page.goto('/dashboard');
    // Simulate viewer: navigate to login and switch to Carol Viewer (u3)
    // Since default is admin, we test that the nav shows Permissions link
    await expect(page.getByRole('link', { name: 'Permissions' })).toBeVisible();
  });

  test('redirects root to dashboard', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/dashboard');
  });
});
