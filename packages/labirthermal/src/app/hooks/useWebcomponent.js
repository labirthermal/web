import { useCallback, useRef } from '@wordpress/element';
import { attachWebcomponent } from './attachWebcomponent';

/**
 * Creates a React ref callback for a webcomponent
 * @param {(element: HTMLElement) => (void|(() => void))} onReady   Callback invoked when the webcomponent is ready
 * @param {string}                                        [tagName] Custom element to wait for; defaults to the element's tag.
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

			cleanupRef.current = attachWebcomponent(
				element,
				onReady,
				tagName || element.localName
			);
		},
		[ cleanupRef, onReady, tagName ]
	);
};
