// Copy this file to env.ts and fill in your sensitive data
// env.ts is gitignored and will not be committed

import type { SensitiveData } from './types';

export const sensitiveData: SensitiveData = {
  email: 'your.email@example.com',
  phone: '+XX XXX XXXXXX',
  address: {
    street: 'Your Street 123',
    city: 'Your City',
    postalCode: '12345',
    country: 'Your Country',
  },
};
