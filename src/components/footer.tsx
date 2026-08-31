/**
 Closes every page with the same identity and visual edge as the header.
 */
export function Footer() {
  return (
    <footer className='grid border-t-2 border-ink md:grid-cols-[1fr_auto]'>
      <div className='px-5 py-12 sm:px-8 sm:py-16 lg:px-12'>
        <p className='text-3xl font-black tracking-[-0.055em] uppercase sm:text-4xl'>
          Spencer Snyder<span className='text-signal-text'>_</span>
        </p>
        <p className='mt-3 max-w-md text-sm leading-6'>
          Notes on software, systems, design, and the work between an idea and a useful thing.
        </p>
      </div>
      <div className='footer-panel'>
        <span>End of transmission</span>
        <span className='text-signal'>Built with Markdown</span>
      </div>
    </footer>
  );
}

export default Footer;
