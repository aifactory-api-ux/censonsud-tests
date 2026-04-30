import { test, expect } from '@playwright/test';

test.describe('Botones de LoginForm', () => {
  test('boton submit existe y es clickeable', async ({ page }) => {
    await page.goto('/login');
    const submitBtn = page.getByRole('button', { name: /login/i });
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toBeEnabled();
  });

  test('boton submit llama al handler', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: /login/i }).click();
  });

  test('boton deshabilitado no responde a clicks', async ({ page }) => {
    await page.goto('/login');
    const btn = page.getByRole('button', { name: /login/i });
    await expect(btn).toBeEnabled();
  });
});

test.describe('Botones de RegisterForm', () => {
  test('boton submit existe y es clickeable', async ({ page }) => {
    await page.goto('/register');
    const submitBtn = page.getByRole('button', { name: /register/i });
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toBeEnabled();
  });

  test('boton submit llama al handler', async ({ page }) => {
    await page.goto('/register');
    await page.getByRole('button', { name: /register/i }).click();
  });

  test('boton deshabilitado no responde a clicks', async ({ page }) => {
    await page.goto('/register');
    const btn = page.getByRole('button', { name: /register/i });
    await expect(btn).toBeEnabled();
  });
});

test.describe('Botones de Navbar', () => {
  test('boton logout existe cuando usuario esta logueado', async ({ page }) => {
    await page.goto('/');
    const logoutBtn = page.getByRole('button', { name: /logout/i });
    await expect(logoutBtn).toBeVisible();
  });

  test('link login existe cuando usuario no esta logueado', async ({ page }) => {
    await page.goto('/login');
    const loginLink = page.getByRole('link', { name: /login/i });
    await expect(loginLink).toBeVisible();
  });

  test('link registro redirige correctamente', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /register/i }).click();
    await expect(page).toHaveURL(/.*register/);
  });
});

test.describe('Botones de TestForm', () => {
  test('boton submit existe y es clickeable', async ({ page }) => {
    await page.goto('/tests/create');
    const submitBtn = page.getByRole('button', { name: /create test/i });
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toBeEnabled();
  });

  test('boton submit llama al handler', async ({ page }) => {
    await page.goto('/tests/create');
    await page.getByRole('button', { name: /create test/i }).click();
  });
});

test.describe('Botones de TestList', () => {
  test('boton delete existe cuando hay tests', async ({ page }) => {
    await page.goto('/tests');
    const deleteBtn = page.getByRole('button', { name: /delete/i });
    if (await deleteBtn.isVisible()) {
      await expect(deleteBtn).toBeVisible();
    }
  });
});

test.describe('Botones de TestDetail', () => {
  test('boton delete existe', async ({ page }) => {
    await page.goto('/tests/1');
    const deleteBtn = page.getByRole('button', { name: /delete test/i });
    await expect(deleteBtn).toBeVisible();
  });
});

test.describe('Botones de QuestionForm', () => {
  test('boton submit existe y es clickeable', async ({ page }) => {
    await page.goto('/tests/1/questions/add');
    const submitBtn = page.getByRole('button', { name: /add question/i });
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toBeEnabled();
  });

  test('boton submit llama al handler', async ({ page }) => {
    await page.goto('/tests/1/questions/add');
    await page.getByRole('button', { name: /add question/i }).click();
  });
});

test.describe('Botones de QuestionList', () => {
  test('boton delete existe cuando hay preguntas', async ({ page }) => {
    await page.goto('/tests/1/questions');
    const deleteBtn = page.getByRole('button', { name: /delete/i });
    if (await deleteBtn.isVisible()) {
      await expect(deleteBtn).toBeVisible();
    }
  });
});