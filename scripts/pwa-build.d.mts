export function fingerprintFiles(files: ({ name: string; bytes: Uint8Array } | { name: string; path: string })[]): string;
export function renderWorker(options: { namespace: string; version: string; urls: string[] }): string;
