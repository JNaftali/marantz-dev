import { renderToReadableStream } from 'react-dom/server.edge';
import { Page } from './utils';

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);
		switch (url.pathname) {
			case '/':
				return new Response(
					await renderToReadableStream(
						<Page>
							<h1>ohai</h1>
						</Page>,
					),
				);
			case '/resume':
				return new Response(await renderToReadableStream(await import('./resume').then(({ default: Page }) => <Page />)));
			default:
				return new Response(
					await renderToReadableStream(
						<Page title="Not Found">
							<h1>U lost, bro?</h1>
						</Page>,
					),
					{ status: 404 },
				);
		}
	},
} satisfies ExportedHandler<Env>;
