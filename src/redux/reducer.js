import { PLAY, PAUSE, SKIP, SET_TRACK, SET_QUEUE, UPDATE_TIME } from './actions';

const initialState = {
  playing: false,
  currentTrack: null,
  queue: [],
  currentTime: 0,
};

export default function mediaReducer(state = initialState, action) {
  switch (action.type) {
    case PLAY:
      return { ...state, playing: true };
    case PAUSE:
      return { ...state, playing: false };
    case SKIP:
      // Implement skip logic based on direction
      return state;
    case SET_TRACK:
      return { ...state, currentTrack: action.track };
    case SET_QUEUE:
      return { ...state, queue: action.queue };
    case UPDATE_TIME:
      return { ...state, currentTime: action.time };
    default:
      return state;
  }
}
