// Utility to poll the command queue from the mobile app
// Example usage: setInterval to fetch /queue endpoint

export async function fetchCommandQueue(serverUrl) {
  try {
    const res = await fetch(`${serverUrl}/queue`);
    if (!res.ok) throw new Error('Failed to fetch queue');
    const data = await res.json();
    return data.queue;
  } catch (e) {
    return [];
  }
}
