import { Tooltip } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useDropinPreview } from '../hooks/useDropinPreview';

export default function Preview( { attributes } ) {
	const { managerSlug, webcomponentRef } = useDropinPreview( attributes );

	return (
		<Tooltip
			text={ __( 'Click to edit', 'thermal-display' ) }
			delay={ 300 }
			hideOnClick={ false }
		>
			<div>
				<div className="thermal__content-editor__container">
					<div>
						<thermal-dropin-app
							ref={ webcomponentRef }
							manager-slug={ managerSlug }
							style={ { pointerEvents: 'none' } }
							label={ attributes.label }
							palette={ attributes.palette }
							unit={ attributes.unit }
							opacity={ attributes.opacity }
							tool={ attributes.tool }
							skin={ attributes.skin }
							lines={ attributes.lines }
							corners={ attributes.corners }
						></thermal-dropin-app>
					</div>
					<div className="thermal__content-editor__wrapper">
						<div>
							{ __(
								'Edit parameters in the sidebar.',
								'thermal-display'
							) }
						</div>
					</div>
				</div>
			</div>
		</Tooltip>
	);
}
