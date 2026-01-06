import React from 'react';
import useRemoteCommands from './src/api/useRemoteCommands';
import { Provider } from 'react-redux';
import store from './src/redux/store';
import MediaPlayer from './src/components/MediaPlayer';
import GestureHandlerComponent from './src/components/GestureHandlerComponent';
import { SafeAreaView } from 'react-native';


const App = () => {
  useRemoteCommands();
  return (
    <Provider store={store}>
      <GestureHandlerComponent>
        <SafeAreaView style={{ flex: 1, backgroundColor: '#111' }}>
          <MediaPlayer />
        </SafeAreaView>
      </GestureHandlerComponent>
    </Provider>
  );
};

export default App;
