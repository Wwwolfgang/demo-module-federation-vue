import { createInstance } from '@module-federation/enhanced/runtime';

const mf = createInstance({
  name: 'shell',
  remotes: [
    {
      name: 'remote_app1',
      entry: 'http://localhost:3005/mf-manifest.json',
    },
  ],
});

export default mf;
