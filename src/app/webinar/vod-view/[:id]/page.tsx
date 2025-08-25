/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Script from 'next/script';
import { useEffect } from 'react';

const PanoptoPlayer = () => {
  useEffect(() => {
    // Define the callback functions for Panopto Embed API
    (window as any).onPanoptoEmbedApiReady = () => {
      new (window as any).EmbedApi('player', {
        width: '100%',
        height: '100%',
        serverName: 'apac-3.ap.panopto.com',
        sessionId: '35f53483-d1f1-4732-a29b-b33e00890ef2',
        videoParams: {
          interactivity: 'none',
          showtitle: 'false',
        },
        events: {
          onIframeReady: (window as any).onPanoptoIframeReady,
          onReady: (window as any).onPanoptoVideoReady,
          onStateChange: (window as any).onPanoptoStateUpdate,
        },
      });
    };

    (window as any).onPanoptoIframeReady = () => {
      (window as any).embedApi.loadVideo();
    };

    (window as any).onPanoptoVideoReady = () => {
      (window as any).embedApi.seekTo(100);
    };

    (window as any).onPanoptoStateUpdate = (state: any) => {
      if (state === (window as any).PlayerState.Playing) {
        (window as any).embedApi.setVolume(0.3);
        (window as any).embedApi.setPlaybackRate(2);
      }
    };

    // Cleanup to avoid memory leaks
    return () => {
      delete (window as any).onPanoptoEmbedApiReady;
      delete (window as any).onPanoptoIframeReady;
      delete (window as any).onPanoptoVideoReady;
      delete (window as any).onPanoptoStateUpdate;
    };
  }, []);

  return (
    <>
      {/* Load Panopto Embed API script */}
      <Script
        src="https://developers.panopto.com/scripts/embedapi.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log('Panopto Embed API script loaded');
        }}
      />
      {/* Container for the Panopto player iframe */}
      <div id="player" style={{ width: '100%', height: '80vh' }} />
    </>
  );
};

export default PanoptoPlayer;