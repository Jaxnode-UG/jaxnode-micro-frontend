import { useState } from 'react';

export default function ReactExample() {
	const [clicked, setClicked] = useState(0);

	return (
		<section className="rounded-2xl border border-sky-200/70 bg-gradient-to-br from-sky-50 to-white p-6 shadow-sm">
			<p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">React Component</p>
			<h2 className="mt-2 text-2xl font-bold text-sky-950">Click Tracker</h2>
			<p className="mt-2 text-sm text-sky-800/80">This component is rendered with React inside an Astro page.</p>

			<button
				type="button"
				onClick={() => setClicked((value) => value + 1)}
				className="mt-5 inline-flex items-center rounded-lg border border-sky-600 bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
			>
				Clicked {clicked} times
			</button>
		</section>
	);
}
