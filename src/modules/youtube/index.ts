import { sequentially } from '@/lib/util';
import { getLogger } from '@logtape/logtape';
import { YouTubeChannelPlaybackRateModule } from './channel-playback-rate';
import { YouTubeApi } from './api';

const logger = getLogger(['watch-better', 'youtube']);

export const YouTubeModule = {
  async init() {
    logger.debug('Initializing YouTube module...');

    await injectScript('/watch-better__inject-youtube.js', { keepInDom: true });

    const youtube = document.querySelector<HTMLScriptElement>(
      'script[src*="watch-better__inject-youtube.js"]',
    );

    if (!youtube) {
      logger.error('Failed to find YouTube API messenger');
      return;
    }

    logger.debug('Waiting for YouTube API to be ready...');
    const api = new YouTubeApi(youtube);
    await api.ready;
    logger.debug('YouTube API ready');

    return sequentially([
      await YouTubeChannelPlaybackRateModule.init(api),
      () => {
        api.close();
      },
    ]);
  },
};
