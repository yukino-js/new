import type { ForgeConfig } from '@electron-forge/shared-types';
import { MakerSquirrel } from '@electron-forge/maker-squirrel';
import { MakerZIP } from '@electron-forge/maker-zip';
import { MakerDeb } from '@electron-forge/maker-deb';
import { MakerRpm } from '@electron-forge/maker-rpm';
import { VitePlugin } from '@electron-forge/plugin-vite';
import { FusesPlugin } from '@electron-forge/plugin-fuses';
import { FuseV1Options, FuseVersion } from '@electron/fuses';

const config: ForgeConfig = {
  packagerConfig: {
    asar: true,
  },
  rebuildConfig: {},
  makers: [
    new MakerSquirrel({}),
    new MakerZIP({}, ['darwin']),
    new MakerRpm({}),
    new MakerDeb({}),
  ],
  plugins: [
    new VitePlugin({
      // `build` can specify multiple entry builds, which can be Main process, Preload scripts, Worker process, etc.
      // If you are familiar with Vite configuration, it will look really familiar.
      build: [
        {
          // `entry` is just an alias for `build.lib.entry` in the corresponding file of `config`.
          entry: 'src/main.ts',
          config: 'vite.main.config.mts',
          target: 'main',
        },
        {
          entry: 'src/preload.ts',
          config: 'vite.preload.config.mts',
          target: 'preload',
        },
      ],
      renderer: [
        {
          name: 'main_window',
          config: 'vite.renderer.config.mts',
        },
      ],
    }),
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      // Disable ELECTRON_RUN_AS_NODE so the app binary cannot run as a Node.js interpreter.
      [FuseV1Options.RunAsNode]: false,
      // Encrypt the on-disk cookie store with operating system keys.
      [FuseV1Options.EnableCookieEncryption]: true,
      // Ignore NODE_OPTIONS and NODE_EXTRA_CA_CERTS from the environment.
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      // Disable Node.js inspector arguments and the SIGUSR1 inspector trigger.
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      // Verify the app.asar integrity hash when loading the archive.
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      // Load application code exclusively from app.asar.
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};

export default config;
