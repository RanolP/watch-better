
interface ChannelSpeedData {
  channelSpeeds: Record<string, number>;
  defaultSpeed: number;
}

export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(async () => {
    const storage = await browser.storage.local.get(['channelSpeeds', 'defaultSpeed']);
    if (!storage.channelSpeeds) {
      await browser.storage.local.set({
        channelSpeeds: {},
        defaultSpeed: 1.0
      });
    }
  });

  browser.runtime.onMessage.addListener(async (request, sender, sendResponse) => {
    if (request.type === 'getChannelSpeed') {
      const storage = await browser.storage.local.get(['channelSpeeds']);
      const channelSpeeds = storage.channelSpeeds || {};
      return channelSpeeds[request.channel] || 1.0;
    }

    if (request.type === 'setChannelSpeed') {
      const storage = await browser.storage.local.get(['channelSpeeds']);
      const channelSpeeds = storage.channelSpeeds || {};
      channelSpeeds[request.channel] = request.speed;
      await browser.storage.local.set({ channelSpeeds });
      return true;
    }

    if (request.type === 'removeChannelSpeed') {
      const storage = await browser.storage.local.get(['channelSpeeds']);
      const channelSpeeds = storage.channelSpeeds || {};
      delete channelSpeeds[request.channel];
      await browser.storage.local.set({ channelSpeeds });
      return true;
    }
  });
});
