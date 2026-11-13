import type { AbstractFileResult } from "@labirthermal/core/src/loading/workers/AbstractFileResult";
import { property } from "lit/decorators.js";
import { AbstractGroupConsumer } from "../../hierarchy/consumers/AbstractGroupConsumer";

export abstract class AbstractGroupDropin extends AbstractGroupConsumer {

    @property({ type: Function })
    onDrop?: ( instances: AbstractFileResult[] ) => Promise<void>;

    public emitMultipleUpload(
        fileNames?: string[] | undefined
    ): void {

        const event = new CustomEvent( "multiple-upload", {
            bubbles: true,
            cancelable: false,
            detail: {
                fileNames
            }
        });
        this.dispatchEvent( event );

    }

    protected emitSingleUpload(
        fileName: string,
        fileSize: number
    ) {

        const event = new CustomEvent('uploaded', {
            bubbles: true,
            cancelable: false,
            detail: {
                fileName,
                fileSize
            }
        });

        this.dispatchEvent( event );
    }

}