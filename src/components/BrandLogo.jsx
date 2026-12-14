import horizontalLogo from '../assets/ts-logo-horizontal.png';

/**
 * Displays the official TS-Advertising horizontal logo lockup
 * without modifying the original artwork, framing out only the outer white padding.
 */
export default function BrandLogo({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center overflow-hidden rounded-md bg-white ${className}`}
      style={{ width: '190px', height: '42px' }}
    >
      <img
        src={horizontalLogo}
        alt="TS-Advertising"
        className="w-full h-auto scale-[1.14] object-contain select-none pointer-events-none"
        draggable={false}
      />
    </span>
  );
}
