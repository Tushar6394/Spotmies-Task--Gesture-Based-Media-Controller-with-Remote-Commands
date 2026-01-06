import React from 'react';
import { View, StyleSheet } from 'react-native';
import Video from 'react-native-video';
import { useSelector, useDispatch } from 'react-redux';
import { updateTime, play, pause } from '../redux/actions';

const MediaPlayer = () => {
  const dispatch = useDispatch();
  const { currentTrack, playing, currentTime } = useSelector(state => state);

  if (!currentTrack) return <View style={styles.placeholder} />;

  return (
    <Video
      source={{ uri: currentTrack.url }}
      paused={!playing}
      onProgress={({ currentTime }) => dispatch(updateTime(currentTime))}
      onEnd={() => dispatch(pause())}
      style={styles.video}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  video: { width: '100%', height: 300, backgroundColor: '#000' },
  placeholder: { width: '100%', height: 300, backgroundColor: '#222' },
});

export default MediaPlayer;
