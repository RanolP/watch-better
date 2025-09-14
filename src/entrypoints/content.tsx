import { createSignal, Show, onMount, onCleanup } from 'solid-js';
import { render } from 'solid-js/web';
import { styled } from '@pigment-css/react';

export default defineContentScript({
  matches: ['*://*.youtube.com/*'],
  main() {
    let currentChannel: string | null = null;
    let currentVideoElement: HTMLVideoElement | null = null;
    let overlayContainer: HTMLDivElement | null = null;

    // Styled components for the overlay
    const OverlayContainer = styled.div`
      position: absolute;
      bottom: 48px;
      right: 12px;
      z-index: 2020;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      background: rgba(28, 28, 28, 0.9);
      border-radius: 8px;
      backdrop-filter: blur(10px);
      color: white;
      font-family: 'YouTube Sans', 'Roboto', sans-serif;
      font-size: 14px;
      transition: opacity 0.3s ease;
      user-select: none;

      &:hover {
        background: rgba(28, 28, 28, 0.95);
      }
    `;

    const ChannelName = styled.span`
      color: #aaa;
      font-size: 12px;
      max-width: 150px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `;

    const SpeedDisplay = styled.span`
      font-weight: 500;
      color: #fff;
      min-width: 40px;
      text-align: center;
    `;

    const SpeedControls = styled.div`
      display: flex;
      gap: 4px;
      align-items: center;
    `;

    const SpeedButton = styled.button`
      background: rgba(255, 255, 255, 0.1);
      border: none;
      color: white;
      width: 24px;
      height: 24px;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      transition: background 0.2s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.2);
      }

      &:active {
        background: rgba(255, 255, 255, 0.3);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `;

    const MusicIndicator = styled.span`
      background: linear-gradient(90deg, #ff6b6b, #ff8e53);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 500;
      margin-left: 4px;
    `;

    const PresetButton = styled.button`
      background: rgba(255, 255, 255, 0.1);
      border: none;
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
      transition: all 0.2s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.2);
      }

      &.active {
        background: #065fd4;
      }
    `;

    // Component for the overlay UI
    function SpeedOverlay() {
      const [channel, setChannel] = createSignal<string | null>(null);
      const [currentSpeed, setCurrentSpeed] = createSignal(1.0);
      const [isMusic, setIsMusic] = createSignal(false);
      const [isVisible, setIsVisible] = createSignal(true);
      const [showControls, setShowControls] = createSignal(false);

      const presetSpeeds = [0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

      async function updateSpeed(newSpeed: number) {
        if (isMusic()) return;

        const ch = channel();
        if (!ch) return;

        // Update storage
        const storage = await browser.storage.local.get(['channelSpeeds']);
        const channelSpeeds = storage.channelSpeeds || {};
        channelSpeeds[ch] = newSpeed;
        await browser.storage.local.set({ channelSpeeds });

        // Apply to video
        if (currentVideoElement) {
          currentVideoElement.playbackRate = newSpeed;
        }
        setCurrentSpeed(newSpeed);
      }

      function increaseSpeed() {
        const current = currentSpeed();
        const newSpeed = Math.min(current + 0.25, 3.0);
        updateSpeed(newSpeed);
      }

      function decreaseSpeed() {
        const current = currentSpeed();
        const newSpeed = Math.max(current - 0.25, 0.25);
        updateSpeed(newSpeed);
      }

      onMount(() => {
        // Update state when channel changes
        const interval = setInterval(async () => {
          const ch = detectChannel();
          if (ch !== channel()) {
            setChannel(ch);
            if (ch) {
              const isMusicContent = detectMusicContent();
              setIsMusic(isMusicContent);

              if (!isMusicContent) {
                const speed = await getChannelSpeed(ch);
                setCurrentSpeed(speed);
              } else {
                setCurrentSpeed(1.0);
              }
            }
          }
        }, 1000);

        // Hide overlay when controls are hidden
        const handleMouseMove = () => {
          const controls = document.querySelector('.ytp-chrome-bottom');
          if (controls) {
            const opacity = window.getComputedStyle(controls).opacity;
            setIsVisible(opacity !== '0');
          }
        };

        document.addEventListener('mousemove', handleMouseMove);

        onCleanup(() => {
          clearInterval(interval);
          document.removeEventListener('mousemove', handleMouseMove);
        });
      });

      return (
        <Show when={channel() && isVisible()}>
          <OverlayContainer
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
          >
            <ChannelName>{channel()}</ChannelName>

            <Show when={isMusic()} fallback={
              <>
                <SpeedControls>
                  <Show when={showControls()}>
                    <SpeedButton
                      onClick={decreaseSpeed}
                      disabled={currentSpeed() <= 0.25}
                    >
                      −
                    </SpeedButton>
                  </Show>

                  <SpeedDisplay>{currentSpeed().toFixed(2)}x</SpeedDisplay>

                  <Show when={showControls()}>
                    <SpeedButton
                      onClick={increaseSpeed}
                      disabled={currentSpeed() >= 3.0}
                    >
                      +
                    </SpeedButton>
                  </Show>
                </SpeedControls>

                <Show when={showControls()}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {presetSpeeds.map(speed => (
                      <PresetButton
                        class={currentSpeed() === speed ? 'active' : ''}
                        onClick={() => updateSpeed(speed)}
                      >
                        {speed}x
                      </PresetButton>
                    ))}
                  </div>
                </Show>
              </>
            }>
              <SpeedDisplay>1.00x</SpeedDisplay>
              <MusicIndicator>♪ Music</MusicIndicator>
            </Show>
          </OverlayContainer>
        </Show>
      );
    }

    // Helper functions
    function detectChannel(): string | null {
      const channelLink = document.querySelector('#owner #channel-name a') as HTMLAnchorElement;
      if (channelLink?.href) {
        const match = channelLink.href.match(/\/(@[^\/]+|channel\/[^\/]+|c\/[^\/]+)/);
        return match ? match[1] : null;
      }
      return null;
    }

    function detectMusicContent(): boolean {
      const categoryChips = document.querySelectorAll('yt-chip-cloud-chip-renderer');
      for (const chip of categoryChips) {
        if (chip.textContent?.toLowerCase().includes('music')) {
          return true;
        }
      }

      const title = document.querySelector('h1.ytd-video-primary-info-renderer')?.textContent?.toLowerCase() || '';
      const musicKeywords = ['official music video', 'official video', 'music video', 'mv', 'audio', 'lyrics'];
      if (musicKeywords.some(keyword => title.includes(keyword))) {
        return true;
      }

      const channelName = document.querySelector('#owner #channel-name')?.textContent?.toLowerCase() || '';
      if (channelName.includes('vevo') || channelName.includes('music')) {
        return true;
      }

      return false;
    }

    async function getChannelSpeed(channel: string): Promise<number> {
      const storage = await browser.storage.local.get(['channelSpeeds']);
      const channelSpeeds = storage.channelSpeeds || {};
      return channelSpeeds[channel] || 1.0;
    }

    async function applyPlaybackSpeed() {
      const video = document.querySelector('video') as HTMLVideoElement;
      if (!video) return;

      currentVideoElement = video;
      const channel = detectChannel();

      if (channel && channel !== currentChannel) {
        currentChannel = channel;
        const isMusicContent = detectMusicContent();

        if (isMusicContent) {
          video.playbackRate = 1.0;
        } else {
          const speed = await getChannelSpeed(channel);
          video.playbackRate = speed;
        }
      }
    }

    // Initialize the overlay
    function initOverlay() {
      const player = document.querySelector('#movie_player');
      if (player && !overlayContainer) {
        overlayContainer = document.createElement('div');
        overlayContainer.id = 'watch-better-overlay';
        player.appendChild(overlayContainer);

        render(() => <SpeedOverlay />, overlayContainer);
      }
    }

    // Set up observers and listeners
    const observer = new MutationObserver(() => {
      applyPlaybackSpeed();
      initOverlay();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    document.addEventListener('yt-navigate-finish', () => {
      setTimeout(() => {
        applyPlaybackSpeed();
        initOverlay();
      }, 1000);
    });

    // Initial setup
    applyPlaybackSpeed();
    initOverlay();
  },
});