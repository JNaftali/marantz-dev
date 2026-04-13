export function Page({ children, title, styles: extraStyles }: React.PropsWithChildren<{ title?: string; styles?: string[] }>) {
	const styles = ['/global.css', ...(extraStyles ?? [])];
	return (
		<html lang="en">
			<head>
				<meta charSet="UTF-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<title>{title ?? 'Hello, World!'}</title>
				{styles.map((url) => (
					<link rel="stylesheet" href={url} />
				))}
			</head>
			<body>{children}</body>
		</html>
	);
}

type ClassNamey = string | undefined | null | false | Record<string, null | undefined | boolean> | Array<ClassNamey>;

export function cn(...things: ClassNamey[]) {
	function inner(thing: ClassNamey): string[] {
		if (typeof thing === 'string') return [thing];
		if (typeof thing === 'undefined') return [];
		if (typeof thing === 'object' && !thing) return [];
		if (Array.isArray(thing)) return thing.flatMap(inner);
		if (typeof thing === 'object') return Object.entries(thing).flatMap(([str, bool]) => (bool ? [str] : []));
		return [];
	}
	const results = things.flatMap(inner);
	return results.length ? results.join(' ') : undefined;
}

export function Link({ ...props }: React.ComponentPropsWithRef<'a'>) {
	return <a target="_blank" {...props} className={cn(props.className, { 'dont-append-link': props.children === props.href })} />;
}
