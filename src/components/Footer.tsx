export function Footer() {
  return (
    <footer className="border-t border-surface-800/40 py-8">
      <p className="text-center text-[11px] text-surface-600">
        Card heights predicted by{' '}
        <a
          href="https://github.com/chenglou/pretext"
          target="_blank"
          rel="noopener noreferrer"
          className="text-surface-500 underline decoration-surface-700 underline-offset-2 transition-colors hover:text-surface-300"
        >
          @chenglou/pretext
        </a>
      </p>
    </footer>
  );
}
