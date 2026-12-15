import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { AppearencePanel } from '../utils/appearence/AppearencePanel';
import { useRegisterIframeScript } from '../utils/useRegisterIframeScript';
import Preview from './components/preview';
import Settings from './components/settings';
import './editor.scss';

export default function Edit( { attributes, setAttributes } ) {
	useRegisterIframeScript();

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Application settings', 'thermal-display' ) }
				>
					<Settings
						attributes={ attributes }
						setAttributes={ setAttributes }
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Appearance settings', 'thermal-display' ) }
					initialOpen={ false }
				>
					<AppearencePanel
						{ ...attributes }
						setter={ setAttributes }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...useBlockProps() }>
				<Preview attributes={ attributes } />
			</div>
		</>
	);
}
