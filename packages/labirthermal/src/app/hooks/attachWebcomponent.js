import { loadLibScript } from '../../utils/libScriptElement';

/**
 * Initialize a webcomponent after its runtime is ready.
 *
 * @param {HTMLElement}                                   element Custom element.
 * @param {(element: HTMLElement) => (void|(() => void))} onReady Initialization callback.
 * @param {string}                                        tagName Custom element name.
 * @return {() => void} Cancels initialization or cleans up the callback.
 */
export const attachWebcomponent = ( element, onReady, tagName ) => {
	const registry = element.ownerDocument.defaultView.customElements;
	let cancelled = false;
	let cleanup;

	const initialize = () => {
		if ( cancelled ) {
			return;
		}
		if ( ! registry.get( tagName ) ) {
			throw new Error(
				`Custom element ${ tagName } was not registered.`
			);
		}
		registry.upgrade( element );
		cleanup = onReady( element );
	};

	if ( registry.get( tagName ) ) {
		initialize();
	} else {
		loadLibScript( element.ownerDocument, tagName )
			.then( initialize )
			.catch( ( error ) => {
				// eslint-disable-next-line no-console
				console.error(
					`Failed to initialize ${ tagName } preview:`,
					error
				);
			} );
	}

	return () => {
		cancelled = true;
		if ( typeof cleanup === 'function' ) {
			cleanup();
		}
	};
};
