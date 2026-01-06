// Action Types
export const PLAY = 'PLAY';
export const PAUSE = 'PAUSE';
export const SKIP = 'SKIP';
export const SET_TRACK = 'SET_TRACK';
export const SET_QUEUE = 'SET_QUEUE';
export const UPDATE_TIME = 'UPDATE_TIME';

// Action Creators
export const play = () => ({ type: PLAY });
export const pause = () => ({ type: PAUSE });
export const skip = (direction) => ({ type: SKIP, direction });
export const setTrack = (track) => ({ type: SET_TRACK, track });
export const setQueue = (queue) => ({ type: SET_QUEUE, queue });
export const updateTime = (time) => ({ type: UPDATE_TIME, time });
