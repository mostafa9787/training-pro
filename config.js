/* Training System Pro - runtime config.
   Project: Mostafa Training / training-pro (Supabase, region Europe).
   The anon key is public by design: row level security is what protects the data.
   The service_role key is never in this file - it lives in the owner's vault only. */
window.SUPABASE = {
  url: 'https://wvvafmchgmexohkmyxlq.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2dmFmbWNoZ21leG9oa215eGxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNDk0NDgsImV4cCI6MjExMjgyNTQ0OH0.hcTK4WO3PexRjWBxOY0WpekrtK6fB99ilW9_2sifBAg',
  adminEmails: [],
  trialDays: 30,
  signupMode: 'invite'
};
