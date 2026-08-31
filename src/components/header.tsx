/**
 Keeps the site identity and primary navigation identical on every page.
 */
export function Header() {
  return (
    <header className='flex items-center justify-between gap-6 border-b-2 border-ink px-5 py-6 sm:px-8 sm:py-8 lg:px-12'>
      <a className='group flex items-center gap-2 sm:gap-3' href='/' aria-label='Spencer Snyder, home'>
        <span className='grid size-9 place-items-center bg-ink font-mono text-xs font-black text-paper transition-colors group-hover:bg-signal group-hover:text-ink sm:size-10' aria-hidden='true'>
          SS
        </span>
        <span className='text-base font-black tracking-[-0.05em] whitespace-nowrap uppercase sm:text-xl'>
          Spencer Snyder<span className='text-signal-text'>_</span>
        </span>
      </a>
      <nav aria-label='Primary navigation'>
        <a className='nav-link' href='/'>Writing</a>
      </nav>
    </header>
  );
}

export default Header;
