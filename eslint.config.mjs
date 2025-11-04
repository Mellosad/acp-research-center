// eslint.config.js
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const nextConfig = require('@next/eslint-plugin-next');

export default [
  ...nextConfig.configs.recommended,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      // 커스텀 규칙
    },
  },
];
