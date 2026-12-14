/*
 * The product screenshots in these docs, captured.
 *
 * A screenshot in documentation is a liability the moment a button moves: readers trust the
 * picture over the prose beside it. The only version of screenshots worth having is one that can
 * be REGENERATED in a single command, so this script exists before any of the images do.
 *
 *   npm run capture:screens              every screen, every locale
 *   npm run capture:screens -- calendar  just one, while composing it
 *
 * It writes public/screens/<id>.<locale>.png at 2x, from a seeded demo workspace — never from a
 * real one. Shots that carry callouts also write a sibling .json of MEASURED coordinates: the
 * red boxes are never painted into the pixels, they are drawn over the image at render time from
 * boxes this script read out of the live DOM. Move a button and a recapture moves the box; edit
 * a screenshot in an image editor and the next recapture throws your work away. See scripts/seed-docs-demo.mts in the aircierge repo: three invented villas, guests
 * who do not exist, two checkouts today and a deliberate two-night gap next week so that each
 * screen has something worth photographing.
 *
 * CREDENTIALS ARE NEVER IN THIS FILE. It reads them from the environment, so the password lives
 * in your shell or in .env.capture (gitignored) and nowhere in the repository:
 *
 *   SANTARA_DEMO_URL       defaults to the main Amplify preview
 *   SANTARA_DEMO_EMAIL     defaults to demo@docs-demo.invalid
 *   SANTARA_DEMO_PASSWORD  required — unless you sign in by hand instead:
 *
 *   npm run capture:screens -- --login     opens a browser at /login; sign in, and the session
 *                                          is kept in .auth-capture.json (gitignored), so no
 *                                          password is ever written down
 *   CAPTURE_LOCALES=vi npm run capture:screens   one language only — the others stay untouched
 */

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";

