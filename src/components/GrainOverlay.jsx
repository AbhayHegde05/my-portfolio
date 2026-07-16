/**
 * Film-grain / noise overlay + gradient mesh background.
 * Sits above the 3D canvas but below content. Adds texture so the design
 * reads as "premium" rather than flat.
 */
export default function GrainOverlay() {
  return (
    <>
      <div className="grain" aria-hidden />
      <div className="mesh-glow" aria-hidden />
    </>
  );
}
