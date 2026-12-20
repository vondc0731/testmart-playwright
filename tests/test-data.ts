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
  headerName: 'Test Martin',
  signedInUserName: 'Test Martin',
  invalidLoginMessage: 'Invalid Credentials',
} as const;
