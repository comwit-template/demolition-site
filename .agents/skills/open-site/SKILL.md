---
name: open-site
description: Turn the sample company homepage into the owner's own homepage. Fits the name, logo, colors, copy, services, works, contact details, tab titles and share image to the business, connects database and storage, copies the works, company details, first-screen text and photos into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their business details, asks to fit the site to their company, connect a database or storage, edit the homepage in the admin, receive real inquiries, or asks why the admin is closed or an inquiry did not arrive.
---

# Open the site

The tables, migrations and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and an inquiry
stays in the visitor's own browser. This skill makes that sample the owner's homepage, then
moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 업체에 맞게 바꿔 줘": fit the homepage first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` succeeds with 0 new works (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-site/content.ts`. Note what is filled in, what is blank and what still
   says 한방철거 or a placeholder. If the site is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, owner and business number, real works with before and after photos, a logo if they
   have one, how long inquiries are kept, and the admin email and password (step 9). Do not
   ask again for what was given. If the owner says to decide or leaves something open, keep
   the sample there and list it at the end. Keep working on what is already known.
3. **Fit the homepage to the business.** Change every place in the table below, then open the
   home, `/services`, `/works`, one work and `/contact` at 1440px and 390px.
   `grep -rn "한방철거" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the
   homepage copied in, and the site switched to receive real inquiries at the end. The setup
   message or a request to connect is the approval for the remaining steps, migration
   included: go on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the homepage.** Run `pnpm seed:site`. It uploads the photos in two sizes and
   registers the works, company details, first screen, service list and guidance text.
   It never overwrites details or works the owner edited.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
9. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one work and the contact form with what
   you checked in step 3 (or the sample). Send one test inquiry with a photo, find it in the
   admin, then delete it. Run `pnpm run validate` and `pnpm test`, commit, push, publish and
   open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, number of jobs, reviews,
awards, licences or prices; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name, contact, address, opening hours, area, owner, business number | `company` in `src/lib/sample-site/content.ts`. Header, footer and the call bar follow it.  |
| Name, tab title and search description | `src/lib/seo/site-config.ts` (also the app name) |
| Two big lines on the first screen and its photos | `hero` in `content.ts`. A line holds 8 characters. |
| Services, price guidance, consultation notice | `services`, `consult` and `contact` in the same file |
| Works | `works` in the same file, with the owner's real jobs. `space` must be one of the choices in the contact form. Replace the sample works; do not mix them with real ones. |
| Menu names, choices in the contact form, consent and how long inquiries are kept | `src/lib/site/copy.ts` |
| Other words of the trade | `grep -rn "철거|평수" -E src/services src/app src/lib/site` |
| Colors | The `:root` block in `src/app/globals.css`, the same background in `src/app/manifest.ts` and `themeColor` in `src/app/layout.tsx`. Keep text contrast at 4.5:1 or more. |
| Photos | `public/site/`, 1448×1086 with a small copy named `-s` (`scripts/photos.mjs`). Use the owner's photos. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Mark beside the name | `src/lib/components/brand-mark.tsx` |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:site` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any work is registered. |
| "아직 업체 정보를 넣지 않았어요" after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 7, then switch again. |
| A rerun did not change something | Intended: saved details and existing works are never overwritten, and deleted works stay deleted. Edit them in the admin. |
| An inquiry arrives without photos | The inquiry is saved before its photos on purpose. Check the storage binding; the visitor was told how many photos failed. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live homepage looks like the one just checked. Give the full admin address and say where things are: 문의 for
  inquiries, 시공 사례 for before and after photos, 업체 정보와 화면 for everything else.
- New inquiries do not send a message anywhere. The owner opens 문의 to see them.
- Works that are still samples are made up and their photos are AI-made. Replace or hide them
  before customers visit.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-site` to change a live site. Use the admin.
- Do not delete `src/lib/sample-site` or `public/site`: tests, stories and the seed use them.
