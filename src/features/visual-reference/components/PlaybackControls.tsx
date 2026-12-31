import type { usePlayback } from '../hooks/usePlayback';
export default function PlaybackControls({
  index,
  count,
  go,
  p,
  full,
}: {
  index: number;
  count: number;
  go: (i: number) => void;
  p: ReturnType<typeof usePlayback>;
  full: () => void;
}) {
  return (
    <div className="vr-controls">
      <button disabled={!index} onClick={() => go(index - 1)}>
        ← Previous
      </button>
      <div className="vr-playgroup">
        <button
          className="vr-primary vr-play"
          aria-label={p.playing ? 'Pause animation' : 'Play animation'}
          onClick={() => p.setPlaying(!p.playing)}
        >
          {p.playing ? 'Ⅱ' : '▶'}
        </button>
        <button aria-pressed={p.auto} onClick={() => p.setAuto(!p.auto)}>
          Auto advance: {p.auto ? 'on' : 'off'}
        </button>
        <select
          aria-label="Playback speed"
          value={p.speed}
          onChange={(e) => p.setSpeed(+e.target.value)}
        >
          {[0.5, 1, 2].map((n) => (
            <option key={n} value={n}>
              {n}×
            </option>
          ))}
        </select>
        <button aria-label="Fullscreen canvas" onClick={full}>
          ⛶
        </button>
      </div>
      <button
        className="vr-primary"
        disabled={index === count - 1}
        onClick={() => go(index + 1)}
      >
        Next →
      </button>
    </div>
  );
}
