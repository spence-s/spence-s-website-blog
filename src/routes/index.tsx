import type {Context} from '@kosmic/server';
import {getPosts} from '../blog.ts';
import Layout from '#components/layout.js';
import PostCard from '#components/post-card.js';

/**
 Serves the cacheable blog index from the repository's Markdown posts.
 */
export const get = async (ctx: Context) => {
  const posts = await getPosts();
  ctx.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');

  await ctx.render(<Layout title='Spencer Snyder — Software & Design'>
    <section className='hero-grid border-b-2 border-ink'>
      <div className='px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28'>
        <p className='section-label'>Software engineer / occasional writer</p>
        <h1 className='mt-6 max-w-5xl text-[clamp(2rem,7vw,6.5rem)] leading-[0.9] font-black tracking-[-0.06em] uppercase'>
          Ego.<br />Caffeine.<br /><span className='text-signal-text'>Static analysis.</span>
        </h1>
        <p className='mt-10 max-w-2xl text-lg leading-8 sm:text-xl'>
          Ideas, experiments, and practical lessons from building software for the web.
        </p>
      </div>
      <aside className='signal-panel' aria-label='Site topics'>
        <span>Code</span>
        <span>Systems</span>
        <span>Design</span>
      </aside>
    </section>

    <section className='px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28' aria-labelledby='latest-posts'>
      <div className='mb-12 flex items-end justify-between gap-6 border-b-2 border-ink pb-5'>
        <h2 id='latest-posts' className='text-2xl font-black tracking-[-0.04em] uppercase sm:text-3xl'>
          Latest writing
        </h2>
        <span className='font-mono text-sm font-bold'>({posts.length.toString().padStart(2, '0')})</span>
      </div>
      <div className='grid gap-8 lg:grid-cols-2'>
        {posts.map(post => <PostCard key={post.slug} post={post} />)}
      </div>
    </section>
  </Layout>);
};
