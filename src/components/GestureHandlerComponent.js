import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { PanGestureHandler, PinchGestureHandler, State } from 'react-native-gesture-handler';
import { useDispatch } from 'react-redux';
import { play, pause, skip } from '../redux/actions';

const GestureHandlerComponent = ({ children }) => {
  const dispatch = useDispatch();

  const onPanGestureEvent = ({ nativeEvent }) => {
    if (nativeEvent.state === State.END) {
      const { translationX, translationY } = nativeEvent;
      if (Math.abs(translationX) > Math.abs(translationY)) {
        if (translationX > 0) dispatch(skip('next'));
        else dispatch(skip('prev'));
      } else {
        if (translationY < 0) dispatch({ type: 'VOLUME_UP' });
        else dispatch({ type: 'VOLUME_DOWN' });
      }
    }
  };

  const onPinchGestureEvent = ({ nativeEvent }) => {
    if (nativeEvent.state === State.END) {
      if (nativeEvent.scale > 1) dispatch(play());
      else dispatch(pause());
    }
  };

  return (
    <PanGestureHandler onHandlerStateChange={onPanGestureEvent}>
      <PinchGestureHandler onHandlerStateChange={onPinchGestureEvent}>
        <View style={styles.container}>{children}</View>
      </PinchGestureHandler>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default GestureHandlerComponent;
