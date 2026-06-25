export function CinematicMaskLayer() {
  return (
    <div className="cinematic-mask-layer" aria-hidden="true">
      <div className="cinematic-vignette" />
      <div className="cinematic-noise" />
      <div className="cinematic-scan" />
      <div className="cinematic-letterbox cinematic-letterbox-top" />
      <div className="cinematic-letterbox cinematic-letterbox-bottom" />
    </div>
  );
}
