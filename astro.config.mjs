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
        'An AI go-to-market agency for Claude Code, Cowork, claude.ai and Codex: a lead and 12 specialist agents with 29 skills, from company formation through launch.',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/blakebauman/vital' }],
      editLink: { baseUrl: 'https://github.com/blakebauman/vital-docs/edit/main/' },
      lastUpdated: true,
      // Prose lives at src/content/ (see content.config.ts). Without this Starlight skips its
      // Markdown transforms (asides, heading anchors) for files outside src/content/docs/.
      markdown: { processedDirs: ['./src/content'] },
      expressiveCode: {
        themes: ['github-dark-dimmed', 'github-light'],
        // Example requests are long prose lines: wrap them instead of scrolling sideways.
        defaultProps: { frame: 'code', wrap: true },
        styleOverrides: {
          borderColor: 'var(--vt-border)',
          borderRadius: 'calc(var(--vt-radius) * 0.8)',
          codeBackground: 'var(--vt-card)',
          codeFontFamily: 'var(--sl-font-mono)',
          codeFontSize: '0.8125rem',
          uiFontFamily: 'var(--sl-font)',
          frames: {
            editorBackground: 'var(--vt-card)',
            editorActiveTabBackground: 'var(--vt-card)',
            editorTabBarBackground: 'var(--vt-muted)',
            editorTabBarBorderBottomColor: 'var(--vt-border)',
            terminalBackground: 'var(--vt-card)',
            terminalTitlebarBackground: 'var(--vt-muted)',
            terminalTitlebarBorderBottomColor: 'var(--vt-border)',
            frameBoxShadowCssValue: 'none',
            inlineButtonBorder: 'var(--vt-border)',
          },
        },
      },
      components: {
        // Match the system unless Light or Dark is chosen.
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        // The title with the page's description muted under it.
        PageTitle: './src/components/PageTitle.astro',
        // The table of contents on a rail, the current entry's stretch in ink.
        TableOfContents: './src/components/TableOfContents.astro',
        // The header's one action, before the GitHub icon.
        SocialIcons: './src/components/SocialIcons.astro',
      },
      // Fonts are self-hosted: the site fetches nothing from a third party.
      customCss: [
        '@fontsource-variable/inter/wght.css',
        '@fontsource/ibm-plex-mono/400.css',
        '@fontsource/ibm-plex-mono/600.css',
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
            { label: 'Your first engagement', slug: 'start/first-engagement' },
            { label: 'Asking for work', slug: 'start/asking' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'How an engagement runs', slug: 'guides/engagement' },
            { label: 'Worked examples', slug: 'guides/examples' },
            { label: 'The .vital workspace', slug: 'guides/workspace' },
            { label: 'Client segments', slug: 'guides/segments' },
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
