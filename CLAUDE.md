# watch-better

WXT + SolidJS browser extension

## Commands
- `pnpm dev` / `pnpm dev:firefox` - dev server
- `pnpm build` / `pnpm build:firefox` - production build
- `pnpm zip` / `pnpm zip:firefox` - package extension
- `pnpm compile` - typecheck

## Structure
- `src/` - All source code
  - `entrypoints/` - background.ts, content.ts, popup/
  - `assets/` - Static assets
- `wxt.config.ts` - WXT config with srcDir: './src'

## Notes
- Use pnpm only
- Check GPG before commits: `echo | gpg -s`
- Test in Chrome & Firefox
- **Update CLAUDE.md proactively** when discovering new project info
- Keep CLAUDE.md concise to minimize tokens