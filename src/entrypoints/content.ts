
export default defineContentScript({
  matches: ['*://*.youtube.com/*'],
  main() {
    let currentChannel: string | null = null;
    let currentVideoElement: HTMLVideoElement | null = null;
    let isMusicContent = false;

    function detectChannel(): string | null {
      const channelLink = document.querySelector('#owner #channel-name a') as HTMLAnchorElement;
      if (channelLink?.href) {
        const match = channelLink.href.match(/\/(@[^\/]+|channel\/[^\/]+|c\/[^\/]+)/);
        return match ? match[1] : null;
      }
      return null;
    }

    function detectMusicContent(): boolean {
      const categoryChips = document.querySelectorAll('yt-chip-cloud-chip-renderer');
      for (const chip of categoryChips) {
        if (chip.textContent?.toLowerCase().includes('music')) {
          return true;
        }
      }

      const title = document.querySelector('h1.ytd-video-primary-info-renderer')?.textContent?.toLowerCase() || '';
      const musicKeywords = ['official music video', 'official video', 'music video', 'mv', 'audio', 'lyrics'];
      if (musicKeywords.some(keyword => title.includes(keyword))) {
        return true;
      }

      const channelName = document.querySelector('#owner #channel-name')?.textContent?.toLowerCase() || '';
      if (channelName.includes('vevo') || channelName.includes('music')) {
        return true;
      }

      return false;
    }

    async function getChannelSpeed(channel: string): Promise<number> {
      const storage = await browser.storage.local.get(['channelSpeeds']);
      const channelSpeeds = storage.channelSpeeds || {};
      return channelSpeeds[channel] || 1.0;
    }

    async function applyPlaybackSpeed() {
      const video = document.querySelector('video') as HTMLVideoElement;
      if (!video) return;

      currentVideoElement = video;
      const channel = detectChannel();

      if (channel && channel !== currentChannel) {
        currentChannel = channel;
        isMusicContent = detectMusicContent();

        if (isMusicContent) {
          video.playbackRate = 1.0;
        } else {
          const speed = await getChannelSpeed(channel);
          video.playbackRate = speed;
        }
      }
    }

    const observer = new MutationObserver(() => {
      applyPlaybackSpeed();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    document.addEventListener('yt-navigate-finish', () => {
      setTimeout(applyPlaybackSpeed, 1000);
    });

    applyPlaybackSpeed();
  },
});
