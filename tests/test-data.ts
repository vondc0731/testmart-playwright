export const TestData = {
  baseUrl: process.env.TSTMART_BASE_URL || 'http://localhost:3000',
  validCredentials: {
    email: 'test@example.com',
    password: 'Passw0rd!',
  },
  invalidCredentials: {
    email: 'test@example.com',
    password: 'Password!',
  },
  headerName: 'TestMart',
  signedInUserName: 'Test User',
  invalidLoginMessage: 'Incorrect email or password',
} as const;
