import { AvailableThermalPalette, ThermalFileRequest, ThermalManager, ThermalRangeOrUndefined, ThermalRegistry, ThermalUnit } from "@labirthermal/core";
import { IElementWithManagerController, ManagerController } from "../controllers/ManagerController";
import { AbstractApp } from "./AbstractApp";
import { BtnVariants, IElementWithRegistryController, RegistryController } from "../index.export";
import { StructureRegistryManager } from "../structure/StrucureRegistryManager";
import { html } from "lit/static-html.js";
import { StructureGroupManager } from "../structure/StructureGroupManager";
import { css, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { property } from "lit/decorators/property.js";
import { state } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";



enum ThermalRegistryAppState {
    LOADING = "loading",
    ERROR = "error",
    REGISTRY = "registry",
    GROUP = "group",
    FILE = "file"
}


export class ThermalRegistryAppElement
    extends AbstractApp
    implements IElementWithRegistryController {

    static properties = {
        ...AbstractApp.properties,
        ...ManagerController.HOST_PROPERTIES,
        ...RegistryController.HOST_PROPERTIES
    }

    managerSlug!: string;
    managerObject!: ThermalManager;
    managerController: ManagerController = new ManagerController(this);
    palette!: AvailableThermalPalette;
    advancedPalettes: boolean = false;
    smoothThermograms: boolean = false;
    smoothGraph: boolean = false;
    tool: string = "inspect";
    unit!: ThermalUnit;

    registrySlug!: string;
    registryObject!: ThermalRegistry;
    registryController: RegistryController = new RegistryController(this);
    opacity!: number;
    min?: number | undefined;
    max?: number | undefined;
    from?: number | undefined;
    to?: number | undefined;
    highlight?: ThermalRangeOrUndefined;
    loading!: boolean;

    private structureRegistryManager!: StructureRegistryManager;


    @property({ type: String, reflect: true, attribute: "label" })
    public label?: string;

    @property({ type: String, reflect: true, attribute: "label-tooltip" })
    public labelTooltip?: string;

    @property({ type: String, reflect: true, attribute: "label-variant" })
    public labelVariant?: BtnVariants;

    @property({ type: String, reflect: true, attribute: "label-icon" })
    public labelIcon?: string;

    @property({ type: String, reflect: true, attribute: "label-icon-style" })
    public labelIconStyle?: string;





    /** The current state of the application is stored as public attribute for the purpose of CSS styling. Not intended to be overriden from the outside. */
    @property({ type: String, reflect: true, attribute: "app-state" })
    public appState: ThermalRegistryAppState = ThermalRegistryAppState.REGISTRY;

    /** The group that is being currently displayed is an internal state whose setting triggers rerender. */
    @state()
    private _activeGroup?: StructureGroupManager | undefined;

    /** The file that is being currently displayed is an internal state whose setting triggers rerender. */
    @state()
    private _activeFile?: ThermalFileRequest | undefined;


    connectedCallback() {
        super.connectedCallback();
        this.structureRegistryManager = StructureRegistryManager.fromElement(
            this,
            this
        );
    }

    static styles = css`
    
        :host {

            font-family: var(--thermal-font-family);
            font-size: var(--thermal-fs);

        }

        .editor {

            &.editor--content {
                padding-left: 3rem;
            }

            &.editor--toolbar {
                display: flex;
                align-items: center;
                gap: .5em;
                width: 100%;

                manager-tool-bar {
                    display: block;
                    width: 2em;
                    height: 2em;
                }

                .thermal-scale {
                    flex-grow: 1;
                }
            }

        }


        .list {
            display: grid;
            gap: .5rem;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        }

        .detail {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: .5em;
        }

        .thumbnail {

            border-radius: var(--thermal-radius) var(--thermal-radius) 0 0;
            border-color: var(--thermal-slate);
            border-style: solid;
            border-width: var(--thermal-border-width);

            background-color: red;

            overflow: hidden;

            cursor: pointer;

            header {

                background-color: var(--thermal-background);
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: .5em;

                .label {
                    background-color: yellow;
                    padding: .5rem;
                    flex-grow: 1;
                }

                .buttons {
                    display: flex;
                    gap: .5rem;
                    background-color: lightgray;
                }

            }

            file-canvas {
                display: block;
                margin: 0;
                padding: 0;
            }

            &.group {

            }

            &.file {

            }

        }

        
    
    `;




    private navigateToGroup(
        definition: StructureGroupManager
    ): void {
        this._activeGroup = definition;
        this._activeFile = undefined;
        this.appState = ThermalRegistryAppState.GROUP;
    }

    private navigateToFile(
        file: ThermalFileRequest
    ): void {
        this._activeFile = file;
        this.appState = ThermalRegistryAppState.FILE;
    }

    private navigateBackFromFileToGroup(): void {
        this._activeFile = undefined;
        this.appState = ThermalRegistryAppState.GROUP;
    }

    private navigateBackFromGroupToHome(): void {
        this._activeGroup = undefined;
        this.appState = ThermalRegistryAppState.REGISTRY;
    }






    private renderGroupThumbnail(
        definition: StructureGroupManager,
        file: ThermalFileRequest
    ): unknown {

        return this.renderThumbnail(
            "group",
            () => html`<div>${definition.label}</div>`,
            undefined,
            () => this.navigateToGroup(definition)
        );

    }

    private renderThumbnail(
        scopeClass: string,
        labelRenderer: () => unknown,
        buttonsRenderer?: () => unknown,
        onClick?: () => void,
        onEnter?: () => void,
        onLeave?: () => void
    ): unknown {

        const classes = {
            thumbnail: true,
            [scopeClass]: true
        }

        const buttons = buttonsRenderer
            ? html`<nav class="buttons">${buttonsRenderer()}</nav>`
            : nothing;

        const onEnterHandler = () => {
            console.log("mouseenter");
            onEnter?.();
            this.requestUpdate();
        }
        const onLeaveHandler = () => {
            console.log("mouseleave");
            onLeave?.();
            this.requestUpdate();
        }

        return html`<div 
            class=${classMap(classes)}
            @mouseenter=${onEnterHandler}
            @mouseleave=${onLeaveHandler}
            @focus=${onEnterHandler}
            @blur=${onLeaveHandler}
        >
            <header>
                <div 
                    class="label"
                    @click=${onClick}
                >${labelRenderer()}</div>
                ${buttons}
            </header>
            <file-canvas
                @click=${onClick}
            ></file-canvas>
        </div>`;
    }

    private renderContentFile(): unknown {
        return this.renderEditor(html`<div class="detail">
            <div>
                <file-canvas></file-canvas>
                <file-timeline></file-timeline>
            </div>
            <file-analysis-complex></file-analysis-complex>
        </div>`);
    }

    private renderContentGroup(
        group: StructureGroupManager
    ): unknown {

        return this.renderEditor(html`<div class="list">
            ${group.renderFilesWrappedInFileProviders(file => {
            return this.renderThumbnail(
                "file",
                () => html`<file-label></file-label>`,
                () => html`<file-info-button></file-info-button><file-download-dropdown></file-download-dropdown>`,
                () => this.navigateToFile(file)
            );
        })}
        </div>` );

    }

    private renderContentRegistry(): unknown {

        return html`<div class="list">
            ${this.structureRegistryManager.mapOrderedManagers(group => group.renderGroupThumbnail(this.renderGroupThumbnail.bind(this)))}
        </div>`;

    }

    private renderEditor(
        content: unknown
    ): unknown {
        return html`
        <div class="editor editor--toolbar" slot="pre">
            <manager-tool-bar></manager-tool-bar>
            <manager-palette-dropdown></manager-palette-dropdown>
            <registry-range-form></registry-range-form>
            <div class="thermal-scale">
                <registry-histogram expandable height="20px"></registry-histogram>
                <registry-range-slider></registry-range-slider>
                <registry-ticks-bar></registry-ticks-bar>
            </div>
        </div>
        <div class="editor editor--content">
            ${content}
        </div>
        `;
    }


    private getGroupSlug(
        groupManager: StructureGroupManager,
        scope: string,
        file?: ThermalFileRequest
    ) {

        const items: string[] = [
            groupManager.slug,
            scope
        ];

        if (file) {
            items.push(file.thermalUrl);
        }

        return items.join("__");

    }

    private appWrappersFn(): (content: unknown) => unknown {

        if (
            this.appState === ThermalRegistryAppState.FILE
            && this._activeGroup
            && this._activeFile
        ) {

            return (content: unknown) => html`<group-provider
                group-slug=${this.getGroupSlug(this._activeGroup!, "detail", this._activeFile!)}
                .autoclear=${true}
                style="display: contents;"
            >
                <file-provider
                    thermal=${this._activeFile!.thermalUrl}
                    visible=${ifDefined(this._activeFile!.visibleUrl)}
                    label=${ifDefined(this._activeFile!.label)}
                    style="display: contents;"
                    autoclear
                >
                    ${content}
                </file-provider>
            </group-provider>`;

        }

        else if (
            this.appState === ThermalRegistryAppState.GROUP
            && this._activeGroup
        ) {
            return (content: unknown) => html`<group-provider
                group-slug=${this.getGroupSlug(this._activeGroup!, "list")}
                autoclear-group
                style="display: contents;"
            >
                ${content}
            </group-provider>`;
        }

        return (content: unknown) => content;

    }


    private renderContentful(
        fileDetailRenderer: (group: StructureGroupManager, file: ThermalFileRequest) => unknown,
        groupDetailRenderer: (group: StructureGroupManager) => unknown,
        registryRenderer: () => unknown,
        errorOrLoadingRenderer: () => unknown
    ): unknown {


        if (
            this.appState === ThermalRegistryAppState.FILE
            && this._activeFile
            && this._activeGroup
        ) {
            return fileDetailRenderer(this._activeGroup!, this._activeFile!);
        }

        else if (
            this.appState === ThermalRegistryAppState.GROUP
            && this._activeGroup
        ) {
            return groupDetailRenderer(this._activeGroup!);
        }
        else if (
            this.appState === ThermalRegistryAppState.REGISTRY
        ) {
            return registryRenderer();
        }

        return errorOrLoadingRenderer();

    }



    private renderNavigationChunkGroup(
        group: StructureGroupManager
    ) {
        return html`<thermal-btn
            icon="folder"
            iconStyle="micro"
            variant="background"
            tooltip="Aktuálně zobrazená složka"
            slot="bar-pre"
        >
            ${group.label ?? group.slug}
        </thermal-btn>
        <thermal-btn
            plain
            slot="bar-pre"
        >
            ${group.files.length} files
        </thermal-btn>`;
    }

    private renderNavigationChunkBackButton(): unknown {

        if (this.appState !== ThermalRegistryAppState.GROUP && this.appState !== ThermalRegistryAppState.FILE) {
            return nothing;
        }

        let callback = () => { };

        let tooltip: string | undefined = undefined;

        if (this.appState == ThermalRegistryAppState.GROUP) {
            callback = () => this.navigateBackFromGroupToHome();
            tooltip = "Zpět na seznam všech složek";
        } else if (this.appState == ThermalRegistryAppState.FILE) {
            callback = () => this.navigateBackFromFileToGroup();
            tooltip = "Zpět do složky";
        }

        return html`<thermal-btn
            variant="foreground"
            tooltip=${ifDefined(tooltip)}
            @click=${callback}
            slot="bar-pre"
        >Zpět</thermal-btn>`;
    }

    private renderNavigationChunkRange(): unknown {

        if (this.appState !== ThermalRegistryAppState.GROUP && this.appState !== ThermalRegistryAppState.FILE) {
            return nothing;
        }

        return html`<manager-palette-dropdown slot="bar-pre"></manager-palette-dropdown>
        <registry-range-form slot="bar-pre"></registry-range-form>`;
    }

    private renderNavigationChunkFile(
        group: StructureGroupManager,
        file: ThermalFileRequest
    ) {
        return html`<thermal-btn
            icon="file"
            iconStyle="micro"
            variant="background"
            tooltip="Aktuálně zobrazený soubor"
            slot="bar-pre"
        >
            <file-label></file-label>
        </thermal-btn>`;
    }

    private renderFile(
        group: StructureGroupManager,
        file: ThermalFileRequest
    ): unknown {
        return [
            this.renderNavigationChunkGroup(group),
            this.renderNavigationChunkFile(group, file),
            this.renderNavigationChunkBackButton(),
            html`<file-download-dropdown slot="bar-pre"></file-download-dropdown>`,
            html`<file-info-button slot="bar-pre">Informace o souboru</file-info-button>`,
            this.renderContentFile()
        ];
    }

    private renderGroup(
        group: StructureGroupManager
    ): unknown {
        return [
            this.renderNavigationChunkGroup(group),
            this.renderNavigationChunkBackButton(),
            html`<group-download-dropdown slot="bar-pre"></group-download-dropdown>`,
            this.renderContentGroup(group)
        ];
    }

    private renderRegistry(): unknown {
        return this.renderContentRegistry();
    }





    private renderRoutedContent(): unknown {

        return this.renderContentful(
            this.renderFile.bind(this),
            this.renderGroup.bind(this),
            this.renderRegistry.bind(this),
            () => nothing
        );


    }










    render(): unknown {


        const label = this.label ?? "Radiometric files browser";
        const labelVariant = this.labelVariant ?? "foreground";

        // Assamble the wrapper fonction for the inner content of the thermal app
        const wrapper = this.appWrappersFn();



        return html`<thermal-app
            label=${label}
            labelVariant=${ifDefined(labelVariant)}
            labelIcon=${ifDefined(this.labelIcon)}
            labelIconStyle=${ifDefined(this.labelIconStyle)}
            labelTooltip=${ifDefined(this.labelTooltip)}

            .wrapperFn=${wrapper}
        >

            ${this.renderRoutedContent()}

        </thermal-app>`;
    }

}