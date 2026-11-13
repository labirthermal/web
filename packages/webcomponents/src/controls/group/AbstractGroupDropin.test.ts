// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { AbstractGroupDropin } from "./AbstractGroupDropin";

class TestGroupDropin extends AbstractGroupDropin {
    public emitUpload(fileName: string, fileSize: number): void {
        this.emitSingleUpload(fileName, fileSize);
    }
}

customElements.define("test-private-group-dropin", TestGroupDropin);

afterEach(() => {
    document.body.replaceChildren();
    vi.unstubAllGlobals();
});

describe("dropin upload privacy", () => {
    it("does not make network requests when connected or reconnected", async () => {
        const fetch = vi.fn();
        const XMLHttpRequest = vi.fn();
        vi.stubGlobal("fetch", fetch);
        vi.stubGlobal("XMLHttpRequest", XMLHttpRequest);
        const host = new TestGroupDropin();

        document.body.append(host);
        await host.updateComplete;
        host.remove();
        document.body.append(host);
        await host.updateComplete;

        expect(fetch).not.toHaveBeenCalled();
        expect(XMLHttpRequest).not.toHaveBeenCalled();
    });

    it("keeps single-upload file metadata without usage telemetry", () => {
        const host = new TestGroupDropin();
        const listener = vi.fn();
        host.addEventListener("uploaded", listener);

        host.emitUpload("example.lrc", 123);

        expect(listener).toHaveBeenCalledOnce();
        const event = listener.mock.calls[0][0] as CustomEvent;
        expect(event.bubbles).toBe(true);
        expect(event.cancelable).toBe(false);
        expect(event.detail).toEqual({ fileName: "example.lrc", fileSize: 123 });
    });

    it("keeps multiple-upload file names without usage telemetry", () => {
        const host = new TestGroupDropin();
        const listener = vi.fn();
        host.addEventListener("multiple-upload", listener);

        host.emitMultipleUpload(["first.lrc", "second.lrc"]);

        expect(listener).toHaveBeenCalledOnce();
        const event = listener.mock.calls[0][0] as CustomEvent;
        expect(event.bubbles).toBe(true);
        expect(event.cancelable).toBe(false);
        expect(event.detail).toEqual({ fileNames: ["first.lrc", "second.lrc"] });
    });
});
