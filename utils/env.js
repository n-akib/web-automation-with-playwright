const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const environmentConfig = {
  dev: {
    baseUrl: 'https://automationexercise.com/'
  },
  staging: {
    baseUrl: 'https://automationexercise.com/'
  }
};

function getEnv() {
  const environmentName = process.env.ENV || 'staging';
  const selectedEnvironment = environmentConfig[environmentName] || environmentConfig.staging;

  return {
    environmentName,
    baseUrl: process.env.BASE_URL || selectedEnvironment.baseUrl,
    userEmail: process.env.USER_EMAIL || 'existing.user@example.com',
    userPassword: process.env.USER_PASSWORD || 'Password@123'
  };
}

module.exports = {
  getEnv
};
