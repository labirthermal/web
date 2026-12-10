import type { ThermalFileRequest } from "@labirthermal/core";

export class StructureExtractor {

    public static readonly FILE_ELEMENT_NAME = "thermal-file";
    public static readonly FILE_ATTTRIBUTE_THERMAL = "thermal";
    public static readonly FILE_ATTRIBUTE_VISIBLE = "visible";
    public static readonly FILE_ATTRIBUTE_LABEL = "label";

    private static readonly FILE_ERROR_MSG = "File definition element is not a valid HTML element or does not have the obligatory attribute for thermal file URL.";

    public static readonly GROUP_ELEMENT_NAME = "thermal-group";
    public static readonly GROUP_ATTRIBUTE_LABEL = "label";
    public static readonly GROUP_ATTRIBUTE_SLUG = "slug";
    public static readonly GROUP_ATTRIBUTE_ORDERBY = "orderby";
    public static readonly GROUP_ATTRIBUTE_ORDER = "order";

    private static readonly GROUP_ERROR_MSG = "Group definition element is not a valid HTML element or does not have the obligatory attribute for group label.";

    private static extractFileDataFromElement(
        element: HTMLElement
    ): ThermalFileRequest {

        if (element.tagName.toLocaleLowerCase() === StructureExtractor.FILE_ELEMENT_NAME) {

            const thermal = StructureExtractor.extractAttribute(
                element,
                StructureExtractor.FILE_ATTTRIBUTE_THERMAL,
                undefined
            );

            if (thermal) {
                return {
                    thermalUrl: thermal,
                    visibleUrl: StructureExtractor.extractAttribute(
                        element,
                        StructureExtractor.FILE_ATTRIBUTE_VISIBLE,
                        undefined
                    ),
                    label: StructureExtractor.extractAttribute(
                        element,
                        StructureExtractor.FILE_ATTRIBUTE_LABEL,
                        undefined
                    )
                }
            }

        }

        throw new Error(this.FILE_ERROR_MSG);

    }

    private static extractAttribute<T>(
        element: HTMLElement,
        attributeName: string,
        defaultValue: T
    ): string | T {

        const value = element.getAttribute(attributeName);

        if (value === null) return defaultValue;

        const trimmedValue = value.trim();

        if (trimmedValue === "") return defaultValue;

        return trimmedValue;

    }

    public static findFileDefinitionsInElement(
        element: HTMLElement
    ): ThermalFileRequest[] {

        const fileRequests: ThermalFileRequest[] = [];

        const foundFileDefinitions: HTMLElement[] = [];

        for (const foundElement of element.children) {
            if (foundElement instanceof HTMLElement && foundElement.tagName.toLowerCase() === StructureExtractor.FILE_ELEMENT_NAME) {
                foundFileDefinitions.push(foundElement);
            }
        }

        foundFileDefinitions.forEach((foundElement) => {
            if (foundElement instanceof HTMLElement) {
                try {
                    const fileRequest = StructureExtractor.extractFileDataFromElement(foundElement);
                    fileRequests.push(fileRequest);
                } catch (error) { //eslint-disable-line @typescript-eslint/no-unused-vars
                    // Ignore elements that do not have valid file definitions
                }
            }
        });

        return fileRequests;

    }

    public static extractGroupDefinitionFromElement(
        element: HTMLElement
    ): {
        label?: string,
        slug: string,
        orderby: FilesOrderby,
        order: FilesOrder
    } {
        if (element.tagName.toLocaleLowerCase() === StructureExtractor.GROUP_ELEMENT_NAME) {
            const result = {
                label: StructureExtractor.extractAttribute(
                    element,
                    StructureExtractor.GROUP_ATTRIBUTE_LABEL,
                    undefined
                ),
                slug: StructureExtractor.extractAttribute(
                    element,
                    StructureExtractor.GROUP_ATTRIBUTE_SLUG,
                    undefined
                ),
                orderby: StructureExtractor.extractAttribute(
                    element,
                    StructureExtractor.GROUP_ATTRIBUTE_ORDERBY,
                    FilesOrderby.DEFINITION
                ),
                order: StructureExtractor.extractAttribute(
                    element,
                    StructureExtractor.GROUP_ATTRIBUTE_ORDER,
                    FilesOrder.ASC
                )
            };

            // Handle the missing slug
            if (!result.slug) {

                // In case the label is defined, generate the slug from it
                if (result.label) {
                    result.slug = result.label.toLowerCase().replace(/\s+/g, "-");
                }
                // Otherwise generate a random slug and leave the label undefined
                else {
                    result.slug = Math.random().toString(36).substring(2, 10);
                }

                // Store the attribute for any future reference
                element.setAttribute(StructureExtractor.GROUP_ATTRIBUTE_SLUG, result.slug);

            }

            return result as ReturnType<typeof StructureExtractor.extractGroupDefinitionFromElement>;
        }

        throw new Error(this.GROUP_ERROR_MSG);

    }

    public static readGroupDefinition(
        element: HTMLElement
    ) {

        const group = this.extractGroupDefinitionFromElement(element);

        const files = this.findFileDefinitionsInElement(element);

        return {
            ...group,
            files
        }

    }

    public static groupDefinitionsEqual(
        a: ReturnType<typeof StructureExtractor.readGroupDefinition>,
        b: ReturnType<typeof StructureExtractor.readGroupDefinition>
    ): boolean {
        return a.slug === b.slug &&
            a.label === b.label &&
            a.orderby === b.orderby &&
            a.order === b.order &&
            JSON.stringify(a.files) === JSON.stringify(b.files);
    }

    public static getSlottedGroupElements(
        element: HTMLElement
    ) {

        const result: HTMLElement[] = [];

        for (const child of Array.from(element.children)) {
            if (
                child instanceof HTMLElement
                && child.tagName.toLowerCase() === StructureExtractor.GROUP_ELEMENT_NAME
            ) {
                result.push(child);
            }
        }

        return result;

    }

}

export type GroupDefinition = ReturnType<typeof StructureExtractor.readGroupDefinition>;
export enum FilesOrder {
    ASC = "asc",
    DESC = "desc"
}export enum FilesOrderby {
    LABEL = "label",
    DEFINITION = "definition"
}

