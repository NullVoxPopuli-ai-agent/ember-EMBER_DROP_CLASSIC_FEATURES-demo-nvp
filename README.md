# ember-EMBER_DROP_CLASSIC_FEATURES-demo-nvp

A minimal [ember.nvp](https://github.com/NullVoxPopuli/ember.nvp) app with the `UNSTABLE_EMBER_DROP_CLASSIC_FEATURES` build flag on.

```bash
pnpm install
pnpm start
```

The page shows "classic features dropped". To see "classic features present", remove the line from `.env` and restart.

## How the flag is set

`vite.config.mjs` adds the `UNSTABLE_EMBER_` prefix, so Vite puts matching variables on `import.meta.env`:

```js
envPrefix: ['VITE_', 'UNSTABLE_EMBER_'],
```

`.env` sets the value:

```
UNSTABLE_EMBER_DROP_CLASSIC_FEATURES=true
```

A shell variable works too: `UNSTABLE_EMBER_DROP_CLASSIC_FEATURES=true pnpm build`. Do not set the flag to `false`. Every non-empty value, the string `"false"` too, turns the flag on.

## Files

- `app/flag-probe.js` checks whether `computed` from `@ember/object` is `undefined`. The application template shows the result in `#flag-state`.
- The renamed flag is not in a published `ember-source` yet. `ember-source.tgz` is packed from ember.js `main` at 14dd9dd6b0, and a `pnpm.overrides` entry in `package.json` installs it.

Generated with `pnpm dlx ember.nvp@3.3.1 --name nvp-app --type app`.
