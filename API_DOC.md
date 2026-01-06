# API Documentation

## Endpoints

### POST /play
- Description: Play media
- Payload: `{ "trackId": "<url or id>" }`
- Response: `{ status: 'ok', command: 'play', trackId }`

### POST /pause
- Description: Pause media
- Payload: `{}`
- Response: `{ status: 'ok', command: 'pause' }`

### POST /skip
- Description: Skip track
- Payload: `{ "direction": "next" | "prev" }`
- Response: `{ status: 'ok', command: 'skip', direction }`

### GET /queue
- Description: Get command queue
- Response: `{ queue: [ ... ] }`

---

# Gesture Mapping

| Gesture         | Action         |
|----------------|---------------|
| Swipe Left     | Previous Track |
| Swipe Right    | Next Track     |
| Swipe Up       | Volume Up      |
| Swipe Down     | Volume Down    |
| Pinch In/Out   | Play/Pause     |
