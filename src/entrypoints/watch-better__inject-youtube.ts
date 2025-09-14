/// <reference types="../../.wxt/wxt.d.ts" />

import { coofigureLogger } from '@/app/logger';
import { wait } from '@/lib/util';
import {
  YtdChannelNameElement,
  YtdPlayerElement,
} from '@/entrypoints/watch-better__inject-youtube/youtube/ytd-player';
import { getLogger } from '@logtape/logtape';
import {
  YouTubeEvent,
  YouTubeRpc,
  YouTubeRpcMessage,
} from './watch-better__inject-youtube/youtube/types';

const logger = getLogger(['watch-better', 'youtube-main']);

export default defineUnlistedScript({
  async main() {
    // #region setup
    await coofigureLogger();

    const scriptElement = document.currentScript;
    if (!scriptElement) {
      throw new Error('Script element not found');
    }

    const sendMessage = <K extends keyof YouTubeRpc>(
      kind: K,
      body: YouTubeRpc[K],
    ) => {
      scriptElement.dispatchEvent(
        new CustomEvent('watch-better__from-injected', {
          detail: { kind, body },
        }),
      );
    };
    const sendEvent = <K extends keyof YouTubeEvent>(
      kind: K,
      body: YouTubeEvent[K],
    ) => {
      scriptElement.dispatchEvent(
        new CustomEvent('watch-better__from-injected', {
          detail: { kind, body },
        }),
      );
    };
    // #endregion

    // #region youtube
    logger.info('Initializing YouTube main...');
    let player = await wait(() => {
      const player = document.querySelector<YtdPlayerElement>('#ytd-player');
      return player != null &&
        player.player_ != null &&
        player.player_.getPlaybackRate != null
        ? player
        : null;
    });
    let channel = await wait(() => {
      const channel =
        document.querySelector<YtdChannelNameElement>('ytd-channel-name');
      return channel != null &&
        channel.channelName != null &&
        channel.channelName.runs != null &&
        channel.channelName.runs.length > 0
        ? channel
        : null;
    });
    const onPlaybackRateChange = () => {
      sendEvent('rate-change', { newRate: player?.player_.getPlaybackRate() });
    };
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        // detect video change
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement && node.id === 'ytd-player') {
            player?.player_.removeEventListener(
              'onPlaybackRateChange',
              onPlaybackRateChange,
            );
            player = node as unknown as YtdPlayerElement;
            player?.player_.addEventListener(
              'onPlaybackRateChange',
              onPlaybackRateChange,
            );
          } else if (
            node instanceof HTMLElement &&
            node.tagName === 'YTD-CHANNEL-NAME'
          ) {
            channel = node as unknown as YtdChannelNameElement;
          }
        }
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    player?.player_.addEventListener(
      'onPlaybackRateChange',
      onPlaybackRateChange,
    );
    // #endregion

    // #region messaging
    logger.info('YouTube main initialized');
    sendMessage('injected->content/ready', undefined);
    scriptElement.setAttribute('ready', 'true');
    scriptElement.addEventListener('watch-better__from-content', (event) => {
      logger.debug('watch-better__from-content: {event}', { event });
      if (!(event instanceof CustomEvent)) return;
      const detail = event.detail as YouTubeRpcMessage;
      switch (detail.kind) {
        case 'content->injected/get-playback-rate':
          return sendMessage(
            'injected->content/get-playback-rate',
            player?.player_.getPlaybackRate(),
          );

        case 'content->injected/set-playback-rate':
          player?.player_.setPlaybackRate(detail.body[0]);
          return sendMessage('injected->content/set-playback-rate', undefined);

        case 'content->injected/get-channel':
          return sendMessage('injected->content/get-channel', {
            name: channel.channelName.runs[0].text,
            id: channel.channelName.runs[0].navigationEndpoint.browseEndpoint
              .canonicalBaseUrl,
          });

        case 'content->injected/close':
          observer.disconnect();
          player.player_.removeEventListener(
            'onPlaybackRateChange',
            onPlaybackRateChange,
          );
          return sendMessage('injected->content/close', undefined);
      }
    });
    // #endregion
  },
});
