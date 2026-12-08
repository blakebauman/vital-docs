# Vital docs

The source of [vital.rocks](https://vital.rocks), the documentation for
[Vital](https://github.com/blakebauman/vital). It is a [Starlight](https://starlight.astro.build)
site built to static files and served by a Cloudflare Workers static-assets Worker.

## Develop

Requires Node 24.13 or later (see `.nvmrc`) and the pnpm version in `package.json`.

```sh
pnpm install
pnpm dev           # http://localhost:4321
pnpm build         # writes dist/ and fails on a broken internal link
pnpm preview       # serves dist/ through wrangler dev, with _headers applied
pnpm check-types
pnpm lint          # pnpm format applies fixes
```

Pages are Markdown and MDX under `src/content/`. A new page appears only once it is listed in the
`sidebar` in `astro.config.mjs`. Content follows the plugin in the Vital repository; when the
plugin changes, change the page that describes it.

## Deploy

`wrangler.jsonc` configures the Worker. It holds no account ID or secret, so it is committed:

- The account comes from `CLOUDFLARE_ACCOUNT_ID`, or from `wrangler login` on your machine.
- A deploy authenticates with `CLOUDFLARE_API_TOKEN`, a token with the **Workers Scripts: Edit**
  permission on the account and **Workers Routes: Edit** on the `vital.rocks` zone.
- The Worker is served only at the custom domain in `routes`; `workers.dev` and preview URLs are off.

Pushes to `main` deploy through `.github/workflows/deploy.yml`, which runs in the `production`
GitHub environment and reads `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from that
environment's secrets. To deploy by hand:

```sh
CLOUDFLARE_ACCOUNT_ID=... pnpm run deploy
```

To deploy a fork, change the `routes` pattern in `wrangler.jsonc` to a domain on your own account.

Response headers, including caching and security headers, are set in `public/_headers`.

## License

MIT
