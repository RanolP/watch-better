import { YouTubeChannel } from '@/entrypoints/watch-better__inject-youtube/youtube/types';

export const createChannelPlaybackRateStorage = (channel: YouTubeChannel) => {
  const key = `sync:watch-better:channel-playback-rate:${channel.id}` as const;

  return {
    get: async () => {
      const raw = await storage.getItem(key);
      if (raw == null) {
        return null;
      }
      const got = Number(raw);
      return Number.isFinite(got) ? got : null;
    },
    set: (rate: number) => storage.setItem(key, rate),
    delete: () => storage.removeItem(key),
  };
};
