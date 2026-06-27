import { firebaseConfig, firebaseConfigWork } from "./firebase.config";

export const environment = {
  version: require('../../package.json').version,
  firebaseConfig: firebaseConfig,
  // firebaseConfig: firebaseConfigWork,
  production: false,
};
