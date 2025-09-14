import {
  YouTubeEvent,
  YouTubeEventMessage,
  YouTubeRpc,
} from '@/entrypoints/watch-better__inject-youtube/youtube/types';
import { getLogger } from '@logtape/logtape';
import Emittery from 'emittery';

const logger = getLogger(['watch-better', 'youtube', 'api']);

export class YouTubeApi {
  #messenger: HTMLElement;
  #emitter = new Emittery<YouTubeEvent>();

  ready: Promise<void>;

  constructor(messenger: HTMLScriptElement) {
    this.#messenger = messenger;

    this.ready = (async () => {
      if (Boolean(messenger.getAttribute('ready'))) return;
      await this.#once('injected->content/ready', (body) => body);
    })();

    this.#messenger.addEventListener('watch-better__from-injected', (event) => {
      logger.debug('watch-better__from-injected: {event}', { event });
      if (!(event instanceof CustomEvent)) return;
      const detail = event.detail as YouTubeEventMessage;
      switch (detail.kind) {
        case 'rate-change':
          this.#emitter.emit('rate-change', detail.body);
          break;
      }
    });
  }

  #once<K extends keyof YouTubeRpc, T>(
    name: K,
    listener: (event: YouTubeRpc[K]) => T,
  ): Promise<T> {
    return new Promise((resolve) => {
      const handler = (event: Event) => {
        if (!(event instanceof CustomEvent)) return;
        if (event.detail.kind !== name) return;
        resolve(listener(event.detail.body));
        this.#messenger.removeEventListener(
          'watch-better__from-injected',
          handler,
        );
      };
      this.#messenger.addEventListener('watch-better__from-injected', handler);
    });
  }

  #send<K extends keyof YouTubeRpc>(name: K, body: YouTubeRpc[K]) {
    this.#messenger.dispatchEvent(
      new CustomEvent('watch-better__from-content', {
        detail: { kind: name, body },
      }),
    );
  }

  getPlaybackRate() {
    const result = this.#once(
      'injected->content/get-playback-rate',
      (body) => body,
    );
    this.#send('content->injected/get-playback-rate', []);
    return result;
  }

  setPlaybackRate(rate: number) {
    const result = this.#once(
      'injected->content/set-playback-rate',
      (body) => body,
    );
    this.#send('content->injected/set-playback-rate', [rate]);
    return result;
  }

  getChannel() {
    const result = this.#once('injected->content/get-channel', (body) => body);
    this.#send('content->injected/get-channel', []);
    return result;
  }

  close() {
    const result = this.#once('injected->content/close', (body) => body);
    this.#send('content->injected/close', undefined);
    return result;
  }

  on = this.#emitter.on.bind(this.#emitter);
  once = this.#emitter.once.bind(this.#emitter);
  off = this.#emitter.off.bind(this.#emitter);
}
