import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
//console.log('REQRES_API_KEY:', process.env.REQRES_API_KEY);
dotenv.config({
  path: './config/.env'
});

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  retries: 1,

  workers: 4,

  reporter: [
    ['html']
    // ['allure-playwright']
  ],

  projects: [
    {
      name: 'ui',

      testMatch: /.*\.spec\.ts/,

      use: {
        baseURL: 'https://www.saucedemo.com',
        screenshot: 'only-on-failure',
        trace: 'on-first-retry',
        video: 'retain-on-failure'
      }
    },

    {
      name: 'api',

      testMatch: /.*api\.spec\.ts/,

      use: {
        baseURL: 'https://reqres.in'
      }
    }
  ]
});