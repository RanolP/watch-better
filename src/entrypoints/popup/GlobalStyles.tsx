import { css } from '@pigment-css/react';

// Apply global styles
export const globalStyles = css`
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :global(:root) {
    font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    line-height: 1.5;
    font-weight: 400;

    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-text-size-adjust: 100%;
  }

  :global(body) {
    margin: 0;
    background: #ffffff;
    color: #000000;
    min-width: 350px;
    min-height: 400px;
  }

  :global(#root) {
    width: 100%;
    height: 100%;
  }

  :global(button) {
    font-family: inherit;
    font-size: inherit;
  }

  :global(input) {
    font-family: inherit;
    font-size: inherit;
  }

  /* Custom scrollbar styles */
  :global(::-webkit-scrollbar) {
    width: 8px;
    height: 8px;
  }

  :global(::-webkit-scrollbar-track) {
    background: #f5f5f5;
  }

  :global(::-webkit-scrollbar-thumb) {
    background: #666666;
    border-radius: 4px;
  }

  :global(::-webkit-scrollbar-thumb:hover) {
    background: #000000;
  }
`;

export default function GlobalStyles() {
  return <style>{globalStyles}</style>;
}