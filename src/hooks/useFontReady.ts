import { useState, useEffect } from 'react';

export function useFontReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => setReady(true));
  }, []);

  return ready;
}
