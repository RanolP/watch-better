import { YouTubeChannel } from '@/entrypoints/watch-better__inject-youtube/youtube/types';
import { autoUpdate, ReferenceElement, shift } from '@floating-ui/dom';
import { css } from '@pigment-css/react';
import { animate } from 'motion';
import { useFloating } from 'solid-floating-ui';

interface Props {
  reference: () => ReferenceElement;

  playbackRateChange: [number | null, number];

  channel: YouTubeChannel;
  unmount: () => void;

  onClickUpdate: () => void;
}
export function ChannelPlaybackRateDialog(props: Props) {
  const [floating, setfloating] = createSignal<HTMLElement | null>(null);
  const position = useFloating(props.reference, floating, {
    placement: 'right-end',
    middleware: [
      shift({
        crossAxis: true,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const close = () => {
    animate(
      content,
      { opacity: [1, 0], translateY: [0, '100%'] },
      { duration: 0.3 },
    ).then(() => {
      props.unmount();
    });
  };

  const content = (
    <div
      class={css({
        pointerEvents: 'auto',
        fontSize: '2rem',

        minWidth: '55rem',
        minHeight: '30rem',

        borderRadius: '1.5rem',

        background: 'rgba(0, 0, 0, 0.6)',
        color: 'white',
        boxShadow: `
          inset 10px 10px 20px rgba(122, 154, 204, 0.1),
          inset 2px 2px 5px rgba(156, 174, 204, 0.2),
          inset -10px -10px 20px rgba(183, 202, 152, 0.1),
          inset -2px -2px 30px rgba(198, 204, 181, 0.2)
        `,
        backdropFilter: 'blur(8px)',

        display: 'flex',
        flexDirection: 'column',
      })}
    >
      <h3
        class={css({
          fontWeight: 900,
          fontSize: '1.5rem',
          letterSpacing: '-0.1rem',

          padding: '2rem',
        })}
      >
        WATCH BETTER / CHANNEL PLAYBACK RATE
      </h3>
      <div
        class={css({
          padding: '2rem',
          background: 'rgba(255, 255, 255, 0.1)',

          flexGrow: 1,
        })}
      >
        Would you change the playback rate for "{props.channel.name}" channel?
        {props.playbackRateChange[0] !== null ? (
          <p>
            Change from {props.playbackRateChange[0]} to{' '}
            {props.playbackRateChange[1]}
          </p>
        ) : (
          <p>Newly set to {props.playbackRateChange[1]}</p>
        )}
      </div>
      <div
        class={css({
          padding: '2rem',
          background: 'rgba(255, 255, 255, 0.1)',

          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'end',
          gap: '6rem',
        })}
      >
        <button
          type="button"
          class={css({
            fontSize: '2.5rem',
            color: 'inherit',

            padding: '2rem',

            cursor: 'pointer',

            background: 'none',
            border: 'none',

            '&:hover': {
              textDecoration: 'underline',
            },
          })}
          on:click={close}
        >
          No
        </button>
        <button
          type="button"
          class={css({
            fontSize: '2.5rem',
            color: 'inherit',

            padding: '2rem',

            borderRadius: '1.5rem',

            border: 'none',
            background: 'rgba(255, 255, 255, 0.1)',
            boxShadow: `
              inset 10px 10px 20px rgba(122, 154, 204, 0.1),
              inset 2px 2px 5px rgba(156, 174, 204, 0.2),
              inset -10px -10px 20px rgba(183, 202, 152, 0.1),
              inset -2px -2px 30px rgba(198, 204, 181, 0.2)
            `,

            cursor: 'pointer',

            transition: 'box-shadow 0.3s ease',

            '&:active': {
              boxShadow: `
                inset 10px 10px 20px rgba(183, 202, 152, 0.1),
                inset 2px 2px 5px rgba(198, 204, 181, 0.2),
                inset -10px -10px 20px rgba(122, 154, 204, 0.1),
                inset -2px -2px 30px rgba(156, 174, 204, 0.2)
              `,
            },
          })}
          on:click={() => {
            props.onClickUpdate();
            close();
          }}
        >
          Yes. <br /> Change for channel.
        </button>
      </div>
    </div>
  ) as HTMLDivElement;
  createEffect(() => {
    animate(
      content,
      { opacity: [0, 1], translateY: ['100%', 0] },
      { duration: 0.3 },
    );
  });
  return (
    <div
      class={css({
        pointerEvents: 'none',
        padding: '2.5rem',
      })}
      ref={setfloating}
      style={{
        position: position.strategy,
        top: `${position.y ?? 0}px`,
        left: `${position.x ?? 0}px`,
      }}
    >
      {content}
    </div>
  );
}
