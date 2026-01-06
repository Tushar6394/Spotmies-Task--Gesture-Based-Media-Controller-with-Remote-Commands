import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { play, pause, skip, setTrack } from '../redux/actions';
import { fetchCommandQueue } from '../api/queue';

const SERVER_URL = 'http://10.0.2.2:5000'; // Android emulator localhost

export default function useRemoteCommands() {
  const dispatch = useDispatch();

  useEffect(() => {
    const interval = setInterval(async () => {
      const queue = await fetchCommandQueue(SERVER_URL);
      if (queue.length > 0) {
        const command = queue.shift();
        switch (command.command) {
          case 'play':
            dispatch(setTrack({ url: command.trackId }));
            dispatch(play());
            break;
          case 'pause':
            dispatch(pause());
            break;
          case 'skip':
            dispatch(skip(command.direction));
            break;
          default:
            break;
        }
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [dispatch]);
}
