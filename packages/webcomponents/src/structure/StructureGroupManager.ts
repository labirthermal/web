import type { ThermalFileRequest } from "@labirthermal/core";
import { ifDefined } from "lit/directives/if-defined.js";
import { keyed } from "lit/directives/keyed.js";
import { repeat } from "lit/directives/repeat.js";
import type { StyleInfo} from "lit/directives/style-map.js";
import { styleMap } from "lit/directives/style-map.js";
import { html, nothing } from "lit/html.js";
import type { IElementWithRegistryController } from "../index.export";
import type { GroupDefinition} from "./StructureExtractor";
import { FilesOrder, FilesOrderby, StructureExtractor } from "./StructureExtractor";

export class StructureGroupManager {

    private static readonly INVISIBLE_ELEMENT_STYLE_MAP: Readonly<StyleInfo> = {
        display: "contents"
    }

    private _sortedFiles: ThermalFileRequest[] = [];

    private _previewFile?: ThermalFileRequest;

    private _groupMutationObserver: MutationObserver;

    private _rescanScheduled: boolean = false;

    private _revision: number = 0;

    public get slug(): string {
        return this._groupDefinition.slug;
    }

    public get label(): string | undefined {
        return this._groupDefinition.label;
    }

    public get orderby(): FilesOrderby {
        return this._groupDefinition.orderby;
    }

    public get order(): FilesOrder {
        return this._groupDefinition.order;
    }

    public get files(): ThermalFileRequest[] {
        return this._sortedFiles;
    }

    public get previewFile(): ThermalFileRequest | undefined {
        return this._previewFile;
    }

    public get sortedFiles(): ThermalFileRequest[] {
        return this._sortedFiles;
    }

    private static readonly OBSERVER_PROPS: MutationObserverInit = { 
        attributes: true, 
        attributeFilter: [
            StructureExtractor.GROUP_ATTRIBUTE_LABEL,
            StructureExtractor.GROUP_ATTRIBUTE_SLUG,
            StructureExtractor.GROUP_ATTRIBUTE_ORDERBY,
            StructureExtractor.GROUP_ATTRIBUTE_ORDER
        ],
        childList: true 
    };



    private constructor(
        private _renderRoot: IElementWithRegistryController,
        
        /** The HTML element that holds the group-definition attributes and the slotted file definitions */
        private _groupDefinitionElement: HTMLElement,

        private _groupDefinition: GroupDefinition,
        
    ) {

        this._sortedFiles = StructureGroupManager.getSortedFiles(this._groupDefinition.files ?? [], this._groupDefinition.orderby, this._groupDefinition.order);

        this._previewFile = this._sortedFiles.length > 0 ? this._sortedFiles[0] : undefined;

        // Append mutation observer to watch for changes in the group definition attributes
        this._groupMutationObserver = new MutationObserver(() => {

            this.scheduleRescan();

        });
        this._groupMutationObserver.observe(
            this._groupDefinitionElement, 
            StructureGroupManager.OBSERVER_PROPS
        );

    }

    public static fromElement(
        renderRoot: IElementWithRegistryController,
        groupDefinitionElement: HTMLElement
    ): StructureGroupManager | undefined {

        try {

            const definition = StructureExtractor.readGroupDefinition(groupDefinitionElement);

            const item = new StructureGroupManager(
                renderRoot,
                groupDefinitionElement,
                definition
            );

            return item;


        } catch (error) { //eslint-disable-line @typescript-eslint/no-unused-vars
            return undefined;
        }

    }

    public beforeDelete(): void {
        this._groupMutationObserver.disconnect();
    }

    private requestRootUpdate(): void {
        this._renderRoot.requestUpdate();
    }

    private scheduleRescan(): void {

        if (this._rescanScheduled) return;

        this._rescanScheduled = true;

        queueMicrotask(() => {

            this._rescanScheduled = false;

            const next = StructureExtractor.readGroupDefinition(
                this._groupDefinitionElement
            );

            if (
                StructureExtractor.groupDefinitionsEqual(
                    this._groupDefinition,
                    next
                )
            ) return;

            this._revision++;

            this._groupDefinition = next;
            this._sortedFiles = StructureGroupManager.getSortedFiles(next.files, next.orderby, next.order);

            this._previewFile = this._sortedFiles[0];

            console.log("Group definition changed:", this);

            this.requestRootUpdate();

        });

    }


