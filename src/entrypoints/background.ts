export default defineBackground(() => {
  console.log('Hello from Watch Better background!', { id: browser.runtime.id });
});