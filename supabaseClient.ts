
export const supabase = {
  auth: {
    signUp: async (credentials: any) => {
      console.log('Mock SignUp', credentials);
      return { error: null, data: { user: { id: 'mock-user', email: credentials.email } } };
    },
    signInWithPassword: async (credentials: any) => {
      console.log('Mock SignIn', credentials);
      return { error: null, data: { user: { id: 'mock-user', email: credentials.email } } };
    }
  }
};
