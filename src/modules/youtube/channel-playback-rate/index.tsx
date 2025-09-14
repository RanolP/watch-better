import { getLogger } from '@logtape/logtape';
import { ChannelPlaybackRateDialog } from './dialog';
import { createChannelPlaybackRateStorage } from './storage';
import { YouTubeApi } from '../api';

const logger = getLogger([
  'watch-better',
  'youtube',
  'per-channel-playback-rate',
]);

export const YouTubeChannelPlaybackRateModule = {
  async init(api: YouTubeApi) {
    logger.info('Initializing YouTube channel playback rate module...');
    const storage = createChannelPlaybackRateStorage(await api.getChannel());
    storage.get().then((rate) => {
      logger.debug('got rate: {rate}', {
        rate,
      });
      if (rate) {
        api.setPlaybackRate(rate);
      }
    });

    const root = (
      <div id="watch-better__channel-playback-rate" />
    ) as HTMLDivElement;
    document.body.appendChild(root);

    const off = api.on('rate-change', async (event) => {
      const channel = await api.getChannel();
      const oldRate = await storage.get();
      const playbackRate = event.newRate;

      if (oldRate === playbackRate) {
        return;
      }

      logger.info('rate-change: {channel}', { event, channel });

      render(
        () => (
          <ChannelPlaybackRateDialog
            reference={() => document.querySelector('#ytd-player')!}
            channel={channel}
            unmount={() => {}}
            onClickUpdate={() => {
              storage.set(playbackRate);
            }}
            playbackRateChange={[oldRate, playbackRate]}
          />
        ),
        root,
      );
    });
    logger.info('YouTube channel playback rate module initialized');

    return () => {
      off();
    };
  },
};
