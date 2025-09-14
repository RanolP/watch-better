export function sequentially(fns: Array<() => unknown>): () => Promise<void> {
  return async () => {
    for (const fn of fns) {
      await fn();
    }
  };
}

export function wait<T extends HTMLElement>(
  select: () => T | null | undefined,
): Promise<T> {
  return new Promise((resolve) => {
    function check() {
      const value = select();
      if (value != null) {
        resolve(value);
      } else {
        setTimeout(check, 100);
      }
    }
    check();
  });
}
