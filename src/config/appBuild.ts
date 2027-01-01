/**
 * Whether this build is the mobile app rather than the website.
 *
 * The app ships the same pages inside the phone, with what only makes sense
 * on the website taken out: the AdSense loader (Google does not allow
 * AdSense inside a software application), the analytics, the listing badges
 * and the structured data. `scripts/build-app.ts` sets the variable; the
 * website build never does.
 *
 * The optional chaining is for Node's test runner, where `import.meta.env`
 * does not exist.
 */
export const IS_APP: boolean = import.meta.env?.PUBLIC_APP_BUILD === '1';
