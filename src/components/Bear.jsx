export default function Bear({ size = 180 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="A cute bear holding a heart" className="bear">
      <ellipse cx="100" cy="190" rx="52" ry="7" fill="#d9a3c0" opacity=".35" />
      <circle cx="55" cy="52" r="20" fill="#c98f6b" />
      <circle cx="145" cy="52" r="20" fill="#c98f6b" />
      <circle cx="55" cy="52" r="10" fill="#f4b6c9" />
      <circle cx="145" cy="52" r="10" fill="#f4b6c9" />
      <ellipse cx="100" cy="150" rx="46" ry="42" fill="#d9a07c" />
      <circle cx="100" cy="85" r="46" fill="#d9a07c" />
      <ellipse cx="100" cy="100" rx="22" ry="17" fill="#f7dcc4" />
      <circle cx="82" cy="80" r="5.5" fill="#3b2433" />
      <circle cx="118" cy="80" r="5.5" fill="#3b2433" />
      <circle cx="84" cy="78" r="1.8" fill="#fff" />
      <circle cx="120" cy="78" r="1.8" fill="#fff" />
      <ellipse cx="100" cy="94" rx="6" ry="4.5" fill="#3b2433" />
      <path d="M92 104q8 8 16 0" stroke="#3b2433" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="70" cy="96" r="7" fill="#f4a5bd" opacity=".7" />
      <circle cx="130" cy="96" r="7" fill="#f4a5bd" opacity=".7" />
      <path d="M100 168c-24-16-30-30-20-40 8-8 17-4 20 3 3-7 12-11 20-3 10 10 4 24-20 40z" fill="#ff4f86" />
      <ellipse cx="70" cy="148" rx="14" ry="11" fill="#d9a07c" />
      <ellipse cx="130" cy="148" rx="14" ry="11" fill="#d9a07c" />
    </svg>
  );
}
