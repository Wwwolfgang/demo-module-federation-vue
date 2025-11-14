import * as bridge from '@module-federation/bridge-vue3';
import mf from './module-federation';

const RemoteOne = bridge.createRemoteAppComponent({
  loader: () => mf.loadRemote('remote_app1/export-app'),
  rootAttrs: { class: 'root-element-class' },
});

export default RemoteOne