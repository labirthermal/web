// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThermalDropinAppElement } from "./ThermalDropinApp";

customElements.define("test-private-dropin-app", ThermalDropinAppElement);

afterEach(() => {
    document.body.replaceChildren();
    vi.unstubAllGlobals();
});

describe("ThermalDropinApp privacy", () => {
    it("renders the upload scene without looking up the user's public IP", async () => {
        const fetch = vi.fn();
        const XMLHttpRequest = vi.fn();
        vi.stubGlobal("fetch", fetch);
        vi.stubGlobal("XMLHttpRequest", XMLHttpRequest);
        const host = new ThermalDropinAppElement();

        document.body.append(host);
        await host.updateComplete;

        expect(host.shadowRoot!.querySelector("group-dropin-element")).not.toBeNull();
        expect(host.shadowRoot!.querySelector("group-dropin-input")).not.toBeNull();
        expect(fetch).not.toHaveBeenCalled();
        expect(XMLHttpRequest).not.toHaveBeenCalled();
    });
});
