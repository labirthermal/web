import { PropertyValueMap } from "lit";
import { AbstractHierarchyController } from "../controllers/AbstractHierarchyController";
import { IElementWithManagerController } from "../index.export";

type IHostProperties = {

}

export interface IElementWithStructureController extends IHostProperties, IElementWithManagerController {
    structureController: StructureController
}

export class StructureController extends AbstractHierarchyController<IElementWithStructureController> {

    private _UUID: string;

    constructor(
        host: IElementWithStructureController
    ) {
        super(host);
        this._UUID = this.host.UUID + "__structure_controller";
    }

    public get UUID(): string {
        return this._UUID;
    }

    hostConnected(): void {
        throw new Error("Method not implemented.");
    }

    hostDisconnected(): void {
        throw new Error("Method not implemented.");
    }

    hostWillUpdateWatcher(value: PropertyValueMap<IElementWithStructureController>): void {
        throw new Error("Method not implemented.");
    }

    hostUpdatedWatcher(value: PropertyValueMap<IElementWithStructureController>): void {
        throw new Error("Method not implemented.");
    }
    


}