import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  // The address is given as numbers so the server answers on IPv4:
  // with the default it listened on IPv6 only, and http://127.0.0.1:4321 failed.
  server: { port: 4321, host: '127.0.0.1' },
  devToolbar: { enabled: false },
  integrations: [
    // Starlight is the home of the guide. No guide page exists yet,
    // so for now it only proves that the home page and the documentation are one project.
    starlight({
      title: 'Trama',
      disable404Route: true,
      pagefind: false,
    }),
  ],
  vite: {
    // strictPort: fail when 4321 is taken, instead of silently moving to another port.
    server: { strictPort: true },
  },
});
