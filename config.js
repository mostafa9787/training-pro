/* Training System Pro — runtime config.
   Fill these two values from your Supabase project (Settings → API) and the
   cloud accounts, sync, trial and admin screen switch on. Until then the app
   runs fully on the phone's local storage.
   The anon key is public by design; the service_role key must never go here. */
window.SUPABASE = {
  url: '',
  anonKey: '',
  adminEmails: [],
  trialDays: 30
};
