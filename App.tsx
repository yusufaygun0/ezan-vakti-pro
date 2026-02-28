import 'react-native-gesture-handler';

import AppProviders from './src/app/providers/AppProviders';
import AppBootstrap from './src/app/providers/AppBootstrap';
import RootNavigator from './src/app/navigation/RootNavigator';

export default function App() {
  return (
    <AppProviders>
      <AppBootstrap>
        <RootNavigator />
      </AppBootstrap>
    </AppProviders>
  );
}
