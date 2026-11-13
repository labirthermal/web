import {
	CheckboxControl,
	RangeControl,
	SelectControl,
	TextControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function Settings( { attributes, setAttributes } ) {
	return (
		<>
			<TextControl
				label={ __( 'Label', 'thermal-display' ) }
				value={ attributes.label ?? '' }
				onChange={ ( label ) => setAttributes( { label } ) }
			/>
			<SelectControl
				label={ __( 'Colour palette', 'thermal-display' ) }
				value={ attributes.palette }
				options={ [
					{ label: 'Iron', value: 'iron' },
					{ label: 'Jet', value: 'jet' },
					{ label: 'White hot', value: 'white_hot' },
					{ label: 'Black hot', value: 'black_hot' },
					{ label: 'Lava', value: 'lava' },
					{ label: 'Arctic', value: 'arctic' },
					{ label: 'Rainbow', value: 'rainbow' },
					{ label: 'Rainbow high contrast', value: 'rainbow_hc' },
				] }
				onChange={ ( palette ) => setAttributes( { palette } ) }
			/>
			<SelectControl
				label={ __( 'Temperature unit', 'thermal-display' ) }
				value={ attributes.unit }
				options={ [
					{ label: 'Celsius', value: 'C' },
					{ label: 'Fahrenheit', value: 'F' },
					{ label: 'Kelvin', value: 'K' },
				] }
				onChange={ ( unit ) => setAttributes( { unit } ) }
			/>
			<RangeControl
				label={ __( 'Thermogram opacity', 'thermal-display' ) }
				value={ attributes.opacity }
				min={ 0 }
				max={ 1 }
				step={ 0.01 }
				onChange={ ( opacity ) => setAttributes( { opacity } ) }
			/>
			<SelectControl
				label={ __( 'Initial analysis tool', 'thermal-display' ) }
				value={ attributes.tool }
				options={ [
					{
						label: __( 'Inspect', 'thermal-display' ),
						value: 'inspect',
					},
					{
						label: __( 'Add point', 'thermal-display' ),
						value: 'add-point',
					},
					{
						label: __( 'Add rectangle', 'thermal-display' ),
						value: 'add-rect',
					},
					{
						label: __( 'Add ellipse', 'thermal-display' ),
						value: 'add-ellipsis',
					},
					{ label: __( 'Edit', 'thermal-display' ), value: 'edit' },
				] }
				onChange={ ( tool ) => setAttributes( { tool } ) }
			/>
			<CheckboxControl
				label={ __( 'Advanced palettes', 'thermal-display' ) }
				checked={ attributes.advancedpalettes }
				onChange={ ( advancedpalettes ) =>
					setAttributes( { advancedpalettes } )
				}
			/>
			<CheckboxControl
				label={ __(
					'Highlight the selected file on hover',
					'thermal-display'
				) }
				checked={ attributes.autohighlight }
				onChange={ ( autohighlight ) =>
					setAttributes( { autohighlight } )
				}
			/>
			<CheckboxControl
				label={ __( 'Smooth thermograms', 'thermal-display' ) }
				checked={ attributes.smooththermograms }
				onChange={ ( smooththermograms ) =>
					setAttributes( { smooththermograms } )
				}
			/>
			<CheckboxControl
				label={ __( 'Smooth analysis graphs', 'thermal-display' ) }
				checked={ attributes.smoothgraph }
				onChange={ ( smoothgraph ) => setAttributes( { smoothgraph } ) }
			/>
		</>
	);
}
