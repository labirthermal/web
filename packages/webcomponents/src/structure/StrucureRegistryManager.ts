import type { IElementWithRegistryController } from "../controllers/RegistryController";
import { StructureExtractor } from "./StructureExtractor";
import { StructureGroupManager } from "./StructureGroupManager";

export class StructureRegistryManager {

    /** Map of group definition elements to their corresponding managers */
    private _map: Map<HTMLElement, StructureGroupManager> = new Map();

    /** Internal array of ordered group managers */
    private _orderedGroupManagers: StructureGroupManager[] = [];

    private _registryMutationObserver: MutationObserver;

    private _cachedOnConnectCallback!: () => void;
    private _cachedOnDisconnectCallback!: () => void;

    /** Number of currently tracked group managers */
    public get numGroups() {
        return this._orderedGroupManagers.length;
    }

    private static readonly OBSERVER_PROPS: MutationObserverInit = { childList: true, subtree: false };

    private constructor(
        private readonly _renderRoot: IElementWithRegistryController,
        private readonly _registryDefinitionElement: HTMLElement
    ) {

        this.rescanGroupsDefinitions();

        // Define the mutation observer
        this._registryMutationObserver = new MutationObserver(() => {
            this.rescanGroupsDefinitions();
        });

        // Enable the mutation observer
        this._registryMutationObserver.observe(
            this._registryDefinitionElement,
            StructureRegistryManager.OBSERVER_PROPS
        );

        // Cache the anonymous functions for the connect and disconnect callbacks
        this._cachedOnConnectCallback = this._onRootConnected.bind(this);
        this._cachedOnDisconnectCallback = this._onRootDisconnected.bind(this);

        // Add a listener for the structural changes before disconnection
        this._renderRoot.onConnect.add(
            this._renderRoot.UUID + "__structure_registry",
            this._cachedOnConnectCallback
        );

        // Remove the listener for the structural changes before disconnection
        this._renderRoot.onDisconnect.add(
            this._renderRoot.UUID + "__structure_registry",
            this._cachedOnDisconnectCallback
        );

    }

    public static fromElement(
        renderRoot: IElementWithRegistryController,
        registryDefinitionElement: HTMLElement
    ) {
        return new StructureRegistryManager(renderRoot, registryDefinitionElement);
    }

    private _onRootConnected() {

        this.rescanGroupsDefinitions();

        this._registryMutationObserver.observe(
            this._registryDefinitionElement,
            StructureRegistryManager.OBSERVER_PROPS
        );
    }

    private _onRootDisconnected() {

        // Disconnect the observers in group managers before deletion
        for (const groupManager of this._map.values()) {
            groupManager.beforeDelete();
        }

        // Delete all managers - so that they can be recreated later
        this._map.clear();

        // Clear the ordered group managers array before disconnect
        this._orderedGroupManagers.length = 0;

        this._registryMutationObserver.disconnect();
    }

    private rescanGroupsDefinitions() {

        const groupDefinitionElements = StructureExtractor.getSlottedGroupElements(this._registryDefinitionElement);

        const existingGroupDefinitionElements = new Set<HTMLElement>(this._map.keys());

        for (const groupDefinitionElement of groupDefinitionElements) {

            // If the group definition element already exists in the map...
            if (existingGroupDefinitionElements.has(groupDefinitionElement)) {
                existingGroupDefinitionElements.delete(groupDefinitionElement);
                continue; // Skip to the next group definition element
            }

            // If the group definition element is new, create a StructureGroupManager for it
            const groupManager = StructureGroupManager.fromElement(
                this._renderRoot,
                groupDefinitionElement
            );

            if (groupManager) {
                this._map.set(
                    groupDefinitionElement, 
                    groupManager
                );
            }

        }

        // Remove any group definition elements that no longer exist
        for (const obsoleteElement of existingGroupDefinitionElements) {
            const groupManager = this._map.get(obsoleteElement);
            if (groupManager) {
                groupManager.beforeDelete();
            }
            this._map.delete(obsoleteElement);
        }

        const nextOrderedGroupManagers = groupDefinitionElements
            .map(element => this._map.get(element))
            .filter((manager): manager is StructureGroupManager => manager !== undefined);

        const orderedManagersChanged =
            nextOrderedGroupManagers.length !== this._orderedGroupManagers.length ||
            nextOrderedGroupManagers.some(
                (manager, index) => manager !== this._orderedGroupManagers[index]
            );

        if (orderedManagersChanged) {
            this._orderedGroupManagers = nextOrderedGroupManagers;
            this.requestRootUpdate();
            this._renderRoot.log("Registry ordered group managers changed", this._map);
        }

    }

    private requestRootUpdate() {
        this._renderRoot.requestUpdate();
    }

    public forEveryOrderedGroupManager(callback: (groupManager: StructureGroupManager) => void) {
        for (const groupManager of this._orderedGroupManagers) {
            callback(groupManager);
        }
    }

    public mapOrderedManagers<T>(callback: (groupManager: StructureGroupManager) => T): T[] {
        return this._orderedGroupManagers.map(callback);
    }


}