# FreshBite – Stage 1: Project foundation and database

## What this stage contains
- `firebase.json` – tells Firebase which rules files to deploy
- `firestore.rules` – database security (who can read / write what)
- `storage.rules` – security for food photos
- `seed/menu.json` – sample menu with English and Tamil names
- `src/firebase-config.js` – connects the website to your Firebase project
- `seed/import-menu.html` – a one-time tool to load the sample menu

## Database structure (Firestore)

| Collection | Purpose |
|---|---|
| `foodItems` | Every dish: names (EN/TA), category, price, description, photo URL, availability |
| `orders` | Every customer order, with prices copied at the time of ordering |
| `settings/main` | WhatsApp number, UPI ID, minimum order, delivery zones, hero photo |
| `admins/{uid}` | Lists the owner's login. Only users listed here can manage the site |

## One-time setup (do this once, in the Firebase console)
1. Go to https://console.firebase.google.com → **Add project** → name it `freshbite`.
2. **Build → Firestore Database → Create database** → choose a location near India (asia-south1, Mumbai) → start in **production mode**.
3. **Build → Authentication → Get started → Email/Password → Enable**.
4. **Build → Storage → Get started** (same region).
5. **Authentication → Users → Add user**: enter the owner's email and a strong password. Copy the **User UID** shown.
6. **Firestore → Start collection** → collection ID `admins` → document ID = the UID from step 5 → add a field `role` = `owner`.
7. Register a web app: **Project settings → Your apps → Web** → copy the config values into `src/firebase-config.js`.
8. Install the Firebase CLI on your computer:
   ```
   npm install -g firebase-tools
   firebase login
   firebase use --add        (choose the freshbite project)
   ```
9. Deploy the rules:
   ```
   firebase deploy --only firestore:rules,storage
   ```

## Load the sample menu (optional, for testing)
The sample menu cannot be written by the browser tool yet, because only the logged-in owner may write menu items. The login page is built in Stage 2, so for now:
- **Easiest:** in the Firebase console, go to Firestore → Start collection `foodItems` and add the 10 items from `seed/menu.json` by hand, or
- Wait until Stage 2 is done, then open `seed/import-menu.html` while logged in as the owner.
`seed/import-menu.html` is a test tool only and must be deleted before launch.

## Security summary
- Anyone (customers) can **read** the menu and settings.
- Anyone can **create** an order, but only if it has valid fields and starts as `Pending`.
- Only the owner (listed in `admins`) can edit menu items, settings, photos, or change order status.
- Customers cannot read other customers' orders.
