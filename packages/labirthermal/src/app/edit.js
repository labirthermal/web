import {
	InspectorControls,
	MediaUploadCheck,
	useBlockProps,
} from '@wordpress/block-editor';
import { useIdentificator } from '../utils/useIdentificator';
import {
	Button,
	ButtonGroup,
	CheckboxControl,
	PanelBody,
	RangeControl,
	SelectControl,
	TextControl,
} from '@wordpress/components';
import { useMemo, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { AnalysisEditorModal } from '../utils/analysisEditor/AnalysisEditorModal';
import { useAnalysisEditor } from '../utils/analysisEditor/useAnalysisEditor';
import { AppearencePanel } from '../utils/appearence/AppearencePanel';
import { EditorModal } from '../utils/editor/EditorModal';
import { useRegisterIframeScript } from '../utils/useRegisterIframeScript';
import Change from './components/change';
import Empty from './components/empty';
import Field from './components/field';
import Ms from './components/ms';
import Palettes from './components/palette';
import Preview from './components/preview';
import Range from './components/range';
import Speed from './components/speed';
import Thumbnail from './components/thumbnail';
import Unit from './components/unit';
import Visible from './components/visible';
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @param {Object}                       props               Block editor props.
 * @param {Object}                       props.attributes    Block attributes.
 * @param {(attributes: Object) => void} props.setAttributes Updates block attributes.
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const ID = useIdentificator();

	/** Register the webcomponents if not already */
	useRegisterIframeScript();

	const {
		palette,
		thermal,
		opacity,
		visible,
		label,
		author,
		license,
		from,
		to,
		ms,
		speed,
		unit,
	} = attributes;

	const [ hasEditor, setHasEditor ] = useState( false );
	const [ isSequence, setIsSequence ] = useState( false );

	const { open, setOpen } = useAnalysisEditor();

	return (
		<>
			{ hasEditor === true && (
				<EditorModal
					attributes={ attributes }
					setAttributes={ setAttributes }
					onClose={ setHasEditor }
				/>
			) }

			{ open === true && (
				<AnalysisEditorModal
					thermal={ thermal }
					open={ open }
					setOpen={ setOpen }
					attributes={ attributes }
					setAttributes={ setAttributes }
				/>
			) }

			<MediaUploadCheck>
				<InspectorControls>
					<PanelBody
						title={ __( 'Thermal file', 'labirthermal' ) }
						initialOpen={ true }
					>
						{ thermal && (
							<Thumbnail
								ID={ ID }
								thermal={ thermal }
								palette={ palette }
								from={ from }
								to={ to }
								setIsSequence={ setIsSequence }
								ms={ ms }
								unit={ unit }
							/>
						) }

						<div
							style={ {
								marginBottom: '1rem',
								marginTop: thermal ? '1rem' : '0',
							} }
						>
							<ButtonGroup>
								<Change
									attributes={ attributes }
									setAttributes={ setAttributes }
								/>

								{ thermal && (
									<Button
										variant="secondary"
										size="compact"
										onClick={ () => setHasEditor( true ) }
									>
										{ __( 'Editor', 'labirthermal' ) }
									</Button>
								) }
							</ButtonGroup>
						</div>
					</PanelBody>

					<PanelBody
						title={ __( 'Visible file', 'labirthermal' ) }
						initialOpen={ false }
					>
						<div>
							{ visible && <img src={ visible } alt="" /> }

							<Visible
								attributes={ attributes }
								setAttributes={ setAttributes }
							/>
						</div>

						{ visible && (
							<div style={ { paddingTop: '1rem' } }>
								<RangeControl
									__nextHasNoMarginBottom
									label={ __(
										'IR image opacity',
										'labirthermal'
									) }
									help={ __(
										'If a visible file is provided, you can set the initial transparency of the thermal file.',
										'thermal-display'
									) }
									value={ opacity }
									onChange={ ( value ) =>
										setAttributes( { opacity: value } )
									}
									min={ 0 }
									max={ 1 }
									step={ 0.01 }
								/>
							</div>
						) }
					</PanelBody>

					<PanelBody
						title={ __( 'Information', 'labirthermal' ) }
						initialOpen={ false }
					>
						<TextControl
							label={ __( 'Label', 'labirthermal' ) }
							help={ __(
								'Label appears on the black button on top & left of the app.',
								'labirthermal'
							) }
							value={ label || '' }
							onChange={ ( value ) =>
								setAttributes( { label: value } )
							}
						/>

						<TextControl
							label={ __( 'Author', 'labirthermal' ) }
							value={ author || '' }
							onChange={ ( value ) =>
								setAttributes( { author: value } )
							}
						/>

						<TextControl
							label={ __( 'License', 'labirthermal' ) }
							value={ license || '' }
							onChange={ ( value ) =>
								setAttributes( { license: value } )
							}
						/>
					</PanelBody>

					<PanelBody
						title={ __(
							'Application settings',
							'labirthermal'
						) }
						initialOpen={ false }
					>
						<SelectControl
							label={ __(
								'Initial analysis tool',
								'labirthermal'
							) }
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
									label: __(
										'Add rectangle',
										'labirthermal'
									),
									value: 'add-rect',
								},
								{
									label: __(
										'Add ellipse',
										'labirthermal'
									),
									value: 'add-ellipsis',
								},
								{
									label: __( 'Edit', 'labirthermal' ),
									value: 'edit',
								},
							] }
							onChange={ ( value ) =>
								setAttributes( { tool: value } )
							}
						/>
						<CheckboxControl
							label={ __(
								'Show fullscreen button',
								'labirthermal'
							) }
							checked={ attributes.showfullscreen }
							onChange={ ( value ) =>
								setAttributes( { showfullscreen: value } )
							}
						/>
						<CheckboxControl
							label={ __(
								'Smooth thermograms',
								'labirthermal'
							) }
							checked={ attributes.smooththermograms }
							onChange={ ( value ) =>
								setAttributes( { smooththermograms: value } )
							}
						/>
						<CheckboxControl
							label={ __(
								'Smooth analysis graphs',
								'labirthermal'
							) }
							checked={ attributes.smoothgraph }
							onChange={ ( value ) =>
								setAttributes( { smoothgraph: value } )
							}
						/>
						<CheckboxControl
							label={ __(
								'Highlight the active file range',
								'labirthermal'
							) }
							checked={ attributes.autohighlight }
							onChange={ ( value ) =>
								setAttributes( { autohighlight: value } )
							}
						/>
						<CheckboxControl
							label={ __(
								'Allow analysis editing',
								'labirthermal'
							) }
							checked={ attributes.interactiveanalysis }
							onChange={ ( value ) =>
								setAttributes( { interactiveanalysis: value } )
							}
						/>
					</PanelBody>

					<PanelBody
						title={ __(
							'Thermal display settings',
							'labirthermal'
						) }
						initialOpen={ false }
					>
						<Field
							label={ __( 'Thermal range', 'labirthermal' ) }
							description={ __(
								'Adjust the default thermal range.',
								'labirthermal'
							) }
						>
							<Range
								ID={ ID }
								unit={ unit }
								setAttributes={ setAttributes }
							/>
						</Field>

						<Field
							label={ __( 'Colour palette', 'labirthermal' ) }
							description={ __(
								'Select the colour palette for the thermal display.',
								'labirthermal'
							) }
						>
							<Palettes
								ID={ ID }
								palette={ palette }
								unit={ unit }
								setAttributes={ setAttributes }
							/>
						</Field>

						<Field
							label={ __( 'Thermal Unit', 'labirthermal' ) }
							description={ __(
								'Select the unit for the thermal display.',
								'labirthermal'
							) }
						>
							<Unit
								ID={ ID }
								unit={ unit }
								setAttributes={ setAttributes }
							/>
						</Field>
					</PanelBody>

					{ isSequence && (
						<PanelBody
							title={ __(
								'Playback settings',
								'labirthermal'
							) }
							initialOpen={ false }
						>
							<Ms
								ID={ ID }
								attributes={ attributes }
								setAttributes={ setAttributes }
							/>
							<Speed
								speed={ speed }
								setAttributes={ setAttributes }
							/>
						</PanelBody>
					) }

					<PanelBody
						title={ __( 'Appearance settings', 'labirthermal' ) }
						initialOpen={ false }
					>
						<AppearencePanel
							{ ...attributes }
							setter={ setAttributes }
						/>
					</PanelBody>
				</InspectorControls>
			</MediaUploadCheck>

			{ /** The content to be displayed in the block editor */ }

			<div { ...useBlockProps() }>
				{ thermal ? (
					<Preview attributes={ attributes } ID={ ID } />
				) : (
					<Empty
						attributes={ attributes }
						setAttributes={ setAttributes }
					/>
				) }
			</div>
		</>
	);
}
