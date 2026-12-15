export default function Emblem({ size = 170 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Shield with flower emblem">
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFA29E" /><stop offset="1" stopColor="#FFB875" /></linearGradient>
      </defs>
      <path d="M100 12l72 26v52c0 46-30 80-72 98-42-18-72-52-72-98V38z" fill="url(#sg)" stroke="#D26259" strokeWidth="3" />
      <path d="M100 26l58 21v43c0 38-24 67-58 83-34-16-58-45-58-83V47z" fill="#FFF8F0" opacity=".85" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="100" cy="76" rx="11" ry="22" fill={a % 144 === 0 ? "#FFA29E" : "#D26259"} opacity=".9" transform={`rotate(${a} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="11" fill="#D1823C" />
      <path d="M60 150c14-10 26-8 40 0 14-8 26-10 40 0" stroke="#B7B16B" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
