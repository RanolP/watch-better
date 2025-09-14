import { configure, getConsoleSink } from '@logtape/logtape';

export async function coofigureLogger() {
  await configure({
    sinks: {
      console: getConsoleSink(),
    },
    loggers: [
      { category: 'watch-better', lowestLevel: 'debug', sinks: ['console'] },
      { category: ['logtape', 'meta'], sinks: [] },
    ],
  });
}