// A tiny .env.capture reader — one file, KEY=value, no dependency and no surprises.
const ENV_FILE = fileURLToPath(new URL("../.env.capture", import.meta.url));
if (existsSync(ENV_FILE)) {
  for (const line of readFileSync(ENV_FILE, "utf8").split("\n")) {
    const match = /^\s*([A-Z_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

const BASE = (process.env.SANTARA_DEMO_URL || "https://main.d22c9793921ez0.amplifyapp.com").replace(/\/$/, "");
const EMAIL = process.env.SANTARA_DEMO_EMAIL || "demo@docs-demo.invalid";
const PASSWORD = process.env.SANTARA_DEMO_PASSWORD;
const OUT = fileURLToPath(new URL("../public/screens/", import.meta.url));

const LOCALES = (process.env.CAPTURE_LOCALES || "en,id,vi").split(",").map((l) => l.trim()).filter(Boolean);
/** A signed-in session saved by `--login` — used instead of the password when present. */
const STATE_FILE = fileURLToPath(new URL("../.auth-capture.json", import.meta.url));
const LOGIN_ONLY = process.argv.includes("--login");
/** An installed browser instead of Playwright's own build, e.g. CAPTURE_CHANNEL=msedge or chrome. */
const CHANNEL = process.env.CAPTURE_CHANNEL || undefined;


/*
 * The shots.
 *
 * `settle` is a selector that must be on the page before the shutter: these screens fetch their
 * data after first paint, and without it you capture skeletons. `clip` frames the interesting
 * part — a full 1440x900 of a mostly-empty screen makes the reader hunt for the thing the
 * caption is talking about.
 */
const SHOTS = [
  {
    id: "today",
    path: "/dashboard",
    // The brief streams in after first paint; on a cold dev server it is still skeleton bars when
    // the page "settles". Wait for the pulsing placeholders to go.
    steps: [{ waitGone: "main .animate-pulse", settle: 1500 }],
    settle: "main",
    height: 900,
    note: "Today, with the daily brief",
  },
  {
    id: "calendar",
    path: "/dashboard/calendar",
    settle: "main",
    height: 620,
    note: "The calendar timeline, prices on free nights",
  },
  /*
   * Blocking dates, in three frames: sweep the nights, set Stop sell to Closed, then Save all.
   * Customers could not find how to block a date, so the page walks it step by step. The third
   * frame stops at PENDING — the shot never presses Save all, so the demo calendar is unchanged.
   * Row 0 nights 2–4 from today: the seed keeps Garden Room free there.
   */
  {
    id: "calendar-block-select",
    path: "/dashboard/calendar",
    steps: [{ drag: { row: 0, from: 1, nights: 3 }, settle: 1200 }],
    settle: "main",
    height: 640,
    note: "Dragging three nights opens the Selected dates panel",
    callouts: [
      {
        role: "button",
        find: /Rates & availability|Tarif & ketersediaan|Giá & tình trạng phòng|ราคาและห้องว่าง/,
        label: { en: "2. Choose Rates & availability", id: "2. Pilih Tarif & ketersediaan", vi: "2. Chọn Giá & tình trạng phòng", th: "2. เลือก ราคาและห้องว่าง" },
        side: "left",
      },
    ],
  },
  {
    id: "calendar-block-close",
    path: "/dashboard/calendar",
    steps: [
      { drag: { row: 0, from: 1, nights: 3 }, settle: 1200 },
      { click: { role: "button", find: /Rates & availability|Tarif & ketersediaan|Giá & tình trạng phòng|ราคาและห้องว่าง/ }, settle: 1200 },
      // "Selling" is a segmented control of radios inside labels (Keep / Open / Closed), not a
      // select any more; the radio itself is sr-only, so the click goes to its label.
      { click: { css: 'fieldset label:text-matches("^(Closed|Ditutup|Đã đóng|ปิด)$")' }, settle: 600 },
    ],
    settle: "main",
    height: 900,
    note: "The rate editor with Selling set to Closed",
    callouts: [
      {
        // The whole Selling row (legend + Keep / Open / Closed), not one 1px sr-only radio.
        css: "fieldset:has(input[type=radio])",
        label: { en: "3. Selling → Closed", id: "3. Dijual → Ditutup", vi: "3. Mở bán → Đã đóng", th: "3. หยุดขาย → ปิด" },
        side: "left",
      },
      {
        role: "button",
        find: /Add \d+ nights to pending|Tambahkan \d+ malam ke tertunda|Thêm \d+ đêm vào danh sách chờ|เพิ่ม \d+ คืนในรายการรอ/,
        label: { en: "4. Add to pending", id: "4. Tambahkan ke tertunda", vi: "4. Thêm vào danh sách chờ", th: "4. เพิ่มในรายการรอ" },
        side: "left",
      },
    ],
  },
  {
    id: "calendar-block-save",
    path: "/dashboard/calendar",
    steps: [
      { drag: { row: 0, from: 1, nights: 3 }, settle: 1200 },
      { click: { role: "button", find: /Rates & availability|Tarif & ketersediaan|Giá & tình trạng phòng|ราคาและห้องว่าง/ }, settle: 1200 },
      // "Selling" is a segmented control of radios inside labels (Keep / Open / Closed), not a
      // select any more; the radio itself is sr-only, so the click goes to its label.
      { click: { css: 'fieldset label:text-matches("^(Closed|Ditutup|Đã đóng|ปิด)$")' }, settle: 600 },
      { click: { role: "button", find: /Add \d+ nights to pending|Tambahkan \d+ malam ke tertunda|Thêm \d+ đêm vào danh sách chờ|เพิ่ม \d+ คืนในรายการรอ/ }, settle: 1500 },
    ],
    settle: "main",
    height: 640,
    note: "Pending nights in amber, waiting for Save all",
    callouts: [
      {
        role: "button",
        find: /^(Save all|Simpan semua|Lưu tất cả|บันทึกทั้งหมด)$/,
        label: { en: "5. Save all — sends it to every channel", id: "5. Simpan semua — dikirim ke semua channel", vi: "5. Lưu tất cả — đẩy sang mọi kênh", th: "5. บันทึกทั้งหมด — ส่งไปทุกช่องทาง" },
        side: "left",
      },
    ],
  },
  {
    id: "tasks",
    path: "/dashboard/tasks",
    settle: "main",
    height: 760,
    note: "The cleaning board, grouped by day and building",
    callouts: [
      {
        // Text locators, one regex per string across the three languages. A structural selector
        // would be shorter and would silently point at the wrong element the day the markup
        // changes; this one simply fails to find anything, and the box is skipped.
        find: /To clean today|Perlu dibersihkan hari ini|Cần dọn hôm nay|ต้องทำความสะอาดวันนี้/i,
        up: 1,
        // Out to the edges of the tile the caption sits in. The caption is the tile's lower
        // line, so this reaches left and right to the card and down past it — no upward reach,
        // which previously pushed the box over the tab row above.
        expand: { left: 40, right: 240, bottom: 14 },
        label: {
          en: "Turnovers due today",
          id: "Turnover hari ini",
          vi: "Turnover cần làm hôm nay",
          th: "งานเปลี่ยนแขกวันนี้",
        },
      },
      {
        // ONE box over both controls, not two. Boxed separately their labels sat 182px apart and
        // each pill is wider than that, so the two pills overlapped and neither could be read.
        // They are one instruction anyway: assign it, then mark it done.
        css: "main select, main [role='combobox']",
        // As far as the Mark done button and no further — 306 ran the box off the
        // right edge of the frame, which reads as a rendering fault rather than a callout.
        expand: { right: 108 },
        label: {
          en: "Assign a cleaner, then mark it done",
          id: "Tugaskan petugas, lalu tandai selesai",
          vi: "Giao cho nhân viên, rồi đánh dấu xong",
          th: "มอบหมาย แล้วกดเสร็จ",
        },
        side: "left",
      },
    ],
  },
  {
    id: "messages",
    path: "/dashboard/messages",
    settle: "main",
    height: 760,
    note: "The guest inbox",
  },
  {
    id: "bookings",
    // The tab is "Reservations" again (October 2026); /dashboard/bookings only redirects here.
    // The shot id stays "bookings" so the markdown that embeds bookings.<locale>.png still works.
    path: "/dashboard/reservations",
    settle: "main",
    height: 760,
    note: "The reservation feed",
  },
  {
    id: "pricing",
    // The Rules tab is gone from the app (2026-11-23): smart pricing runs on Santara AI's
    // ready-made rules per area, picked per property on "Who sets prices". ?tab=properties opens
    // that tab (components/pricing-workspace.tsx); ?tab=rules now lands on the Calendar.
    path: "/dashboard/pricing?tab=properties",
    settle: "main",
    height: 820,
    note: "Who sets prices: the price-setter for each property",
  },
  {
    id: "channels",
    path: "/dashboard/settings/channels",
    settle: "main",
    // Since October 2026 the "Get set up" checklist sits above the channel catalogue, which puts
    // the Airbnb tile at ~810px — a taller viewport keeps it in frame without collapsing the
    // checklist (its Hide toggle is a stored preference, and shots never change settings).
    viewportHeight: 1000,
    height: 960,
    note: "Settings → Channels, before anything is connected",
    callouts: [
      {
        // The catalogue tile is a LINK (to /settings/channels/airbnb/connect) whose accessible
        // name starts with the brand — the same in every language, so no translation regex.
        find: /^Airbnb/,
        role: "link",
        label: {
          en: "Start here — the account that owns your listings",
          id: "Mulai di sini — akun pemilik listing Anda",
          vi: "Bắt đầu ở đây — tài khoản sở hữu listing",
          th: "เริ่มที่นี่ — บัญชีที่เป็นเจ้าของรายการที่พัก",
        },
        side: "left",
      },
    ],
  },
  {
    id: "properties",
    path: "/dashboard/properties",
    settle: "main",
    height: 760,
    note: "The estate: buildings and the rooms guests book",
  },

  // ── added after an audit found 31 of 39 pages had no picture ──────────────────────────────
  // Tickets became the Issues tab of Tasks (October 2026); /dashboard/tickets only redirects here.
  { id: "tickets", path: "/dashboard/tasks?tab=issues", settle: "main", height: 700, note: "The ticket list" },
  { id: "guests", path: "/dashboard/guests", settle: "main", height: 820, note: "The guest directory" },
  { id: "reviews", path: "/dashboard/reviews", settle: "main", height: 700, note: "Reviews from every channel" },
  {
    id: "upsells",
    path: "/dashboard/upsells",
    // The "Find upsell opportunities" button (and its click-wait-reload steps) is gone since
    // October 2026: the page opens on the Opportunities tab with per-room revenue already loaded.
    settle: "main",
    height: 800,
    note: "The upsell pipeline",
  },
  { id: "reports", path: "/dashboard/reports", settle: "main", height: 820, note: "Reports and the CSV library" },
  // No "accounting" shot: /dashboard/accounting was removed from the app in October 2026. The old
  // accounting.<locale>.png files stay only while src/content/docs/**/money/accounting.md embeds them.
  {
    id: "rates",
    // The rates grid hangs off a property id, so the shot finds the first property rather than
    // hardcoding a uuid that is different in every workspace.
    path: async (page) => {
      await page.goto(`${BASE}/dashboard/properties`, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(1200);
      // Must be a property UUID, not any link under /dashboard/properties/ — the first match was
      // /dashboard/properties/buildings, and /buildings/rates is a 404 that photographs perfectly.
      const hrefs = await page.locator("a[href*='/dashboard/properties/']").evaluateAll((els) =>
        els.map((el) => el.getAttribute("href")),
      );
      const property = hrefs.find((h) =>
        /\/dashboard\/properties\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(
          (h ?? "").replace(/\/$/, ""),
        ),
      );
      if (!property) throw new Error("no property link found for the rates grid");
      return `${property.replace(/\/$/, "")}/rates`;
    },
    settle: "main",
    height: 780,
    note: "Rates and availability, per date",
  },
  { id: "booking-site", path: "/dashboard/booking-site", settle: "main", height: 820, note: "The booking site builder" },
  { id: "message-templates", path: "/dashboard/settings/message-templates", settle: "main", height: 760, note: "Message templates" },
  { id: "team", path: "/dashboard/settings/team", steps: [{ hideForeignMembers: true, settle: 300 }], settle: "main", height: 700, note: "Team and access" },
  { id: "billing", path: "/dashboard/settings/billing", settle: "main", height: 760, note: "Plan and billing" },
  { id: "workspace-settings", path: "/dashboard/settings/workspace", settle: "main", height: 780, note: "Workspace preferences" },
  {
    id: "connect-booking-com",
    // Was a dialog opened from a "Connect Booking.com" button; since October 2026 the catalogue
    // tile links to a three-step wizard page instead. Opening it only reads (link targets, status).
    path: "/dashboard/settings/channels/booking-com/connect",
    settle: "main",
    height: 820,
    note: "The Booking.com connect wizard",
  },
  {
    /*
     * Full page (/dashboard/assistant) rather than the header drawer, because the drawer reopens
     * the LATEST thread and the shot would show whatever was asked last time. New chat clears it.
     */
    id: "assistant",
    path: "/dashboard/assistant",
    // Only there once a thread exists; on a fresh chat the step finds nothing and warns, harmlessly.
    steps: [
      { click: { role: "button", find: /New chat|Obrolan baru|Trò chuyện mới|แชตใหม่/ }, settle: 1200 },
    ],
    settle: "main",
    height: 900,
    note: "Ask Santi, full page, on a fresh chat",
  },
  {
    id: "agents",
    path: "/dashboard/agents",
    // Each crewmate checks its own data after first paint; the roster's pulsing dots turn into
    // counts and "All clear" a few seconds later.
    steps: [{ waitText: /All clear|Semua beres|Ổn cả|เรียบร้อยทั้งหมด|to do|tugas|việc|งาน/, settle: 4000 }],
    settle: "main",
    height: 860,
    note: "The AI Agents page — the crew roster and what needs you",
  },
  {
    id: "search",
    path: "/dashboard",
    steps: [{ press: "Meta+k", settle: 1200 }],
    settle: "main",
    height: 700,
    note: "The command palette",
  },

  // ── guest guidebook ───────────────────────────────────────────────────────────────────────
  // The seed gives Villa Melati fixed sticker codes, so these open without looking one up —
  // and without signing in: `guest: true` shots are public pages. DEMVPR3ABC is the Pool Room;
  // DEMO-0002 is the stay arriving there today.
  {
    id: "guidebook",
    path: async (page) => {
      await page.goto(`${BASE}/dashboard/properties`, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(1200);
      const href = await page
        .locator("a[href*='/dashboard/properties/']", { hasText: "Villa Melati" })
        .evaluateAll((els) =>
          els
            .map((el) => el.getAttribute("href") ?? "")
            .find((h) => /\/dashboard\/properties\/[0-9a-f-]{36}\/?$/.test(h)),
        );
      if (!href) throw new Error("no Villa Melati link found for the guidebook screen");
      return `${href.replace(/\/$/, "")}/guidebook`;
    },
    settle: "main",
    height: 900,
    note: "The guidebook screen: stickers, numbers and places",
    callouts: [
      {
        find: /^(Print QR stickers|Cetak stiker QR|In mã QR|พิมพ์สติกเกอร์ QR)$/,
        label: { en: "One A4 sheet, every sticker", id: "Satu lembar A4, semua stiker", vi: "Một tờ A4, đủ mọi nhãn", th: "กระดาษ A4 แผ่นเดียว ครบทุกสติกเกอร์" },
        side: "left",
      },
    ],
  },
  {
    id: "guidebook-guest",
    guest: true,
    path: "/g/DEMVPR3ABC/",
    steps: [{ clearGuideSession: true, settle: 1500 }],
    settle: "#access",
    height: 900,
    note: "What a guest sees after scanning, before confirming",
    callouts: [
      {
        css: "#access input",
        label: {
          en: "Only the booking code — nothing else",
          id: "Hanya kode pemesanan — tidak ada yang lain",
          vi: "Chỉ mã đặt phòng — không cần gì khác",
          th: "แค่รหัสการจอง — ไม่ต้องใช้อย่างอื่น",
        },
        side: "left",
      },
    ],
  },
  {
    id: "guidebook-verified",
    guest: true,
    path: "/g/DEMVPR3ABC/",
    steps: [
      { clearGuideSession: true, settle: 1500 },
      { fill: { css: "#access input", value: "DEMO-0002" }, settle: 200 },
      { click: { css: "#access button[type='submit']" }, settle: 4000 },
      { click: { role: "button", find: /^(Show|Tampilkan|Hiện|แสดง)$/ }, settle: 600 },
    ],
    settle: "#access",
    height: 900,
    note: "The same page once the guest has entered their booking code",
    callouts: [
      {
        find: /^(Door code|Kode pintu|Mã cửa|รหัสประตู)$/,
        up: 1,
        label: { en: "Masked until the guest taps Show", id: "Disamarkan sampai tamu mengetuk Tampilkan", vi: "Được che cho tới khi khách chạm Hiện", th: "ซ่อนไว้จนกว่าแขกจะแตะ แสดง" },
        side: "right",
      },
    ],
  },
  {
    id: "guidebook-places-phone",
    guest: true,
    path: "/g/DEMVPR3ABC/",
    steps: [{ clearGuideSession: true, settle: 1500 }],
    width: 390,
    viewportHeight: 844,
    from: "#places",
    settle: "#places",
    height: 760,
    note: "Nearby places on a phone, filterable by type",
  },
  {
    id: "guidebook-print",
    path: async (page) => {
      await page.goto(`${BASE}/dashboard/properties`, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(1200);
      const href = await page
        .locator("a[href*='/dashboard/properties/']", { hasText: "Villa Melati" })
        .evaluateAll((els) =>
          els
            .map((el) => el.getAttribute("href") ?? "")
            .find((h) => /\/dashboard\/properties\/[0-9a-f-]{36}\/?$/.test(h)),
        );
      if (!href) throw new Error("no Villa Melati link found for the sticker sheet");
      return `${href.replace(/\/$/, "")}/guidebook/print`;
    },
    settle: "main, body",
    height: 820,
    note: "The printable sticker sheet",
  },
];

const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const shots = only.length ? SHOTS.filter((s) => only.includes(s.id)) : SHOTS;
if (!shots.length) {
  console.error(`no shot matches ${only.join(", ")} — known ids: ${SHOTS.map((s) => s.id).join(", ")}`);
  process.exit(1);
}

// Guest-guidebook shots are PUBLIC pages: a run of only those needs no sign-in, and no password.
const needsShots = shots.some((shot) => !shot.guest);
const haveState = !LOGIN_ONLY && existsSync(STATE_FILE);
const needsLogin = needsShots && !haveState && !LOGIN_ONLY;
if (needsLogin && !PASSWORD) {
  console.error(
    "\n  SANTARA_DEMO_PASSWORD is not set.\n\n" +
      "  Put it in .env.capture (gitignored) or the environment:\n\n" +
      "    echo 'SANTARA_DEMO_PASSWORD=…' >> .env.capture\n\n" +
      "  Or sign in by hand once:  npm run capture:screens -- --login\n",
  );
  process.exit(1);
}

if (LOGIN_ONLY) {
  // A visible browser at the sign-in page. Whoever runs this signs in; the script never sees the
  // password, only the session cookie it is handed afterwards, saved for the capture runs.
  const headed = await chromium.launch({ headless: false, channel: CHANNEL });
  const ctx = await headed.newContext({ viewport: { width: 1280, height: 860 } });
  const p = await ctx.newPage();
  await p.goto(`${BASE}/login`, { waitUntil: "domcontentloaded" });
  console.log("  Sign in in the browser window — waiting up to 10 minutes…");
  await p.waitForURL(/\/dashboard/, { timeout: 600_000 });
  await ctx.storageState({ path: STATE_FILE });
  console.log(`  signed in — session saved to .auth-capture.json`);
  await headed.close();
  process.exit(0);
}

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: CHANNEL });
const context = await browser.newContext({
  ...(haveState ? { storageState: STATE_FILE } : {}),
  viewport: { width: 1440, height: 900 },
  // 2x, so the images stay sharp on the retina screens most readers are on. It doubles the file
  // size, which is why the shots are clipped rather than full-page.
  deviceScaleFactor: 2,
  colorScheme: "light",
});
/*
 * LIGHT THEME, set as a cookie before the first navigation.
 *
 * The app reads localStorage["aircierge_theme"] ?? cookie "aircierge_theme" (components/
 * app-shell.tsx). The context's `colorScheme` option only sets prefers-color-scheme, which the
 * app overrides with its own stored preference — so a fresh profile captured dark until this
 * was added.
 */
await context.addCookies([{ name: "aircierge_theme", value: "light", url: BASE }]);
// A saved session carries its own localStorage, which outranks the cookie — so set it there too.
await context.addInitScript(() => {
  try {
    localStorage.setItem("aircierge_theme", "light");
  } catch {}
});

// Santi's speech bubble under the header mascot ("4 guest messages are waiting") floats over the
// page whenever the demo inbox has unread threads — about the inbox, not the screen in the shot.
await context.addInitScript(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent = ".santi-says__bubble { display: none !important; }";
    document.head.appendChild(style);
  });
});

const page = await context.newPage();
// The Amplify preview is a cold-start Next.js server: the first navigation and the first hit on
// each route can take far longer than Playwright's 30s default, and the failure looks like a
// broken script rather than a slow host.
page.setDefaultNavigationTimeout(90_000);
page.setDefaultTimeout(30_000);

// ── sign in ────────────────────────────────────────────────────────────────────────────────────
if (needsLogin) {
  await page.goto(`${BASE}/login`, { waitUntil: "domcontentloaded" });
  // Wait for hydration: against a cold `next dev` the form is still plain HTML, and Enter submits
  // it as a GET — email and password land in the URL and nothing signs in.
  await page.waitForLoadState("networkidle", { timeout: 90_000 }).catch(() => {});
  await page.fill('input[type="email"]', EMAIL);
  await page.fill('input[type="password"]', PASSWORD);
  // Enter, not a click on button[type="submit"] — the login button carries no type attribute
  // (it is the form's implicit submit), so a type selector matches nothing and waits 30s to say so.
  await page.press('input[type="password"]', "Enter");
  await page.waitForURL(/\/dashboard/, { timeout: 60_000 });
}

/*
 * The 19-step product tour opens itself on a workspace that has not seen it, and it covers the
 * screen with a card and a cut-out. Defer it once, before the first shot, or every screenshot
 * has a coach mark over the thing it is meant to show.
 */
async function dismissTour(waitMs = 1000) {
  // Each locale's wording for the defer control (content/<locale>/product/pages/tour.json).
  // Deferring once is recorded server-side, so in practice only the first call does anything.
  const defer = page.getByRole("button", {
    name: /Don't show me this again|Jangan tampilkan lagi|Đừng hiện lại nữa|ไม่ต้องแสดงอีก/i,
  });
  try {
    await defer.first().waitFor({ state: "visible", timeout: waitMs });
    await defer.first().click();
    await defer.first().waitFor({ state: "hidden", timeout: 5_000 });
  } catch {
    // Not showing — which is the normal case after the first dismissal.
  }
}

/*
 * The workspace health strip (components/health-strip.tsx) — a red "Booking.com is not
 * connected" bar above every dashboard page when a channel needs attention. It is about the
 * capture workspace, not the screen being documented, so hide it with its own X. That only writes
 * localStorage in this browser; nothing changes on the server or the channel. Never "Fix".
 */
async function dismissHealth(waitMs = 1500) {
  const hide = page.getByRole("button", {
    name: /Hide until something changes|Sembunyikan sampai ada perubahan|Ẩn cho đến khi có thay đổi|ซ่อนจนกว่าจะมีการเปลี่ยนแปลง/i,
  });
  try {
    // The strip mounts after the workspace health check answers — seconds after first paint on a
    // cold dev server — so the first look waits for it; later looks only catch a late arrival.
    await hide.first().waitFor({ state: "visible", timeout: waitMs });
    await hide.first().click();
    await hide.first().waitFor({ state: "hidden", timeout: 5_000 });
  } catch {
    // No strip: the workspace has nothing that needs attention.
  }
}

/*
 * A capture workspace whose trial has ended (components/billing/subscription-banner.tsx) shows a
 * "Your subscription has ended" dialog and a red banner above every page. Like the health strip,
 * that is about the capture workspace, not the screen being documented: press "Later" (it only
 * writes localStorage) and hide the banner in this browser. Nothing changes on the server.
 */
async function dismissExpired(waitMs = 1500) {
  const later = page.getByRole("button", { name: /^(Later|Để sau|Nanti)$/i });
  try {
    await later.first().waitFor({ state: "visible", timeout: waitMs });
    await later.first().click();
    await later.first().waitFor({ state: "hidden", timeout: 5_000 });
  } catch {
    // No dialog: the workspace's plan is active, or it was dismissed earlier.
  }
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('[role="status"]')) {
      if (el.querySelector('a[href="/dashboard/settings/billing"]') && el.className.includes("rose")) el.style.display = "none";
    }
  });
}

