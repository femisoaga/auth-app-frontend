export type User = {
  id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  password: string;
  onboardingComplete?: boolean;
  profile?: {
    displayName?: string;
    bio?: string;
    timezone?: string;
  };
};
