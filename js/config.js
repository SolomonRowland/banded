/* Genorae — optional sign-in and sync.
   Leave both values empty and the app stays a no-account app that saves on this device only.
   Fill them in (Supabase dashboard > Project settings > API) to turn on accounts, sharing
   with a partner, shared photos and in-app search results. Steps are in docs/SUPABASE.md.
   The anon key is meant to be public; the access rules in supabase/schema.sql protect the data. */
window.BANDED_CONFIG = {
  supabaseUrl: 'https://ffjkbtmonvtnrrehyshn.supabase.co',
  supabaseAnonKey: 'sb_publishable_DdXbXDZdu_bQJOCzHYgEPQ_ZSNw9qfJ'
};
