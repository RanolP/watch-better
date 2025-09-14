/// <reference types="../../.wxt/wxt.d.ts" />

export default defineBackground(() => {
  console.log('Hello from Watch Better background!', { id: browser.runtime.id });
});