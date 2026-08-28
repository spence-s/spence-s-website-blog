import type {PostSummary} from '../blog.ts';

export type Props = {
  readonly post: PostSummary;
};

/**
 Gives every post summary the same compact, keyboard-accessible card treatment.
 */
export function PostCard({post}: Props) {
  return (
    <article className='post-card'>
      <a className='post-card__link' href={`/posts/${post.slug}`}>
        <div className='flex items-center justify-between gap-4 font-mono text-xs font-bold uppercase tracking-[0.18em]'>
          <time dateTime={post.date}>{post.date.replaceAll('-', ' / ')}</time>
          <span aria-hidden='true'>↗</span>
        </div>
        <h2 className='mt-10 text-3xl leading-none font-black tracking-[-0.04em] uppercase sm:text-4xl'>
          {post.title}
        </h2>
        <p className='mt-5 max-w-prose text-base leading-7'>{post.description}</p>
        {post.tags.length > 0 && (
          <ul className='mt-8 flex flex-wrap gap-2' aria-label='Tags'>
            {post.tags.map(tag => (
              <li className='border-2 border-ink bg-paper px-2 py-1 font-mono text-xs font-bold uppercase' key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </a>
    </article>
  );
}

export default PostCard;
