import { Config } from '@stencil/core';
import { sass } from '@stencil/sass';

export const config: Config = {
  globalStyle: 'src/global/app.scss',
  globalScript: 'src/global/app.ts',
  plugins: [
    sass() // required for .scss to compile
  ],
  outputTargets: [
    {
      type: 'www',
      serviceWorker: null,
      baseUrl: '/',
    },
  ],
};
