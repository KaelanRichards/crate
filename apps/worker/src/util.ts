export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function withTiming<T extends (...args: any[]) => Promise<any>>(label: string, fn: T) {
  return async (...args: Parameters<T>) => {
    const start = Date.now();
    try {
      return await fn(...args);
    } finally {
      const duration = Date.now() - start;
      console.log(`[${label}] completed in ${duration}ms`);
    }
  };
}
