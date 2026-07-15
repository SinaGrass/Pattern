export function saveSVG() {
	const svgElement = document.querySelector('svg.svg-canvas');
	if (!svgElement) {
		console.error('No SVG element found!');
		return;
	}

	// Clone the element to avoid modifying the original one in the DOM
	const clonedSvg = svgElement.cloneNode(true);

	// Ensure overflow="hidden" is set, which helps some viewers respect the viewBox
	clonedSvg.setAttribute('overflow', 'hidden');

	// Handle clipping for tools like InDesign that might ignore the viewBox
	const viewBox = clonedSvg.getAttribute('viewBox');
	if (viewBox) {
		const [vx, vy, vw, vh] = viewBox.split(/\s+/).map(Number);

		// Add explicit width and height if missing, often helps InDesign with scaling
		if (!clonedSvg.hasAttribute('width')) clonedSvg.setAttribute('width', vw);
		if (!clonedSvg.hasAttribute('height')) clonedSvg.setAttribute('height', vh);

		// Create a unique ID for the clipPath to avoid conflicts
		const clipId = 'clip-' + Math.random().toString(36).substring(2, 9);

		// Create clipPath
		const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
		const clipPath = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
		clipPath.setAttribute('id', clipId);
		const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
		rect.setAttribute('x', vx);
		rect.setAttribute('y', vy);
		rect.setAttribute('width', vw);
		rect.setAttribute('height', vh);
		clipPath.appendChild(rect);
		defs.appendChild(clipPath);

		// Move all original children into a group that uses the clipPath
		const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
		g.setAttribute('clip-path', `url(#${clipId})`);

		// Keep track of original children
		const children = Array.from(clonedSvg.childNodes);

		// Clear clonedSvg and re-add defs and the new group
		clonedSvg.innerHTML = '';
		clonedSvg.appendChild(defs);
		clonedSvg.appendChild(g);

		// Append original children to the group
		children.forEach((child) => {
			g.appendChild(child);
		});
	}

	const serializer = new XMLSerializer();
	let source = serializer.serializeToString(clonedSvg);

	// Add name spaces.
	if (!source.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
		source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
	}
	if (!source.match(/^<svg[^>]+"http:\/\/www\.w3\.org\/1999\/xlink"/)) {
		source = source.replace(/^<svg/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"');
	}

	// Add XML declaration
	source = '<?xml version="1.0" standalone="no"?>\r\n' + source;

	const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source);

	// Create a link and trigger a download
	// the filename includes the current date and time in the format YYYYMMDD-HHMMSS
	const date = new Date();
	const y = date.getFullYear();
	const m = (date.getMonth() + 1).toString().padStart(2, '0');
	const d = date.getDate().toString().padStart(2, '0');
	const h = date.getHours().toString().padStart(2, '0');
	const min = date.getMinutes().toString().padStart(2, '0');
	const s = date.getSeconds().toString().padStart(2, '0');
	const actDateTime = `${y}${m}${d}-${h}${min}${s}`;

	const fileName = `pattern-${actDateTime}.svg`;
	const link = document.createElement('a');
	link.href = url;
	link.download = fileName;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
}