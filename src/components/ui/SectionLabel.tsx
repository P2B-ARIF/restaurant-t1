export function SectionLabel({ children , className }: { children: React.ReactNode , className?: string }) {
  return (
    <span className={`uppercase text-gray-800 tracking-luxury text-sm font-semibold mb-3 block ${className || ''}`}>
      {children}
    </span>
  );
}
