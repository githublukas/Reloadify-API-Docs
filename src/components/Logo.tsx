export function Logo(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 140 24" aria-hidden="true" {...props}>
      <text
        className="fill-zinc-900 dark:fill-white"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="18"
        fontWeight="700"
        y="18"
        x="0"
      >
        Reloadify
      </text>
      <text
        className="fill-emerald-400"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="18"
        fontWeight="700"
        y="18"
        x="100"
      >
        API
      </text>
    </svg>
  )
}
