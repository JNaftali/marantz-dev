import { renderToReadableStream } from 'react-dom/server.edge';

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

function Page({ children, title }: React.PropsWithChildren<{ title?: string }>) {
	return (
		<html lang="en">
			<head>
				<meta charSet="UTF-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<title>{title ?? 'Hello, World!'}</title>
			</head>
			<body>{children}</body>
		</html>
	);
}
