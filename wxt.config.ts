import { defineConfig } from 'wxt';
import { pigment } from '@pigment-css/vite-plugin';

// See https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: './src',
  modules: ['@wxt-dev/module-solid'],
  manifest: {
    name: 'Watch Better',
    description:
      'Per-channel playback speed for YouTube with smart music detection',
    permissions: ['storage', 'tabs', 'scripting'],
    content_scripts: [
      {
        matches: ['*://*.youtube.com/*'],
        js: ['content-scripts/content.js'],
        run_at: 'document_idle',
      },
    ],
    web_accessible_resources: [
      {
        resources: ['watch-better__inject-youtube.js'],
        matches: ['*://*.youtube.com/*'],
      },
    ],
    externally_connectable: {
      matches: ['*://*.youtube.com/*'],
    },
  },
  vite: () => ({
    plugins: [
      pigment({
        theme: {
          colors: {
            primary: '#1976d2',
            secondary: '#dc004e',
            background: '#ffffff',
            surface: '#f5f5f5',
            text: {
              primary: '#000000',
              secondary: '#666666',
            },
            error: '#ff4444',
          },
          spacing: {
            xs: '4px',
            sm: '8px',
            md: '16px',
            lg: '24px',
            xl: '32px',
          },
          typography: {
            fontSize: {
              small: '11px',
              body: '12px',
              subtitle: '14px',
              title: '18px',
            },
          },
          borderRadius: {
            small: '2px',
            medium: '4px',
            large: '8px',
          },
        },
      }),
    ],
  }),
});
