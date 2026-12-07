# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> Settings show localized unavailable states for providers not configured here
- Location: e2e/full-system-exploratory.spec.ts:2171:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('region', { name: 'LINE notifications', exact: true })
Expected substring: "The LINE official account is not ready yet. Contact the administrator."
Received string:    "LINE notificationsGet notified about overdue tasks and completed goalsNot connectedConnect LINELINE messaging is not connected yet, so messages cannot be sent."
Timeout: 10000ms

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for getByRole('region', { name: 'LINE notifications', exact: true })
    24 × locator resolved to <section aria-label="LINE notifications" class="min-w-0 rounded-xl border border-border bg-bg-surface p-4 shadow-xs">…</section>
       - unexpected value "LINE notificationsGet notified about overdue tasks and completed goalsNot connectedConnect LINELINE messaging is not connected yet, so messages cannot be sent."

```

```yaml
- region "LINE notifications":
  - heading "LINE notifications" [level=2]
  - paragraph: Get notified about overdue tasks and completed goals
  - text: Not connected
  - button "Connect LINE"
  - paragraph: LINE messaging is not connected yet, so messages cannot be sent.
```

# Test source

```ts
  2109 |           await setLocale(page.context(), locale);
  2110 |           await page.setViewportSize(viewport);
  2111 |           await page.goto("/settings");
  2112 |           const languageGroup = page.getByRole("group", {
  2113 |             name: copy.settings.languageGroup,
  2114 |             exact: true,
  2115 |           });
  2116 |           await languageGroup
  2117 |             .getByRole("button", {
  2118 |               name: targetLocale === "th" ? copy.settings.thai : copy.settings.english,
  2119 |               exact: true,
  2120 |             })
  2121 |             .click();
  2122 |           await expect(
  2123 |             page.getByRole("heading", { name: targetCopy.settings.languageHeading, exact: true }),
  2124 |           ).toBeVisible();
  2125 |           await expect(
  2126 |             page.getByText(
  2127 |               targetCopy.settings[targetLocale === "th" ? "previewThai" : "previewEnglish"],
  2128 |               { exact: true },
  2129 |             ),
  2130 |           ).toBeVisible();
  2131 | 
  2132 |           await page.reload();
  2133 |           await expect(
  2134 |             page.getByRole("heading", { name: targetCopy.settings.languageHeading, exact: true }),
  2135 |           ).toBeVisible();
  2136 |           const activeGroup = page.getByRole("group", {
  2137 |             name: targetCopy.settings.languageGroup,
  2138 |             exact: true,
  2139 |           });
  2140 |           await expect(
  2141 |             activeGroup.getByRole("button", {
  2142 |               name: targetLocale === "th" ? targetCopy.settings.thai : targetCopy.settings.english,
  2143 |               exact: true,
  2144 |             }),
  2145 |           ).toHaveAttribute("aria-pressed", "true");
  2146 |           exercised.push({
  2147 |             locale,
  2148 |             viewport: viewport.width,
  2149 |             route: "/settings",
  2150 |             control: "switch language and region UI",
  2151 |             result: "localized settings preview changed and the selected language survived reload",
  2152 |           });
  2153 |         }
  2154 |       }
  2155 |       expect(pageErrors).toEqual([]);
  2156 |     } finally {
  2157 |       page.off("pageerror", onPageError);
  2158 |       try {
  2159 |         await writeExerciseLedger(
  2160 |           "control-exercise-ledger-settings-language.json",
  2161 |           testInfo.project.name,
  2162 |           exercised,
  2163 |           pageErrors,
  2164 |         );
  2165 |       } finally {
  2166 |         await cleanupFixture(fixture);
  2167 |       }
  2168 |     }
  2169 |   });
  2170 | 
  2171 |   test("Settings show localized unavailable states for providers not configured here", async ({
  2172 |     page,
  2173 |   }, testInfo) => {
  2174 |     test.skip(
  2175 |       testInfo.project.name !== "desktop-chrome",
  2176 |       "Responsive provider states run once in desktop Chrome.",
  2177 |     );
  2178 |     test.setTimeout(5 * 60_000);
  2179 | 
  2180 |     const fixture = await createFixture(page);
  2181 |     const exercised: ExercisedControl[] = [];
  2182 |     const pageErrors: string[] = [];
  2183 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  2184 |     page.on("pageerror", onPageError);
  2185 | 
  2186 |     try {
  2187 |       for (const locale of ["en", "th"] as const) {
  2188 |         const copy = interactionCopy[locale];
  2189 |         await setLocale(page.context(), locale);
  2190 |         for (const width of [1440, 768, 390, 360]) {
  2191 |           await page.setViewportSize({ width, height: width < 400 ? 844 : 960 });
  2192 |           await page.goto("/settings?calendar=not-configured");
  2193 |           await expect(
  2194 |             page.getByRole("status").filter({ hasText: copy.settings.calendarNotice }),
  2195 |           ).toHaveText(copy.settings.calendarNotice);
  2196 |           for (const [provider, connectName] of [
  2197 |             [copy.settings.googleCalendar, copy.settings.connectGoogle],
  2198 |             [copy.settings.outlookCalendar, copy.settings.connectOutlook],
  2199 |           ] as const) {
  2200 |             const section = page.getByRole("region", { name: provider, exact: true });
  2201 |             const connectButton = section.getByRole("button", { name: connectName, exact: true });
  2202 |             await expect(connectButton).toBeDisabled();
  2203 |             await expect(
  2204 |               page.getByText(copy.settings.providerUnavailable(provider), { exact: true }),
  2205 |             ).toBeAttached();
  2206 |           }
  2207 |           await expect(
  2208 |             page.getByRole("region", { name: copy.settings.lineTitle, exact: true }),
> 2209 |           ).toContainText(copy.settings.lineNotConfigured);
       |             ^ Error: expect(locator).toContainText(expected) failed
  2210 |           exercised.push({
  2211 |             locale,
  2212 |             viewport: width,
  2213 |             route: "/settings?calendar=not-configured",
  2214 |             control: "read unavailable calendar and LINE provider states",
  2215 |             result:
  2216 |               "localized unavailable notice rendered and Google/Outlook connect actions remained disabled",
  2217 |           });
  2218 |         }
  2219 |       }
  2220 |       expect(pageErrors).toEqual([]);
  2221 |     } finally {
  2222 |       page.off("pageerror", onPageError);
  2223 |       try {
  2224 |         await writeExerciseLedger(
  2225 |           "control-exercise-ledger-settings-provider-availability.json",
  2226 |           testInfo.project.name,
  2227 |           exercised,
  2228 |           pageErrors,
  2229 |         );
  2230 |       } finally {
  2231 |         await cleanupFixture(fixture);
  2232 |       }
  2233 |     }
  2234 |   });
  2235 | 
  2236 |   test("Settings sign-out returns the synthetic account to login", async ({ page }, testInfo) => {
  2237 |     test.skip(testInfo.project.name !== "desktop-chrome", "Sign-out runs once in desktop Chrome.");
  2238 |     test.setTimeout(3 * 60_000);
  2239 | 
  2240 |     const fixture = await createFixture(page);
  2241 |     const exercised: ExercisedControl[] = [];
  2242 |     const pageErrors: string[] = [];
  2243 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  2244 |     page.on("pageerror", onPageError);
  2245 | 
  2246 |     try {
  2247 |       const locale = "en" as const;
  2248 |       const copy = interactionCopy[locale];
  2249 |       await setLocale(page.context(), locale);
  2250 |       await page.setViewportSize({ width: 1440, height: 960 });
  2251 |       await page.goto("/settings");
  2252 |       await page.getByRole("button", { name: copy.settings.signOut, exact: true }).click();
  2253 |       await expect(page).toHaveURL(/\/login(?:\?|$)/);
  2254 |       await expect(page.getByRole("heading", { name: "Sign in", exact: true })).toBeVisible();
  2255 |       exercised.push({
  2256 |         locale,
  2257 |         viewport: 1440,
  2258 |         route: "/settings → /login",
  2259 |         control: "sign out from Settings",
  2260 |         result: "the synthetic account session ended and login rendered",
  2261 |       });
  2262 |       expect(pageErrors).toEqual([]);
  2263 |     } finally {
  2264 |       page.off("pageerror", onPageError);
  2265 |       try {
  2266 |         await writeExerciseLedger(
  2267 |           "control-exercise-ledger-settings-signout.json",
  2268 |           testInfo.project.name,
  2269 |           exercised,
  2270 |           pageErrors,
  2271 |         );
  2272 |       } finally {
  2273 |         await cleanupFixture(fixture);
  2274 |       }
  2275 |     }
  2276 |   });
  2277 | 
  2278 |   test("Shell controls open and close menus and responsive navigation groups", async ({
  2279 |     page,
  2280 |   }, testInfo) => {
  2281 |     test.skip(
  2282 |       testInfo.project.name !== "desktop-chrome",
  2283 |       "Shell controls run once in desktop Chrome.",
  2284 |     );
  2285 |     test.setTimeout(5 * 60_000);
  2286 | 
  2287 |     const fixture = await createFixture(page);
  2288 |     const exercised: ExercisedControl[] = [];
  2289 |     const pageErrors: string[] = [];
  2290 |     const onPageError = (error: Error) => pageErrors.push(error.message);
  2291 |     page.on("pageerror", onPageError);
  2292 | 
  2293 |     try {
  2294 |       const groupLabels: Record<Locale, string[]> = {
  2295 |         en: ["Workspace", "Plan", "Calendar", "Routine", "Insights"],
  2296 |         th: ["พื้นที่ทำงาน", "แผน", "ปฏิทิน", "กิจวัตร", "วิเคราะห์"],
  2297 |       };
  2298 |       for (const locale of ["en", "th"] as const) {
  2299 |         const copy = interactionCopy[locale];
  2300 |         await setLocale(page.context(), locale);
  2301 |         for (const viewport of viewports) {
  2302 |           await page.setViewportSize(viewport);
  2303 |           await page.goto("/today");
  2304 | 
  2305 |           const header = page.locator("header");
  2306 |           const userMenu = header.getByRole("button", { name: copy.a11y.userMenu, exact: true });
  2307 |           await userMenu.click();
  2308 |           await expect(
  2309 |             page.getByRole("menuitem", { name: copy.settings.signOut, exact: true }),
```