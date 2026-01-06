import { createStore } from 'redux';
import mediaReducer from './reducer';

const store = createStore(mediaReducer);

export default store;
