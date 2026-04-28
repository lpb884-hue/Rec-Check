export default function PageHeader({ title }) {
  return (
    <div className="bg-[hsl(var(--foreground))] text-[hsl(var(--foreground))] pt-14 pb-6 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, hsl(207 40% 50%) 0%, hsl(210 25% 40%) 100%)' }}>
      <div className="relative text-center">
        <h1 className="font-display text-5xl tracking-wider leading-none" style={{ color: '#4B4B4B' }}>
          REC-CHECK
        </h1>
        <p className="font-display text-xl tracking-[0.3em] mt-1" style={{ color: '#4B4B4B' }}>
          {title}
        </p>
      </div>
    </div>);

}