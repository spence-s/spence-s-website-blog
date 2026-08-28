import type {Context, Next} from '@kosmic/server';
import Layout from '#components/layout.js';
/**
 Render a tiny landing page with auth links.
 */
export const get = async (ctx: Context, next: Next) =>
  ctx.render(
    <Layout title="Auth Template">
      <main className="page-shell">
        <section className="card">
          <h1>Spencer Snyder</h1>
          <p className="lead"></p>

          <div className="button-row"></div>
        </section>
      </main>
    </Layout>,
  );
