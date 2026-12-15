const scriptId = 'labirthermal_frontend_js';
const scriptLoadKey = Symbol.for( 'labirthermal.webcomponents.scriptLoad' );

/**
 * Create the web component runtime script element.
 *
 * @param {Document} document Editor document.
 * @return {HTMLScriptElement} The runtime script element.
 */
const createLibScriptElement = ( document ) => {
	const scriptElement = document.createElement( 'script' );
	scriptElement.type = 'module';
	if ( ! document.getElementById( scriptId ) ) {
		scriptElement.id = scriptId;
	}
	scriptElement.src = window.labirthermalScriptUrl;

	return scriptElement;
};

/**
 * Load the webcomponents runtime once in the given document.
 *
 * @param {Document} document  Editor document.
 * @param {string}   [tagName] Element whose registration indicates readiness.
 * @return {Promise<void>} Resolves after the script loads.
 */
export const loadLibScript = ( document, tagName = 'file-provider' ) => {
	const registry = document.defaultView.customElements;
	if ( registry.get( tagName ) ) {
		return Promise.resolve();
	}

	const scriptUrl = window.labirthermalScriptUrl;
	if ( ! scriptUrl ) {
		return Promise.reject(
			new Error( 'The LabIR webcomponents script URL is not available.' )
		);
	}

	const expectedUrl = new URL( scriptUrl, document.baseURI );
	const existing = Array.from( document.scripts ).find( ( script ) => {
		if ( ! script.src ) {
			return false;
		}
		const url = new URL( script.src );
		return (
			url.origin === expectedUrl.origin &&
			url.pathname === expectedUrl.pathname
		);
	} );
	if ( existing ) {
		if ( existing[ scriptLoadKey ] ) {
			return existing[ scriptLoadKey ];
		}

		return new Promise( ( resolve, reject ) => {
			const cleanup = () => {
				existing.removeEventListener( 'load', onLoad );
				existing.removeEventListener( 'error', onError );
			};
			const onLoad = () => {
				if ( ! registry.get( tagName ) ) {
					cleanup();
					reject(
						new Error(
							`Custom element ${ tagName } was not registered.`
						)
					);
				}
			};
			const onError = () => {
				cleanup();
				reject( new Error( `Failed to load ${ existing.src }` ) );
			};
			existing.addEventListener( 'load', onLoad, { once: true } );
			existing.addEventListener( 'error', onError, { once: true } );
			registry.whenDefined( tagName ).then( () => {
				cleanup();
				resolve();
			} );
		} );
	}

	const script = createLibScriptElement( document );
	script[ scriptLoadKey ] = new Promise( ( resolve, reject ) => {
		script.addEventListener( 'load', () => resolve(), { once: true } );
		script.addEventListener(
			'error',
			() => reject( new Error( `Failed to load ${ script.src }` ) ),
			{ once: true }
		);
	} );
	document.head.appendChild( script );
	return script[ scriptLoadKey ];
};
