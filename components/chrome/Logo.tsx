// Inline GP heart logo. Production uses /images/logo/heart.svg from a CDN we
// don't load in the prototype, so this is a hand-traced equivalent.
export function HeartLogo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 27.5s-9.5-5.4-12-11.7C2 11.2 4.5 6.5 9.2 6.5c2.7 0 5.1 1.5 6.8 3.7 1.7-2.2 4.1-3.7 6.8-3.7 4.7 0 7.2 4.7 5.2 9.3-2.5 6.3-12 11.7-12 11.7z"
        fill="#242d3d"
      />
      <path
        d="M16 23s-6.4-3.6-8.1-7.8c-1.3-3.2.4-6.4 3.5-6.4 1.8 0 3.5 1 4.6 2.5 1.1-1.5 2.8-2.5 4.6-2.5 3.1 0 4.8 3.2 3.5 6.4C22.4 19.4 16 23 16 23z"
        fill="#ffc523"
      />
    </svg>
  )
}
