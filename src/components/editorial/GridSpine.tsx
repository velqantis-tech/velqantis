/**
 * 12-column spine — persistent hairline vertical guide rules rendered as a
 * fixed background layer at 0.00x (never drifts). Pure CSS, zero JS,
 * aria-hidden (editorial plan §1.1). Mobile collapses to edge datum rules.
 */
export default function GridSpine() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="grid-spine mx-auto h-full max-w-7xl" />
    </div>
  );
}