    /**
     * Generate a new array of sorted files based on the current files and sort order/orderby.
     * 
     * Does not change any internal fields of this object - the cache needs to be assigned manually.
     */
    private static getSortedFiles(
        filesAsDefined: ThermalFileRequest[],
        orderby: FilesOrderby,
        order: FilesOrder
    ): ThermalFileRequest[] {

        const sortedFiles = filesAsDefined && filesAsDefined.length
            ? [...filesAsDefined]
            : [];

        // If sorted by label, do sort the files by their label property
        if (orderby === FilesOrderby.LABEL) {
            if (order === FilesOrder.ASC) {
                sortedFiles.sort((a, b) => (a.label || "").localeCompare(b.label || ""));
            } else {
                sortedFiles.sort((a, b) => (b.label || "").localeCompare(a.label || ""));
            }
        }

        // If sorted by definition...
        if (orderby === FilesOrderby.DEFINITION) {

            // If ASC, do nothing
            // If DESC, flip order of the sorted files
            if (order === FilesOrder.DESC) {
                sortedFiles.reverse();
            }

        }

        return sortedFiles;

    }

    /**
     * Renders the thumbnail of the group using a provided renderer function.
     * This method automatically renders the necessary hierarchy of isolated providers of the registry-provider, group-provider, and file-provider. The renderer function can use all webcomponents intended for nested usage within the file-provider context.
     * All providers are rendered with `display: contents;` style and everything will be cleared automatically whenever whenever the rendered webcomponents are removed from the DOM.
     */
    public renderGroupThumbnail(
        renderer: (
            groupDefinition: StructureGroupManager,
            previewFile: ThermalFileRequest
        ) => unknown
    ): unknown {

        if (!this._previewFile) {
            return nothing;
        }

        const registrySlug = this.slug + "_thumbnail_registry";

        const previewFile = this._previewFile;

        const style = styleMap(StructureGroupManager.INVISIBLE_ELEMENT_STYLE_MAP);

        return keyed(
            `${registrySlug}:${previewFile.thermalUrl}`,
            html`<registry-provider
                registry-slug="${registrySlug}"
                .autoclear=${true}
                style=${style}
            >

                ${this.renderThisGroupProvider(() => html`<file-provider
                        thermal=${previewFile.thermalUrl}
                        visible=${ifDefined(previewFile.visibleUrl)}
                        label=${ifDefined(previewFile.label)}
                        style=${style}
                    >
                        ${renderer(this, previewFile)}
                    </file-provider>`, true)}

            </registry-provider>`
        );

    }

    /** Renders the list of files using the provided renderer function */
    public renderFilesWrappedInFileProviders(
        renderer: (file: ThermalFileRequest) => unknown
    ) {

        if (!this._sortedFiles || !this._sortedFiles.length)
            return nothing;

        const style = styleMap(StructureGroupManager.INVISIBLE_ELEMENT_STYLE_MAP);

        return repeat(
            this._sortedFiles,
            file => file.thermalUrl,
            file => html`<file-provider
            thermal=${file.thermalUrl}
            visible=${ifDefined(file.visibleUrl)}
            label=${ifDefined(file.label)}
            style=${style}
        >
            ${renderer(file)}
        </file-provider>`);

    }

    public renderThisGroupProvider(
        contentRenderer: (group: StructureGroupManager) => unknown,
        autoclear: boolean = true,
        inlineStyles?: Readonly<StyleInfo>
    ): unknown {

        const mergedStyle = {
            ...StructureGroupManager.INVISIBLE_ELEMENT_STYLE_MAP,
            ...inlineStyles
        };

        const styles = styleMap(mergedStyle);

        return keyed(this._revision, html`<group-provider
            group-slug=${ifDefined(this.slug)}
            ?autoclear-group=${autoclear}
            style=${styles}
        >
            ${contentRenderer(this)}
        </group-provider>` );
    }

}