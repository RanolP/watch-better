export interface YtdPlayerElement extends HTMLElement {
  isAttached: boolean;
  player_: {
    getPlaybackRate(): number;
    setPlaybackRate(rate: number): void;
    addEventListener(type: 'onPlaybackRateChange', listener: () => void): void;
    removeEventListener(
      type: 'onPlaybackRateChange',
      listener: () => void,
    ): void;
  };
}
export interface YtdChannelNameElement extends HTMLElement {
  channelName: {
    runs: Array<{
      text: string;
      navigationEndpoint: {
        browseEndpoint: {
          browseId: string;
          canonicalBaseUrl: string;
        };
      };
    }>;
  };
}
