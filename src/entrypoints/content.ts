export default defineContentScript({
  matches: ['*://*.youtube.com/*'],
  main() {
    console.log('Hello from Watch Better content script!');
  },
});