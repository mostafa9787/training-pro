/* Training System Pro - runtime config.
   Cloud accounts are switched off until the database side is verified:
   with an empty url the app runs on this phone's local storage only, exactly
   as it did before accounts existed. Fill url + anonKey to switch it on.
   The anon key is public by design. The service_role key is never in this file. */
window.SUPABASE = {
  url: '',
  anonKey: '',
  adminEmails: [],
  trialDays: 30,
  signupMode: 'invite'
};
