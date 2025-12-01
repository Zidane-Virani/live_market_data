'use client';
import { useEffect, useRef } from 'react';

const useTradingView = (scriptUrl: string, config: Record<string, unknown>, height = 600) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear any existing content
    const container = containerRef.current;
    container.innerHTML = '';

    // Create the script element
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify(config);

    // Append script to container
    container.appendChild(script);

    // Cleanup function
    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [scriptUrl, config, height]);

  return containerRef;
};

export default useTradingView;