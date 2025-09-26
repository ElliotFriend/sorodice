// Make everything front-end only. No server rendering, please.
// I don't know why the stellar-wallets-kit doesn't like to play with Svelte, or
// Vite, or the combination, or whatever else. But, in any case enabling SSR
// throws errors about missing exports, CSM modules, and other weirdness.
// :shrug:
export const ssr = false;
