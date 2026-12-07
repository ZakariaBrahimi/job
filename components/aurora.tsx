export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-mask" />
      <div className="animate-aurora absolute -top-[30%] left-[10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--chart-1)_45%,transparent),transparent)] blur-3xl opacity-60 dark:opacity-50" />
      <div className="animate-aurora absolute -top-[20%] right-[-10%] h-[60vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--chart-2)_40%,transparent),transparent)] blur-3xl opacity-50 dark:opacity-40 [animation-delay:-8s]" />
      <div className="animate-aurora absolute bottom-[-30%] left-[30%] h-[50vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--chart-5)_30%,transparent),transparent)] blur-3xl opacity-30 [animation-delay:-14s]" />
    </div>
  );
}
