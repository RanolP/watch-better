/// <reference types="../../.wxt/wxt.d.ts" />

import { coofigureLogger } from '@/app/logger';
import { load } from '@/lib/dom';
import { YouTubeModule } from '@/modules/youtube';
import { getLogger } from '@logtape/logtape';

const logger = getLogger(['watch-better', 'content']);

export default defineContentScript({
  matches: ['*://*.youtube.com/*'],
  async main() {
    await coofigureLogger();

    YouTubeModule.init();
  },
});
