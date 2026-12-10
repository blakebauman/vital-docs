// The Vital docs: Starlight over MDX in src/content/, built to static files and served by a
// Workers static-assets Worker (wrangler.jsonc).
import starlight from '@astrojs/starlight';
import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
  site: 'https://vital.rocks',
  trailingSlash: 'always',
  // No image transforms: the default service needs `sharp`, a native dependency the site doesn't
  // otherwise need.
  image: { service: passthroughImageService() },
  integrations: [
    starlight({
      title: 'Vital',
      logo: { light: './src/assets/mark-light.svg', dark: './src/assets/mark-dark.svg' },
      description:
        'The go-to-market toolkit for your AI coding agent, in Claude Code, Cowork, claude.ai and Codex: a lead and 12 specialist agents with 29 skills, from company formation through launch.',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/blakebauman/vital' }],
      editLink: { baseUrl: 'https://github.com/blakebauman/vital-docs/edit/main/' },
      lastUpdated: true,
      // Fills in the last-updated dates a build misses because pages live outside src/content/docs/.
      routeMiddleware: './src/routeData.ts',
      // Prose lives at src/content/ (see content.config.ts). Without this Starlight skips its
      // Markdown transforms (asides, heading anchors) for files outside src/content/docs/.
      markdown: { processedDirs: ['./src/content'] },
      expressiveCode: {
        // github-dark, not dimmed: plain text is near-white, so commands read at ink level.
        themes: ['github-dark', 'github-light'],
        // Example requests are long prose lines: wrap them instead of scrolling sideways, and indent the
        // wrapped part so one command never reads as two.
        defaultProps: { frame: 'code', wrap: true, hangingIndent: 2 },
        styleOverrides: {
          borderColor: 'var(--vt-border)',
          // Expressive Code adds the border width to the radius; take it back so panels render at 8px.
          borderRadius: 'calc(var(--vt-radius) - 1px)',
          codeBackground: 'var(--vt-card)',
          codeSelectionBackground: 'color-mix(in oklch, var(--vt-brand) 24%, transparent)',
          focusBorder: 'var(--vt-ring)',
          codeFontFamily: 'var(--sl-font-mono)',
          codeFontSize: '0.8125rem',
          uiFontFamily: 'var(--sl-font)',
          frames: {
            editorBackground: 'var(--vt-card)',
            editorActiveTabBackground: 'var(--vt-card)',
            editorTabBarBackground: 'var(--vt-card)',
            editorTabBarBorderBottomColor: 'var(--vt-border)',
            terminalBackground: 'var(--vt-card)',
            terminalTitlebarBackground: 'var(--vt-card)',
            terminalTitlebarBorderBottomColor: 'var(--vt-border)',
            frameBoxShadowCssValue: 'none',
            inlineButtonBorder: 'var(--vt-border)',
            tooltipSuccessBackground: 'var(--vt-ok)',
            tooltipSuccessForeground: 'var(--vt-background)',
          },
        },
      },
      components: {
        // Match the system unless Light or Dark is chosen.
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        // The wordmark as a label chip: the pulse mark and "Vital", ink in light and outlined in dark.
        SiteTitle: './src/components/SiteTitle.astro',
        // The title with the page's description muted under it.
        PageTitle: './src/components/PageTitle.astro',
        // The table of contents on a rail, the current entry's stretch in teal.
        TableOfContents: './src/components/TableOfContents.astro',
        // The header's one action, before the GitHub icon.
        SocialIcons: './src/components/SocialIcons.astro',
      },
      // Fonts are self-hosted: the site fetches nothing from a third party.
      customCss: [
        '@fontsource-variable/host-grotesk/wght.css',
        '@fontsource-variable/geist-mono/wght.css',
        './src/styles/theme.css',
        './src/styles/brand.css',
      ],
      head: [{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' } }],
      // Explicit sidebar: autogenerate expects src/content/docs/. A new page is invisible until it
      // is listed here. Starlight's previous and next links follow this order.
      sidebar: [
        {
          label: 'Start',
          items: [
            { label: 'Introduction', slug: 'start/introduction' },
            { label: 'Install', slug: 'start/install' },
            { label: 'Your first launch', slug: 'start/first-launch' },
            { label: 'Asking for work', slug: 'start/asking' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'How a launch runs', slug: 'guides/how-it-works' },
            { label: 'Worked examples', slug: 'guides/examples' },
            { label: 'The .vital workspace', slug: 'guides/workspace' },
            { label: 'Segments', slug: 'guides/segments' },
            { label: 'When Vital pushes back', slug: 'guides/pushback' },
            { label: 'Connectors and companions', slug: 'guides/connectors' },
            { label: 'Host support', slug: 'guides/hosts' },
            { label: 'Troubleshooting', slug: 'guides/troubleshooting' },
          ],
        },
        {
          label: 'Disciplines',
          items: [
            { label: 'Strategy', slug: 'disciplines/strategy' },
            { label: 'Brand and messaging', slug: 'disciplines/brand' },
            { label: 'Design assets', slug: 'disciplines/design' },
            { label: 'Site design', slug: 'disciplines/site-design' },
            { label: 'Go-to-market and pricing', slug: 'disciplines/gtm' },
            { label: 'Sales and partnerships', slug: 'disciplines/sales' },
            { label: 'Marketing and community', slug: 'disciplines/marketing' },
            { label: 'Press and analysts', slug: 'disciplines/press' },
            { label: 'Measurement', slug: 'disciplines/measurement' },
            { label: 'Capital', slug: 'disciplines/capital' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Entry points', slug: 'reference/entry-points' },
            { label: 'Agents', slug: 'reference/agents' },
            { label: 'Skills', slug: 'reference/skills' },
          ],
        },
        {
          label: 'Project',
          items: [
            { label: 'What Vital runs', slug: 'project/boundaries' },
            { label: 'Releases and support', slug: 'project/releases' },
          ],
        },
      ],
    }),
  ],
});
