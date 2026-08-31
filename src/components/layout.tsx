import type {ComponentChildren} from 'preact';
import {config} from '@kosmic/config';
import {kosmicServer} from '../server.ts';
import Footer from './footer.tsx';
import Header from './header.tsx';

export type Props = {
  readonly children: ComponentChildren;
  readonly title?: string;
  readonly description?: string;
  readonly env?: string;
  readonly ctx?: typeof kosmicServer.ctx;
  readonly scripts?: Array<{
    readonly src: string;
    readonly type?: string;
  }>;
};

/**
 Includes the stylesheet files emitted for the main Vite entry.
 */
function Css({files}: {readonly files?: string[] | undefined}) {
  if (!files) {
    return null;
  }

  return (
    <>
      {files.map(fileName => (
        <link key={fileName} rel='stylesheet' href={`/${fileName}`} />
      ))}
    </>
  );
}

/**
 Avoids emitting an empty production script when no manifest entry exists.
 */
function Script({file}: {readonly file?: string | undefined}) {
  if (file === undefined) {
    return null;
  }

  return <script type='module' src={`/${file}`} />;
}

/**
 Keeps the public site chrome and asset loading consistent across every page.
 */
export function Layout({
  children,
  scripts,
  title = 'Spencer Snyder',
  description = 'Notes on software, design, and building things for the web.',
  env = config.nodeEnv ?? 'development',
  ctx = kosmicServer.ctx,
}: Props) {
  const foundManifest = ctx.state.manifest?.['scripts/index.ts'];
  scripts ??= [];

  return (
    <html lang='en'>
      <head>
        <meta charset='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta name='description' content={description} />
        <title>{title}</title>
        <link rel='manifest' href='/site.webmanifest' />
        <link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon.png' />
        <link rel='icon' type='image/png' sizes='32x32' href='/favicon-32x32.png' />
        <link rel='icon' type='image/png' sizes='16x16' href='/favicon-16x16.png' />
        <link rel='icon' type='image/x-icon' href='/favicon.ico' />
        {env === 'production'
          ? (
            <>
              <Script file={foundManifest?.file} />
              <Css files={foundManifest?.css} />
            </>
          )
          : (
            <>
              <script type='module' src='http://localhost:5173/@vite/client' />
              <script type='module' src='http://localhost:5173/scripts/index.ts' />
              {scripts.map(({src, type = 'module'}) => (
                <script key={src} type={type} src={`http://localhost:5173/${src}`} />
              ))}
            </>
          )}
      </head>
      <body>
        <a className='skip-link' href='#main-content'>Skip to content</a>
        <div className='mx-auto min-h-screen max-w-7xl border-x-2 border-ink bg-paper'>
          <div className='grid h-3 grid-cols-[1fr_5rem_2rem] border-b-2 border-ink' aria-hidden='true'>
            <span className='bg-signal' />
            <span className='border-l-2 border-ink bg-paper' />
            <span className='border-l-2 border-ink bg-ink' />
          </div>
          <Header />
          <main id='main-content' className='min-h-[70vh]'>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

export default Layout;
