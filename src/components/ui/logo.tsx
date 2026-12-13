/**
 * FORMA wordmark. All letters share one cap line, while their feet follow
 * a falling terrain line, the way foundations step down a slope.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 250 62"
      className={className}
      fill="currentColor"
      role="img"
      aria-label="FORMA Studio"
    >
      <path d="M0 0H36V8H9V17H31V25H9V34.6L0 33.3Z" />
      <path
        fillRule="evenodd"
        d="M46 0H88V45.9L46 39.9ZM55 8V33.1L79 36.6V8Z"
      />
      <path
        fillRule="evenodd"
        d="M98 0H138V26H129.5L138 53.1L128.4 51.7L120.4 26H107V48.7L98 47.4ZM107 8V18H129V8Z"
      />
      <path d="M148 0H160L172 27L184 0H196V61.4L187 60.1V16L175.4 42H168.6L157 16V55.8L148 54.5Z" />
      <path
        fillRule="evenodd"
        d="M206 0H250V62H241V35H215V62H206ZM215 8V27H241V8Z"
      />
    </svg>
  );
}
