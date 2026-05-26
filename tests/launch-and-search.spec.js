// @ts-check
import { test, expect } from '@playwright/test';
import HomePage from '../pages/homePage.js';
import { searchAndSelectAirpods } from './search.js';

test('Launch BestBuy and search the tile', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.acceptCookiesIfPresent();
  const ok = await searchAndSelectAirpods(page, 'airpods');
  await expect(ok).toBeTruthy();
  await expect(page).toHaveTitle(/Best Buy|AirPods/);
});
