# Sign-in, sharing and in-app search (Supabase)

Connecting a Supabase project adds five things:

- **Sign in** with a name, email and password, so designs follow you across devices.
- **Design together**: invite your partner by email and you both see and edit the same designs.
- **Shared photos**: uploads go to Supabase Storage so the other person sees them too.
- **Partner questionnaire**: send a link to a short form and get the answers back in the app.
- **Search with photos**: "Search design" shows matching pieces, with photo, price and link,
  inside the app. A pasted store link also picks up that page's own product photo.

Until `js/config.js` is filled in, none of this is visible and the app behaves exactly as before.

## Set up (about 15 minutes)

1. **Create a project** at <https://supabase.com/dashboard>.
2. **Turn off email confirmation.** Dashboard > Authentication > Sign In / Providers > Email >
   switch off **Confirm email** > Save. People can then sign in the moment they create an account.
3. **Create the tables.** Dashboard > SQL editor > New query. Paste all of
   [`supabase/schema.sql`](../supabase/schema.sql) and press Run. It is safe to run twice.
4. **Connect the app.** Dashboard > Project settings > API. Copy the Project URL and the `anon`
   `public` key into [`js/config.js`](../js/config.js). The anon key is designed to be public; the
   rules in `schema.sql` are what protect the data. Never put the `service_role` key in the app.
5. **Allow your site.** Dashboard > Authentication > URL configuration > set Site URL to where
   Genorae is hosted (for GitHub Pages, `https://<user>.github.io/genorae/`).

Sign-in, sharing and shared photos work at this point.

### Partner questionnaire

Dashboard > SQL editor > New query. Paste all of
[`supabase/questionnaire.sql`](../supabase/questionnaire.sql) and press Run. It adds the table `asks`
and two functions, and is safe to run twice. Until it is run, the questionnaire screen says a setup step is needed.

### In-app search results (optional)

Stores do not let a web page read their catalogs directly, so results come through a small server
function that calls a shopping search service. The function is in
[`supabase/functions/ring-search`](../supabase/functions/ring-search/index.ts) and uses
[SerpApi](https://serpapi.com)'s Google Shopping results, which include a photo, price, store and link.

1. Create a SerpApi account and copy the API key. Check their current free allowance and pricing;
   each search in the app uses one request, and results are kept while the page stays open.
2. Install the [Supabase CLI](https://supabase.com/docs/guides/cli), then from the repo folder:

   ```
   supabase login
   supabase link --project-ref <your-project-ref>
   supabase secrets set SERPAPI_KEY=<your-key>
   supabase functions deploy ring-search
   ```

The function only answers signed-in users, so strangers cannot spend your searches. To use another
search service, change `search()` and `shape()` in that one file; the app only expects
`{ results: [{ title, price, store, link, image }] }`.

## How it works

| Piece | Where | Notes |
|---|---|---|
| Accounts | Supabase Auth, email + password | The name typed at sign-up is saved to `profiles` |
| Data | `spaces.data` (JSON) | One row per couple, same shape as `schema/genorae.schema.json` without `ui` |
| Who can see it | `space_members` + row level security | Only members of a space can read or write it |
| Inviting | `space_invites` | An email waiting to join. `my_space()` accepts it at that person's first sign-in |
| Photos | Storage bucket `photos` | `photos/<space id>/<photo id>.jpg`, only members can add or remove |
| Questionnaires | `asks` + `ask_get()` / `ask_answer()` | Members create and read them. The person answering has no account, reaches one by its random id, sees only the jewelry type and who asked, and can answer once |
| Live updates | Realtime on `spaces` | Plus a refresh whenever the app comes back to the foreground |

On sign-in the app calls `my_space()`, loads that row, and from then on every change is saved on the
device and sent to the row about a second later. If a device already holds real designs and the
account does too, the app asks which copy to keep.

## Limits to know about

- **Last save wins.** The whole data set is one document. If two people change things in the same
  few seconds, the later save replaces the earlier one. For two people planning jewelry this is rare,
  and live updates keep both screens current. Moving to one row per design would remove the limit.
- **Email is not verified** while confirmation is off. An invite is claimed by whoever first creates
  an account with that email, so invite an address your partner already controls and have them sign up soon.
- **Being invited moves you.** If someone with their own designs accepts an invite, they switch to the
  shared space. Their earlier space stays in the database but the app no longer opens it.
- **A questionnaire link is its own key.** Anyone holding the link can answer it, once. Remove a questionnaire to cancel its link.
- **Photos are public by link.** Anyone holding a photo's exact address can view it. The address
  contains two random ids and is not listed anywhere.
- **Website photos stay on their websites.** If a store removes or blocks a photo it shows as
  "Photo unavailable". Upload a screenshot to keep a copy.

## What was tested

- `schema.sql` was run against a local Postgres 16 with stand-ins for Supabase's `auth` and `storage`
  schemas: a member can read and write their space, an invited partner lands in it, and a stranger
  can read, change or upload nothing.
- The app's sign-in, sync, invite, photo upload and search screens were exercised in a browser
  against a stand-in for the Supabase client.
- `questionnaire.sql` was run against the same local Postgres: a member can create, read and remove a questionnaire, a stranger can read none, and the public functions return only the title and accept one answer.
- Neither has been run against a live Supabase project or a live SerpApi key yet. Expect to check
  the first real sign-in and the first real search.
