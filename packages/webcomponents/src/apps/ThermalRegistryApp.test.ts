// @vitest-environment jsdom
import { ThermalFileFailure, ThermalFileReader } from "@labirthermal/core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FilesService } from "@labirthermal/core/src/loading/workers/FilesService";
import { FileErrors } from "@labirthermal/core/src/loading/workers/errors";
import { HistogramState } from "@labirthermal/core/src/properties/states/HistogramState";
import { LrcParser } from "@labirthermal/core/src/parsers/lrc/LrcParser";
import { ThermalRegistryAppElement } from "./ThermalRegistryApp";
import { StructureRegistryManager } from "../structure/StrucureRegistryManager";
import { ThermalAppElement } from "../ui/App";
import { RegistryProviderElement } from "../hierarchy/providers/RegistryProvider";
import { GroupProviderElement } from "../hierarchy/providers/GroupProvider";
import { FileProviderElement } from "../hierarchy/providers/FileProvider";

vi.mock("../index.export", async () => ({
    ...await import("../utils/converters/booleanConverter"),
    ...await import("../controllers/RegistryController"),
}));

class TestThermalAppElement extends ThermalAppElement {
    constructor() {
        super();
        this.language = "en-US";
    }
}

customElements.define("test-thermal-registry-app", ThermalRegistryAppElement);
customElements.define("thermal-app", TestThermalAppElement);
customElements.define("registry-provider", RegistryProviderElement);
customElements.define("group-provider", GroupProviderElement);
customElements.define("file-provider", FileProviderElement);

function readerFixture(service: FilesService, url: string) {
    const [min, max] = url.includes("second") ? [30, 50] : [10, 20];
    const reader = new ThermalFileReader(service, new ArrayBuffer(0), LrcParser, url);
    vi.spyOn(reader, "baseInfo").mockResolvedValue({
        width: 1,
        height: 1,
        timestamp: 0,
        frameCount: 1,
        duration: 0,
        frameInterval: 0,
        fps: 1,
        timeline: [{ index: 0, absolute: 0, relative: 0, offset: 0 }],
        averageEmissivity: 1,
        averageReflectedKelvins: 293,
        bytesize: 0,
        min,
        max
    });
    vi.spyOn(reader, "frameData").mockResolvedValue({
        timestamp: 0,
        min,
        max,
        emissivity: 1,
        reflectedKelvins: 293,
        pixels: [(min + max) / 2]
    });
    return reader;
}

async function settle(host: ThermalRegistryAppElement) {
    for (let attempt = 0; attempt < 6; attempt++) {
        await host.updateComplete;

        const roots = [
            host.shadowRoot,
            ...Array.from(host.shadowRoot?.querySelectorAll("thermal-app") ?? [])
                .map(element => element.shadowRoot)
        ].filter((root): root is ShadowRoot => root !== null);

        for (const root of roots) {
            for (const element of Array.from(root.querySelectorAll("registry-provider, group-provider, file-provider, thermal-app"))) {
                await (element as TestThermalAppElement | RegistryProviderElement | GroupProviderElement | FileProviderElement).updateComplete;
            }
        }

        await new Promise(resolve => setTimeout(resolve, 0));
    }
}

function registryProviders(host: ThermalRegistryAppElement): RegistryProviderElement[] {
    return Array.from(host.shadowRoot!.querySelectorAll("registry-provider"));
}

function activeGroupProvider(host: ThermalRegistryAppElement): GroupProviderElement {
    return host.shadowRoot!.querySelector("group-provider")!;
}

afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("ThermalRegistryApp", () => {
    it("keeps group thumbnails keyed and only retains providers for the current route", async () => {
        vi.stubGlobal("ResizeObserver", class {
            observe() {}
            unobserve() {}
            disconnect() {}
        });
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(HistogramState.prototype, "recalculateHistogramBufferInWorker").mockImplementation(() => {});
        vi.spyOn(FilesService.prototype, "loadFile").mockImplementation(async function(this: FilesService, url) {
            return readerFixture(this, url);
        });

        const host = new ThermalRegistryAppElement();
        host.innerHTML = `
            <thermal-group slug="first" label="First">
                <thermal-file thermal="first-file.lrc"></thermal-file>
                <thermal-file thermal="second-file.lrc"></thermal-file>
            </thermal-group>
            <thermal-group slug="second" label="Second">
                <thermal-file thermal="third-file.lrc"></thermal-file>
            </thermal-group>
        `;
        document.body.append(host);
        await settle(host);

        expect(registryProviders(host)).toHaveLength(2);
        expect(registryProviders(host).every(provider =>
            provider.registryObject.id === provider.registrySlug
        )).toBe(true);

        const originalProviders = new Map(
            registryProviders(host).map(provider => [provider.registrySlug, provider])
        );
        const firstGroupDefinition = host.querySelector('thermal-group[slug="first"]')!;
        host.insertBefore(host.lastElementChild!, firstGroupDefinition);
        await settle(host);

        expect(registryProviders(host).map(provider => provider.registrySlug)).toEqual([
            "second_thumbnail_registry",
            "first_thumbnail_registry"
        ]);
        for (const provider of registryProviders(host)) {
            expect(provider).toBe(originalProviders.get(provider.registrySlug));
            expect(provider.registryObject.id).toBe(provider.registrySlug);
        }

        const firstProvider = originalProviders.get("first_thumbnail_registry")!;
        host.querySelector('thermal-group[slug="first"]')!.setAttribute("slug", "renamed");
        await settle(host);
        const renamedProvider = registryProviders(host).find(provider =>
            provider.registrySlug === "renamed_thumbnail_registry"
        )!;
        expect(firstProvider.isConnected).toBe(false);
        expect(renamedProvider.registryObject.id).toBe("renamed_thumbnail_registry");
        expect(host.managerObject.registries.value).toHaveLength(3);

        const rootRegistry = host.registryObject;
        const thumbnailRegistryObjects = registryProviders(host).map(provider => provider.registryObject);
        const firstGroupLabel = Array.from(host.shadowRoot!.querySelectorAll(".thumbnail.group .label"))
            .find(label => label.textContent?.trim() === "First")!;
        firstGroupLabel.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        await settle(host);

        expect(registryProviders(host)).toHaveLength(0);
        expect(host.managerObject.registries.value).toHaveLength(1);
        expect(host.managerObject.registries.value[0]).toBe(rootRegistry);
        expect(host.registryObject.groups.value).toHaveLength(1);
        expect(host.registryObject.minmax.value).toEqual({ min: 10, max: 50 });
        expect(host.registryObject.range.value).toEqual({ from: 10, to: 50 });

        const groupProvider = activeGroupProvider(host);
        const groupObject = groupProvider.groupObject;
        const listFileProvider = host.shadowRoot!.querySelector("file-provider")!;
        expect(groupObject.files.value).toHaveLength(2);

        host.shadowRoot!.querySelector(".thumbnail.file .label")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        await settle(host);

        const detailGroupProvider = activeGroupProvider(host);
        const detailFileProvider = host.shadowRoot!.querySelector("file-provider")!;
        expect(detailGroupProvider).not.toBe(groupProvider);
        expect(groupProvider.isConnected).toBe(false);
        expect(listFileProvider.isConnected).toBe(false);
        expect(host.registryObject.groups.value).toHaveLength(1);
        expect(host.registryObject.groups.value[0].files.value).toHaveLength(1);
        expect(host.registryObject.minmax.value).toEqual({ min: 10, max: 20 });
        expect(host.registryObject.range.value).toEqual({ from: 10, to: 20 });

        host.shadowRoot!.querySelector<HTMLElement>('thermal-btn[icon="close"]')!.click();
        await settle(host);

        expect(activeGroupProvider(host)).not.toBe(detailGroupProvider);
        expect(detailGroupProvider.isConnected).toBe(false);
        expect(detailFileProvider.isConnected).toBe(false);
        expect(host.registryObject.groups.value).toHaveLength(1);
        expect(host.registryObject.groups.value[0].files.value).toHaveLength(2);
        expect(host.registryObject.minmax.value).toEqual({ min: 10, max: 50 });
        expect(host.registryObject.range.value).toEqual({ from: 10, to: 50 });
        expect(groupObject).not.toBe(host.registryObject.groups.value[0]);

        const returnedGroupProvider = activeGroupProvider(host);
        host.shadowRoot!.querySelector<HTMLElement>('thermal-btn[tooltip="Zpět na seznam všech složek"]')!.click();
        await settle(host);

        expect(returnedGroupProvider.isConnected).toBe(false);
        expect(host.registryObject.groups.value).toHaveLength(0);
        expect(registryProviders(host)).toHaveLength(2);
        expect(registryProviders(host).every(provider =>
            provider.registryObject !== undefined
                && thumbnailRegistryObjects.includes(provider.registryObject) === false
        )).toBe(true);
        expect(host.managerObject.registries.value).toHaveLength(3);
    });

    it("reuses its structure manager when the app reconnects", async () => {
        vi.stubGlobal("ResizeObserver", class {
            observe() {}
            unobserve() {}
            disconnect() {}
        });
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(HistogramState.prototype, "recalculateHistogramBufferInWorker").mockImplementation(() => {});
        vi.spyOn(FilesService.prototype, "loadFile").mockImplementation(async function(this: FilesService, url) {
            return new ThermalFileFailure(url, FileErrors.FILE_NOT_FOUND, "Not found");
        });
        const fromElement = vi.spyOn(StructureRegistryManager, "fromElement");

        const host = new ThermalRegistryAppElement();
        host.innerHTML = '<thermal-group slug="first"><thermal-file thermal="first-file.lrc"></thermal-file></thermal-group>';
        document.body.append(host);
        await settle(host);

        host.remove();
        document.body.append(host);
        await settle(host);

        expect(fromElement).toHaveBeenCalledOnce();
        expect(registryProviders(host)).toHaveLength(1);
        expect(host.managerObject.registries.value).toHaveLength(2);
        expect(host.managerObject.registries.value[1].id).toBe("first_thumbnail_registry");
    });

    it("shows the opacity slider beside downloads only when the current files include a visible image", async () => {
        vi.stubGlobal("ResizeObserver", class {
            observe() {}
            unobserve() {}
            disconnect() {}
        });
        vi.spyOn(console, "log").mockImplementation(() => {});
        vi.spyOn(HistogramState.prototype, "recalculateHistogramBufferInWorker").mockImplementation(() => {});
        vi.spyOn(FilesService.prototype, "loadFile").mockImplementation(async function(this: FilesService, url) {
            return readerFixture(this, url);
        });

        const host = new ThermalRegistryAppElement();
        host.innerHTML = `
            <thermal-group slug="mixed" label="Mixed">
                <thermal-file thermal="visible-file.lrc" visible="visible.png" label="Visible file"></thermal-file>
                <thermal-file thermal="thermal-only-file.lrc" label="Thermal-only file"></thermal-file>
            </thermal-group>
            <thermal-group slug="thermal-only" label="Thermal only">
                <thermal-file thermal="another-file.lrc" label="Another file"></thermal-file>
            </thermal-group>
        `;
        document.body.append(host);
        await settle(host);

        expect(host.shadowRoot!.querySelector("registry-opacity-slider")).toBeNull();

        const mixedGroup = Array.from(host.shadowRoot!.querySelectorAll(".thumbnail.group .label"))
            .find(label => label.textContent?.includes("Mixed"))!;
        mixedGroup.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        await settle(host);

        const groupOpacitySlider = host.shadowRoot!.querySelector("registry-opacity-slider")!;
        expect(groupOpacitySlider).not.toBeNull();
        expect(groupOpacitySlider.previousElementSibling).toBe(
            host.shadowRoot!.querySelector("group-download-dropdown")
        );

        const thermalOnlyFile = host.shadowRoot!.querySelectorAll(".thumbnail.file .label")[1]!;
        thermalOnlyFile.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        await settle(host);

        expect(host.shadowRoot!.querySelector("registry-opacity-slider")).toBeNull();

        host.shadowRoot!.querySelector<HTMLElement>('thermal-btn[icon="close"]')!.click();
        await settle(host);

        const visibleFile = host.shadowRoot!.querySelectorAll(".thumbnail.file .label")[0]!;
        visibleFile.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        await settle(host);

        const fileOpacitySlider = host.shadowRoot!.querySelector("registry-opacity-slider")!;
        expect(fileOpacitySlider).not.toBeNull();
        expect(fileOpacitySlider.previousElementSibling).toBe(
            host.shadowRoot!.querySelector("file-download-dropdown")
        );

        host.shadowRoot!.querySelector<HTMLElement>('thermal-btn[icon="close"]')!.click();
        await settle(host);
        host.shadowRoot!.querySelector<HTMLElement>('thermal-btn[icon="close"]')!.click();
        await settle(host);

        const thermalOnlyGroup = Array.from(host.shadowRoot!.querySelectorAll(".thumbnail.group .label"))
            .find(label => label.textContent?.includes("Thermal only"))!;
        thermalOnlyGroup.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        await settle(host);

        expect(host.shadowRoot!.querySelector("registry-opacity-slider")).toBeNull();
    });
});
