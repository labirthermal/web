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
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";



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
        if (!this.structureRegistryManager) {
            this.structureRegistryManager = StructureRegistryManager.fromElement(
                this,
                this
            );
        }
    }

    static styles = css`
    
        :host {

            font-family: var(--thermal-font-family);
            font-size: var(--thermal-fs);

        }

        .editor {

            &.editor--content {
                padding-left: 3em;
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
            gap: .5em;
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
                    padding: .5em;
                    flex-grow: 1;
                    display: flex;
                    align-items: center;
                    gap: .5em;

                    thermal-icon {
                        display: inline-block;
                        width: 1em;
                        height: 1em;
                    }
                }

                .buttons {
                    display: flex;
                    gap: .5em;
                    padding-right: .5em;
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

        .count {

            display: inline-flex;
            align-items: center;
            gap: .25em;
            opacity: .6;

            thermal-icon {
                width: 1em;
                height: 1em;
                display: inline-block;
            }

        }

        
    
    `;




    private navigateToGroup(
        definition: StructureGroupManager
    ): void {
        this.clearRouteRange();
        this._activeGroup = definition;
        this._activeFile = undefined;
        this.appState = ThermalRegistryAppState.GROUP;
    }

    private navigateToFile(
        file: ThermalFileRequest
    ): void {
        this.clearRouteRange();
        this._activeFile = file;
        this.appState = ThermalRegistryAppState.FILE;
    }

    private navigateBackFromFileToGroup(): void {
        this.clearRouteRange();
        this._activeFile = undefined;
        this.appState = ThermalRegistryAppState.GROUP;
    }

    private navigateBackFromGroupToHome(): void {
        this.clearRouteRange();
        this._activeGroup = undefined;
        this.appState = ThermalRegistryAppState.REGISTRY;
    }

    private clearRouteRange(): void {
        this.registryObject?.range.imposeRange(undefined);
    }






    private renderGroupThumbnail(
        definition: StructureGroupManager,
        file: ThermalFileRequest
    ): unknown {

        return this.renderThumbnail(
            "group",
            "folder",
            "outline",
            () => html`<div>${definition.label}</div>`,
            () => this.renderGroupFileCount(definition),
            () => this.navigateToGroup(definition)
        );

    }

    private renderThumbnail(
        scopeClass: string,
        icon: string,
        iconStyle: string,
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
                >
                    <thermal-icon
                        icon=${icon}
                        variant=${iconStyle}
                        style="width: 1em; height: 1em;"
                    ></thermal-icon>
                    ${labelRenderer()}
                </div>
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
                "image",
                "outline",
                () => html`<file-label></file-label>`,
                () => html`<file-info-button size="sm">
                    <thermal-btn 
                        slot="invoker" 
                        size="sm" 
                        variant="background" 
                        icon="info" 
                        iconStyle="outline"
                        plain
                        tooltip="Information about the file"
                    ></thermal-btn>
                </file-info-button>`,
                () => this.navigateToFile(file)
            );
        })}
        </div>` );

    }

    private renderContentRegistry(): unknown {

        return html`<div class="list">
            ${repeat(
                this.structureRegistryManager.mapOrderedManagers(group => group),
                group => group,
                group => group.renderGroupThumbnail(this.renderGroupThumbnail.bind(this))
            )}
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

        let routeKey: string = this.appState;

        if (this.appState === ThermalRegistryAppState.FILE && this._activeGroup && this._activeFile) {
            routeKey = this.getGroupSlug(this._activeGroup, "detail", this._activeFile);
        } else if (this.appState === ThermalRegistryAppState.GROUP && this._activeGroup) {
            routeKey = this.getGroupSlug(this._activeGroup, "list");
        }

        if (
            this.appState === ThermalRegistryAppState.FILE
            && this._activeGroup
            && this._activeFile
        ) {

            return (content: unknown) => keyed(routeKey, html`<group-provider
                group-slug=${this.getGroupSlug(this._activeGroup!, "detail", this._activeFile!)}
                autoclear-group
                style="display: contents;"
            >
                <file-provider
                    thermal=${this._activeFile!.thermalUrl}
                    visible=${ifDefined(this._activeFile!.visibleUrl)}
                    label=${ifDefined(this._activeFile!.label)}
                    style="display: contents;"
                >
                    ${content}
                </file-provider>
            </group-provider>`);

        }

        else if (
            this.appState === ThermalRegistryAppState.GROUP
            && this._activeGroup
        ) {
            return (content: unknown) => keyed(routeKey, html`<group-provider
                group-slug=${this.getGroupSlug(this._activeGroup!, "list")}
                autoclear-group
                style="display: contents;"
            >
                ${content}
            </group-provider>`);
        }

        return (content: unknown) => keyed(routeKey, content);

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

        let variant: BtnVariants = "background";
        let tooltip: string = "Aktuálně zobrazená složka";
        let interactive: boolean = false;
        let callback: undefined | (() => void ) = undefined;

        if (this.appState === ThermalRegistryAppState.FILE) {
            variant = "default";
            tooltip = `Zpět do složky '${group.label ?? group.slug}'.`;
            interactive = true;
            callback = () => this.navigateBackFromFileToGroup();
        }

        return html`<thermal-btn
            icon="folder"
            iconStyle="micro"
            variant=${variant}
            tooltip=${tooltip}
            slot="bar-pre"
            ?interactive=${interactive}
            @click=${callback}
        >
            ${group.label ?? group.slug}
            ${this.renderGroupFileCount(group)}
        </thermal-btn>`;
    }

    private renderGroupFileCount(
        group: StructureGroupManager
    ): unknown {

        return this.renderCount(
            group.files.length,
            "image",
            "micro"
        );

    }

    private renderRegistryFolderCount(): unknown {
        return this.renderCount(
            this.structureRegistryManager.numGroups,
            "folder",
            "micro"
        );
    }

    private renderCount(
        count: number,
        icon: string,
        iconStyle: string
    ): unknown {

        return html`<span class="count">
            ${count}x
            <thermal-icon icon=${icon} variant=${iconStyle}></thermal-icon>
        </span>`;

    }

    private renderSeparator(): unknown {
        return html`<thermal-icon
            icon="right"
            variant="micro"
            style="width: 1em; height: 1em;"
            slot="bar-pre"
        ></thermal-icon>`;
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
            tooltip = `Zpět do složky '${this._activeGroup?.label ?? this._activeGroup?.slug}'.`;
        }

        return html`<thermal-btn
            variant="foreground"
            tooltip=${ifDefined(tooltip)}
            @click=${callback}
            slot="bar-pre"
            icon="close"
            iconStyle="micro"
        >${this.t("close")}</thermal-btn>`;
    }

    private renderNavigationChunkFile() {
        return html`<thermal-btn
            icon="image"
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
            this.renderSeparator(),
            this.renderNavigationChunkGroup(group),
            this.renderSeparator(),
            this.renderNavigationChunkFile(),
            this.renderNavigationChunkBackButton(),
            html`<file-download-dropdown slot="bar-pre"></file-download-dropdown>`,
            file.visibleUrl
                ? html`<registry-opacity-slider slot="bar-pre"></registry-opacity-slider>`
                : nothing,
            html`<file-info-button slot="bar-pre">Informace o souboru</file-info-button>`,
            this.renderContentFile()
        ];
    }

    private renderGroup(
        group: StructureGroupManager
    ): unknown {
        return [
            this.renderSeparator(),
            this.renderNavigationChunkGroup(group),
            this.renderNavigationChunkBackButton(),
            html`<group-download-dropdown slot="bar-pre"></group-download-dropdown>`,
            group.files.some(file => Boolean(file.visibleUrl))
                ? html`<registry-opacity-slider slot="bar-pre"></registry-opacity-slider>`
                : nothing,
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



    private renderLabel(): unknown {

        const label = this.label ?? "IR file collection";

        if (this.appState === ThermalRegistryAppState.REGISTRY) {
            return html`<thermal-btn
                slot="label"
                variant="background"
                icon="folder"
                iconStyle="micro"
                non-interactive
            >
                ${label}
                ${this.renderRegistryFolderCount()}
            </thermal-btn>`;
        }



        const options = this.structureRegistryManager.mapOrderedManagers(group => html`<thermal-btn 
            icon="folder"
            iconStyle="micro"
            variant=${this._activeGroup && this._activeGroup.slug === group.slug ? "background" : "default"}
            slot="option"
            align="left"
            @click=${() => this.navigateToGroup(group)}
        >
            ${group.label ?? group.slug}
            ${this.renderGroupFileCount(group)}
        </thermal-btn>`);

        return html`<thermal-dropdown 
            slot="label"
            variant="default"
            icon="folder"
            iconStyle="micro"
        >
            <span slot="invoker">
                ${label}
                ${this.renderRegistryFolderCount()}
            </span>

            <thermal-btn
                slot="option"
                variant="foreground"
                align="left"
                icon="left"
                iconStyle="outline"
                @click=${() => this.navigateBackFromGroupToHome()}
            >Show all folders</thermal-btn>

            ${options}
        </thermal-dropdown>`;


    }






    render(): unknown {


        const label = this.label ?? "Radiometric files collection";
        let labelTooltip: string | undefined = undefined;
        let labelVariant: BtnVariants = "background";
        let labelCallback: (() => void) | undefined = undefined;

        if ( 
            ( this.appState === ThermalRegistryAppState.GROUP && this._activeGroup )
            ||
            ( this.appState === ThermalRegistryAppState.FILE && this._activeFile )
        ) {
            labelVariant = "default";
            labelCallback = () => this.navigateBackFromGroupToHome();
            labelTooltip = "Zpět na všechny složky";
        }

        // Assamble the wrapper fonction for the inner content of the thermal app
        const wrapper = this.appWrappersFn();



        const content = html`<thermal-app
            label=${label}
            labelVariant=${ifDefined(labelVariant)}
            .onlabel=${labelCallback}
            labelIcon="folder"
            labelIconStyle="outline"
            labelTooltip=${ifDefined(labelTooltip)}
        >

            ${this.renderLabel()}

            ${this.renderRoutedContent()}

        </thermal-app>`;

        return wrapper(content);
    }

}