export const MobileTestData = {
  validCredentials: {
    email: 'test@example.com',
    password: 'Passw0rd!',
  },
  invalidCredentials: {
    email: 'test@example.com',
    password: 'Password!',
  },
  search: {
    invalidProductName: 'aaa',
    validProductName: 'Blanket 122',
    noResultsMessage: 'No products match your search. Try a different word or clear the filters.',
  },
  signedInUserName: 'Test User',
  invalidLoginMessage: 'Incorrect email or password',
} as const;
