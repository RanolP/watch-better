export interface YouTubeChannel {
  name: string;
  id: string;
}

export interface YouTubeRpc {
  'injected->content/ready': void;

  'content->injected/get-playback-rate': [];
  'injected->content/get-playback-rate': number;

  'content->injected/set-playback-rate': [value: number];
  'injected->content/set-playback-rate': void;

  'content->injected/get-channel': [];
  'injected->content/get-channel': YouTubeChannel;

  'content->injected/close': void;
  'injected->content/close': void;
}

export type YouTubeRpcMessage = {
  [K in keyof YouTubeRpc]: {
    kind: K;
    body: YouTubeRpc[K];
  };
}[keyof YouTubeRpc];

export interface YouTubeEvent {
  'rate-change': {
    newRate: number;
  };
}

export type YouTubeEventMessage = {
  [K in keyof YouTubeEvent]: {
    kind: K;
    body: YouTubeEvent[K];
  };
}[keyof YouTubeEvent];
