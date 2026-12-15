import { useCallback, useMemo } from '@wordpress/element';
import { useWebcomponent } from '../../app/hooks/useWebcomponent';

export const useDropinPreview = ( {
	advancedpalettes,
	autohighlight,
	smooththermograms,
	smoothgraph,
} ) => {
	const managerSlug = useMemo( () => `dropin_${ Math.random() }`, [] );
	const onReady = useCallback(
		( element ) => {
			// Lit boolean attributes use presence, not the strings "true"/"false".
			element.toggleAttribute(
				'advanced-palettes',
				Boolean( advancedpalettes )
			);
			element.toggleAttribute(
				'autohighlight',
				Boolean( autohighlight )
			);
			element.toggleAttribute(
				'smooth-thermograms',
				Boolean( smooththermograms )
			);
			element.toggleAttribute( 'smooth-graph', Boolean( smoothgraph ) );
		},
		[ advancedpalettes, autohighlight, smooththermograms, smoothgraph ]
	);
	const webcomponentRef = useWebcomponent( onReady );

	return { managerSlug, webcomponentRef };
};
