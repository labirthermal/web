import { useCallback, useRef } from '@wordpress/element';

/**
 * Creates a React ref callback for a webcomponent
 * @param {(element: HTMLElement) => (void|(() => void))} onReady   Callback invoked when the webcomponent is ready
 * @param {string}                                        [tagName] Custom element to wait for in the element's own window.
 * @return {(element: HTMLElement) => void} React ref callback
 */
export const useWebcomponent = ( onReady, tagName ) => {
	const cleanupRef = useRef();

	return useCallback(
		( element ) => {
			cleanupRef.current?.();
			cleanupRef.current = undefined;

			if ( ! element ) {
				return;
			}

			if ( ! tagName ) {
				const cleanup = onReady( element );
				if ( typeof cleanup === 'function' ) {
					cleanupRef.current = cleanup;
				}
				return;
			}

			const registry = element.ownerDocument.defaultView.customElements;
			let cancelled = false;
			let cleanup;

			cleanupRef.current = () => {
				cancelled = true;
				if ( typeof cleanup === 'function' ) {
					cleanup();
				}
			};

			const initialize = () => {
				if ( cancelled ) {
					return;
				}

				registry.upgrade( element );
				cleanup = onReady( element );
			};

			if ( registry.get( tagName ) ) {
				initialize();
			} else {
				registry
					.whenDefined( tagName )
					.then( initialize )
					.catch( ( error ) => {
						// eslint-disable-next-line no-console
						console.error(
							`Failed to initialize ${ tagName } preview:`,
							error
						);
					} );
			}
		},
		[ cleanupRef, onReady, tagName ]
	);
};
