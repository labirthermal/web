import { useEffect } from '@wordpress/element';
import { loadLibScript } from './libScriptElement';

/**
 * Make sure the external library is loaded whenever any instance of this component is being edited
 */
export const useRegisterIframeScript = () => {
	useEffect( () => {
		loadLibScript( document ).catch( ( error ) => {
			// eslint-disable-next-line no-console
			console.error(
				'Failed to load LabIR webcomponents in the editor:',
				error
			);
		} );

		const allIframes = document.querySelectorAll( 'iframe' );

		for ( let i = 0; i < allIframes.length; i++ ) {
			const iframe = allIframes[ i ];

			if ( iframe.name === 'editor-canvas' ) {
				const doc = iframe.contentWindow.document;

				loadLibScript( doc ).catch( ( error ) => {
					// eslint-disable-next-line no-console
					console.error(
						'Failed to load LabIR webcomponents in the editor canvas:',
						error
					);
				} );
			}
		}
	}, [] );
};
