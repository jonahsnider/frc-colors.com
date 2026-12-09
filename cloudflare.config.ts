import { defineConfig, triggers } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'frc-colors',
		entrypoint: './worker.ts',
		compatibilityDate: '2026-09-11',
		compatibilityFlags: ['nodejs_compat', 'global_fetch_strictly_public'],
		triggers: [
			triggers.fetch({ pattern: 'frc-colors.com/*', zone: 'frc-colors.com' }),
			triggers.fetch({ pattern: 'www.frc-colors.com/*', zone: 'frc-colors.com' }),
			triggers.fetch({ pattern: 'api.frc-colors.com/*', zone: 'frc-colors.com' }),
		],
		workersDev: false,
		previewUrls: false,
		observability: {
			enabled: true,
		},
	},
});
