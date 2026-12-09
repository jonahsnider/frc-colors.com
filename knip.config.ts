import type { KnipConfig } from 'knip';

const config: KnipConfig = {
	// Knip has no plugin for cloudflare.config.ts yet
	entry: ['cloudflare.config.ts', 'worker.ts'],
};

export default config;
