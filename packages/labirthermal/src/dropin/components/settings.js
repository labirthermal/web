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
				label={ __( 'Label', 'labirthermal' ) }
				value={ attributes.label ?? '' }
				onChange={ ( label ) => setAttributes( { label } ) }
			/>
			<SelectControl
				label={ __( 'Colour palette', 'labirthermal' ) }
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
				label={ __( 'Temperature unit', 'labirthermal' ) }
				value={ attributes.unit }
				options={ [
					{ label: 'Celsius', value: 'C' },
					{ label: 'Fahrenheit', value: 'F' },
					{ label: 'Kelvin', value: 'K' },
				] }
				onChange={ ( unit ) => setAttributes( { unit } ) }
			/>
			<RangeControl
				label={ __( 'Thermogram opacity', 'labirthermal' ) }
				value={ attributes.opacity }
				min={ 0 }
				max={ 1 }
				step={ 0.01 }
				onChange={ ( opacity ) => setAttributes( { opacity } ) }
			/>
			<SelectControl
				label={ __( 'Initial analysis tool', 'labirthermal' ) }
				value={ attributes.tool }
				options={ [
					{
						label: __( 'Inspect', 'labirthermal' ),
						value: 'inspect',
					},
					{
						label: __( 'Add point', 'labirthermal' ),
						value: 'add-point',
					},
					{
						label: __( 'Add rectangle', 'labirthermal' ),
						value: 'add-rect',
					},
					{
						label: __( 'Add ellipse', 'labirthermal' ),
						value: 'add-ellipsis',
					},
					{ label: __( 'Edit', 'labirthermal' ), value: 'edit' },
				] }
				onChange={ ( tool ) => setAttributes( { tool } ) }
			/>
			<CheckboxControl
				label={ __( 'Advanced palettes', 'labirthermal' ) }
				checked={ attributes.advancedpalettes }
				onChange={ ( advancedpalettes ) =>
					setAttributes( { advancedpalettes } )
				}
			/>
			<CheckboxControl
				label={ __(
					'Highlight the selected file on hover',
					'labirthermal'
				) }
				checked={ attributes.autohighlight }
				onChange={ ( autohighlight ) =>
					setAttributes( { autohighlight } )
				}
			/>
			<CheckboxControl
				label={ __( 'Smooth thermograms', 'labirthermal' ) }
				checked={ attributes.smooththermograms }
				onChange={ ( smooththermograms ) =>
					setAttributes( { smooththermograms } )
				}
			/>
			<CheckboxControl
				label={ __( 'Smooth analysis graphs', 'labirthermal' ) }
				checked={ attributes.smoothgraph }
				onChange={ ( smoothgraph ) => setAttributes( { smoothgraph } ) }
			/>
		</>
	);
}
