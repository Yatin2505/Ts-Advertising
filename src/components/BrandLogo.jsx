import horizontalLogo from '../assets/ts-logo-horizontal.png';

/**
 * Displays the official TS-Advertising horizontal logo lockup
 * without modifying the original artwork, scaling cleanly from mobile to desktop.
 */
export default function BrandLogo({ className = '' }) {
  return (
    <span
      className={`inline-flex h-[34px] w-[152px] sm:h-[42px] sm:w-[190px] items-center overflow-hidden rounded-md bg-white ${className}`}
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
