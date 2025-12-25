function useTabSync(key, onMessage) {
  useEffect(() => {
    if ('BroadcastChannel' in window) {
      const channel = new BroadcastChannel(`app-${key}`);

      channel.onmessage = (event) => {
        onMessage(event.data);
      };

      return () => channel.close();
    }
  }, [key, onMessage]);

  const broadcast = (message) => {
    if ('BroadcastChannel' in window) {
      const channel = new BroadcastChannel(`app-${key}`);
      channel.postMessage(message);
      channel.close();
    }
  };

  return { broadcast };
}