// THE TOUR MOUNTS AFTER THE PAGE SETTLES, not with it. Dismissing immediately after login found
// nothing and every screenshot came back with a coach mark over the metric tiles; this waits for
// it to appear once, and the deferral then holds for the rest of the run.
if (needsShots) {
  await page.waitForTimeout(2500);
  await dismissTour(15_000);
}

let written = 0;
for (const locale of LOCALES) {
  // The whole dashboard follows this cookie — verified against the running app, where setting it
  // to `id` turned Calendar into "Kalender" and the sidebar into Indonesian. It is why capturing
  // three languages costs three page loads rather than three logins.
  // The guest guidebook has its own language cookie (lib/booking/i18n.ts), shared with the booking site.
  await context.addCookies([
    { name: "aircierge_locale", value: locale, url: BASE },
    { name: "aircierge_booking_locale", value: locale, url: BASE },
  ]);

  for (const shot of shots) {
    // `path` may be a function when the URL is not knowable up front — the rates grid lives under
    // a property id that differs per workspace, so the shot finds one rather than hardcoding it.
    const width = shot.width ?? 1440;
    await page.setViewportSize({ width, height: shot.viewportHeight ?? 900 });
    const path = typeof shot.path === "function" ? await shot.path(page) : shot.path;
    await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded" });
    await dismissTour();
    // Before the steps: hiding the strip moves the page up, which would shift anything a step
    // has already opened or dragged.
    if (!shot.guest) await dismissHealth(6000);

    /*
     * `steps` opens whatever the shot is actually about: a dialog, the command palette, a tab.
     * Declared rather than scripted so a shot stays one object you can read in ten seconds.
     */
    for (const step of shot.steps ?? []) {
      try {
        if (step.clearGuideSession) {
          // The verified-guest cookie is per sticker (santara_guide_<CODE>). The device cookie
          // (santara_guide_device) stays, so attempts keep counting against one phone.
          await context.clearCookies({ name: /^santara_guide_[0-9A-Z]{10}$/ });
          await page.reload({ waitUntil: "domcontentloaded" });
        } else if (step.fill) {
          const value = typeof step.fill.value === "string" ? step.fill.value : step.fill.value[locale];
          await page.locator(step.fill.css).first().fill(value, { timeout: 10_000 });
        } else if (step.waitGone) {
          await page.waitForFunction((css) => !document.querySelector(css), step.waitGone, { timeout: 120_000 });
        } else if (step.waitText) {
          await page.getByText(step.waitText).first().waitFor({ timeout: 60_000 });
        } else if (step.waitAnswer) {
          // The send button is disabled while Santi works and the input is empty after sending —
          // so "busy spinner gone" is the language-independent sign the answer has landed.
          await page.waitForFunction(
            () => !document.querySelector("form button[type='submit'] .animate-spin"),
            null,
            { timeout: 150_000 },
          );
        } else if (step.drag) {
          /*
           * A mouse sweep across the calendar grid: press on one night, move across the row,
           * release. The grid only starts a sweep on a real MOUSE pointerdown (touch scrolls), so
           * this has to be page.mouse, not a click. Rows are picked by position because room ids
           * differ per workspace; `from` counts bookable nights from today, so a past date is
           * never the anchor.
           */
          await page.locator("[data-sweep-cell]:not([disabled])").first().waitFor({ timeout: 60_000 });
          const cells = await page.locator("[data-sweep-cell]:not([disabled])").evaluateAll((els, row) => {
            const rows = [];
            for (const el of els) {
              const [room, index] = el.dataset.sweepCell.split(":");
              let r = rows.find((x) => x.room === room);
              if (!r) rows.push((r = { room, cells: [] }));
              const b = el.getBoundingClientRect();
              r.cells.push({ index: Number(index), x: b.x + b.width / 2, y: b.y + b.height / 2 });
            }
            return rows[row].cells.sort((a, b) => a.index - b.index);
          }, step.drag.row ?? 0);
          const first = cells[step.drag.from ?? 0];
          const last = cells[(step.drag.from ?? 0) + step.drag.nights - 1];
          await page.mouse.move(first.x, first.y);
          await page.mouse.down();
          await page.mouse.move(last.x, last.y, { steps: 12 });
          await page.mouse.up();
        } else if (step.hideForeignMembers) {
          /*
           * The demo workspace can pick up members who are not demo personas (a staff test
           * account was found on the roster). Anyone whose email is not on the demo domain is
           * removed from the page before the shutter, and the member count follows — a real
           * person's address must never reach the published docs.
           */
          await page.evaluate(() => {
            const email = /[\w.+-]+@[\w-]+(\.[\w-]+)+/;
            const leaves = [...document.querySelectorAll("main *")].filter(
              (el) => el.children.length === 0 && email.test(el.textContent ?? ""),
            );
            let removed = 0;
            for (const leaf of leaves) {
              if ((leaf.textContent ?? "").includes("@docs-demo.invalid")) continue;
              // Up to the row: the ancestor whose parent holds another member's email too.
              let row = leaf;
              while (row.parentElement && !leaves.some((o) => o !== leaf && row.parentElement.contains(o))) row = row.parentElement;
              row.remove();
              removed += 1;
            }
            if (!removed) return;
            for (const el of document.querySelectorAll("main *")) {
              if (el.children.length === 0 && /^\d+$/.test(el.textContent?.trim() ?? "") && el.parentElement?.textContent?.match(/Members|Anggota|Thành viên/)) {
                el.textContent = String(Number(el.textContent) - removed);
              }
            }
          });
        } else if (step.select) {
          await page.getByLabel(step.select.label).first().selectOption(step.select.value, { timeout: 10_000 });
        } else if (step.reload) {
          await page.reload({ waitUntil: "domcontentloaded" });
        } else if (step.press) {
          await page.keyboard.press(step.press);
        } else if (step.click) {
          const target = step.click.css
            ? page.locator(step.click.css).first()
            : step.click.role
              ? page.getByRole(step.click.role, { name: step.click.find }).first()
              : page.getByText(step.click.find).first();
          await target.click({ timeout: 10_000 });
        }
        await page.waitForTimeout(step.settle ?? 900);
      } catch {
        console.warn(`  ! ${shot.id}.${locale}: step ${JSON.stringify(step)} did not run`);
      }
    }

    try {
      await page.waitForSelector(shot.settle, { timeout: 20_000 });
      // These screens fetch after first paint. Waiting for the network to go quiet is what
      // separates a screenshot of the data from a screenshot of the skeletons — and unlike a
      // text selector it does not have to be translated three times.
      await page.waitForLoadState("networkidle", { timeout: 20_000 });
    } catch {
      console.warn(`  ! ${shot.id}.${locale}: still busy after 20s — capturing anyway`);
    }
    await dismissTour();
    await dismissHealth();
    // Charts and the brief animate in; a fixed beat after the data lands beats racing a
    // transition.
    await page.waitForTimeout(1200);
    await dismissHealth(300);
    await dismissExpired();

    /*
     * NEVER PHOTOGRAPH A SKELETON. "networkidle" is not "loaded": a cold `next dev` route, the
     * brief and the charts still show pulsing placeholder bars after the network goes quiet.
     * Wait until nothing on the page is pulsing, spinning or marked busy — then a beat for the
     * content to fade in.
     */
    try {
      await page.waitForFunction(
        () => !document.querySelector("main .animate-pulse, main .animate-spin, main [aria-busy='true'], main [data-loading='true']"),
        null,
        { timeout: 60_000 },
      );
      await page.waitForTimeout(800);
    } catch {
      console.warn(`  ! ${shot.id}.${locale}: still showing loading placeholders after 60s — check this shot`);
    }

    /*
     * BACK TO THE TOP BEFORE THE SHUTTER.
     *
     * dismissTour() clicks a button, and Playwright scrolls an element into view before clicking
     * it. `screenshot({clip})` measures from the top of the PAGE while `boundingBox()` reports
     * against the VIEWPORT, so any scroll at all puts every callout out by that many pixels —
     * which is exactly how the Connect Airbnb box ended up sitting below its button.
     */
    await page.evaluate(() => window.scrollTo(0, 0));
    // PARK THE POINTER. After a drag or a click the mouse still rests on the page, and a hover
    // card (a booking's details on the calendar) opens under it — it was in the Thai "Save all"
    // shot, covering the room column. A corner of the header hovers over nothing.
    await page.mouse.move(1, 1);
    await page.waitForTimeout(300);

    /*
     * NEVER PHOTOGRAPH AN ERROR PAGE.
     *
     * A shot whose URL is wrong still produces a perfectly sharp PNG — of "We couldn't find that
     * page" — and it lands in the docs looking deliberate. Caught exactly that way on the rates
     * grid, whose URL is resolved at runtime.
     */
    const broken = await page
      .getByText(/We couldn't find that page|Tidak menemukan halaman|Không tìm thấy trang|This guide is not available/i)
      .count();
    if (broken) {
      console.warn(`  x ${shot.id}.${locale}: landed on a not-found page — SKIPPED`);
      continue;
    }

    /*
     * `from` starts the frame at a section instead of the top of the page — the places list sits
     * below the fold on a phone.
     */
    const clipY = shot.from
      ? await page.locator(shot.from).first().evaluate((el) => Math.max(0, el.getBoundingClientRect().top + window.scrollY - 4))
      : 0;
    // Local captures run against `next dev`, whose floating dev-tools badge would otherwise sit in
    // the corner of every picture.
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    const file = `${OUT}${shot.id}.${locale}.png`;
    await page.screenshot({
      path: file,
      clip: { x: 0, y: clipY, width, height: shot.height },
      // A clip below the fold is only allowed against the full page.
      fullPage: clipY > 0,
    });
    // The page serves the .webp (scripts/build-screens.mjs); drop the stale one so the next
    // dev/build run re-encodes this capture.
    rmSync(file.replace(/\.png$/, ".webp"), { force: true });
    // A shot that no longer has callouts must not keep its old boxes: the page draws whatever
    // .json sits beside the image (pricing kept "Copy before you can edit" after the Rules tab went).
    if (!shot.callouts?.length) rmSync(file.replace(/\.png$/, ".json"), { force: true });

    /*
     * The callouts, MEASURED rather than guessed.
     *
     * Each one names an element; Playwright reads its bounding box out of the page that was just
     * photographed, and the box is written next to the PNG in the SAME coordinate space as the
     * screenshot clip. src/lib/rehype-figures.ts draws them over the image at render time.
     *
     * Doing it this way rather than drawing on the pixels buys three things: the annotation
     * survives a recapture, the label is translated like any other string instead of being baked
     * into an image, and a box can never quietly drift off its target — if the element is gone,
     * the box is gone too and the warning below says so.
     */
    if (shot.callouts?.length) {
      const boxes = [];
      // Belt and braces: whatever the scroll position turns out to be, boxes are recorded in the
      // screenshot's own coordinate space rather than the viewport's.
      const scroll = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }));
      for (const callout of shot.callouts) {
        // `css` for elements with no useful accessible name — a styled <select> whose label is
        // its current value reads as "Unassigned", which matches three other things on the page.
        const locator = callout.css
          ? page.locator(callout.css).first()
          : callout.role
            ? page.getByRole(callout.role, { name: callout.find }).first()
            : page.getByText(callout.find).first();

        let box = null;
        try {
          box = callout.up
            ? // `up` measures an ANCESTOR rather than the element itself. Text is the only
              // dependable way to find a card — "To clean today" is the tile's caption — but
              // boxing the caption boxes three words and leaves out the number above them, which
              // is the part the label is talking about. Walking up n levels gets the whole card.
              await locator.evaluate((el, up) => {
                let node = el;
                for (let i = 0; i < up && node.parentElement; i += 1) node = node.parentElement;
                const r = node.getBoundingClientRect();
                return { x: r.x, y: r.y, width: r.width, height: r.height };
              }, callout.up)
            : await locator.boundingBox({ timeout: 4_000 });
        } catch {
          // Not on this screen in this language — fall through to the warning.
        }
        if (!box) {
          console.warn(`  ! ${shot.id}.${locale}: callout "${callout.label.en}" found no element`);
          continue;
        }
        // `grow` widens the box to take in the block a heading introduces — a rule about a table
        // wants the table in the box, not just its title.
        const pad = 6;
        const grow = callout.grow ?? 0;
        /*
         * `expand` is the escape hatch, in pixels per edge.
         *
         * It is here because DOM ancestry does not always have a level that means "the card":
         * on the cleaning board the caption's parent is the caption block and its grandparent is
         * the whole three-tile row, with nothing in between. Rather than pick the wrong one, name
         * the nudge — it is visible in the config and it is checked by eye once.
         */
        const grew = callout.expand ?? {};
        boxes.push({
          x: Math.max(0, box.x + scroll.x - pad - (grew.left ?? 0)),
          y: Math.max(0, box.y + scroll.y - clipY - pad - (grew.top ?? 0)),
          width: box.width + pad * 2 + (grew.left ?? 0) + (grew.right ?? 0),
          // A grow of 1 is "this row", 2 is "this section" — expressed in multiples of the
          // element's own height so it scales with the type rather than with a magic pixel count.
          height: box.height * (1 + grow * 4) + pad * 2 + (grew.top ?? 0) + (grew.bottom ?? 0),
          label: callout.label[locale] ?? callout.label.en,
          side: callout.side ?? "right",
        });
      }
      if (boxes.length) {
        writeFileSync(
          `${OUT}${shot.id}.${locale}.json`,
          `${JSON.stringify({ width, height: shot.height, boxes }, null, 2)}\n`,
        );
      }
    }

    written += 1;
    console.log(`  ✓ ${shot.id}.${locale}.png — ${shot.note}`);
  }
}

await browser.close();

/*
 * BUST THE CONTENT CACHE.
 *
 * Astro 5 caches each markdown file's RENDERED html in .astro/data-store.json, keyed by that
 * file's own contents. The callout boxes are read at render time from the .json this script
 * writes, so new coordinates inside an unchanged .md are invisible to the cache: the build
 * happily redraws yesterday's boxes on today's screenshot, which is worse than no boxes at all.
 * scripts/build-diagrams.mjs carries the same line for the same reason.
 */
for (const store of [
  fileURLToPath(new URL("../.astro/data-store.json", import.meta.url)),
  fileURLToPath(new URL("../node_modules/.astro/data-store.json", import.meta.url)),
]) {
  rmSync(store, { force: true });
}

console.log(`\n  ${written} screenshot(s) written to public/screens/ — content cache cleared\n`);
