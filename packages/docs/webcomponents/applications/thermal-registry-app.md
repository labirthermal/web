# thermal-registry-app

<ComponentInfo tag="thermal-registry-app" category="Application">

A self-contained browser for a collection of thermal files arranged into groups. It creates its own manager and registry, and reads group and file definitions from nested `<thermal-group>` and `<thermal-file>` elements in its HTML. No provider elements are needed around it.

The application starts with a list of groups, opens a group's files when selected, and shows a file detail when a file is selected. Its toolbar includes palette and analysis controls, a thermal range form, histogram and slider. When visible images are defined, an image-blending slider is shown beside the download control in the file list and file detail.

</ComponentInfo>

## Attributes

Only attributes that configure or report meaningful behaviour are listed here. The application reads its initial group and file definitions from its child HTML elements; see [Groups and files](#groups-and-files).

<ComponentAttribute name="label" type="string" default="IR file collection">

Title shown in the application bar. When omitted, the bar displays `IR file collection`.

<ComponentExample>

```html
<thermal-registry-app label="Building survey">
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="palette" type="'iron' | 'jet' | 'white_hot' | 'black_hot' | 'lava' | 'arctic' | 'rainbow' | 'rainbow_hc'" default="jet">

Initial palette used for the thermal images. Empty or unrecognized values fall back to `jet`. Enable [`advanced-palettes`](#advanced-palettes) to offer the extended palettes in the dropdown. See [Thermal palette](../guide/thermal-palette.md).

<ComponentExample>

```html
<thermal-registry-app palette="lava" advanced-palettes>
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="advanced-palettes" type="boolean" default="false" tag="thermal-registry-app">

When `advanced-palettes` is present, the palette dropdown offers extended palette choices, including `lava`.

<ComponentExample>

```html
<thermal-registry-app advanced-palettes>
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="smooth-thermograms" type="boolean" default="false" tag="thermal-registry-app">

When `smooth-thermograms` is present, thermal images start in smoothed rendering mode. The toolbar also includes a switch for this setting.

<ComponentExample>

```html
<thermal-registry-app smooth-thermograms>
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="smooth-graph" type="boolean" default="false" tag="thermal-registry-app">

When `smooth-graph` is present, analysis graphs start in smoothed rendering mode. The toolbar also includes a switch for this setting.

<ComponentExample>

```html
<thermal-registry-app smooth-graph>
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="tool" type="'inspect' | 'add-point' | 'add-rect' | 'add-ellipsis' | 'edit'" default="inspect">

Initially selected analysis tool. An unsupported value falls back to `inspect`.

<ComponentExample>

```html
<thermal-registry-app tool="add-rect">
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="unit" type="'C' | 'F' | 'K'" default="C">

Temperature unit for displayed values and user-entered temperatures. Values are case-insensitive; a missing or invalid value uses Celsius for a new manager. If the application shares a manager with another element, an omitted or invalid value keeps that manager's current unit. Internal temperatures remain in Celsius.

<ComponentExample>

```html
<thermal-registry-app unit="F">
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="manager-slug" type="string">

Identifier of the manager used by the application. Applications with the same `manager-slug` share manager settings such as palette, unit, selected tool and smoothing options. If omitted, the application creates an independent manager unless another element shares its fallback identifier.

<ComponentExample>

```html
<thermal-registry-app manager-slug="survey">
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="registry-slug" type="string">

Identifier of the registry within the manager. Applications with the same `manager-slug` and `registry-slug` share a registry, including its thermal range and image-blending setting. If omitted, the `slug` attribute is used as a fallback; otherwise a unique identifier is generated.

<ComponentExample>

```html
<thermal-registry-app manager-slug="survey" registry-slug="north-wing">
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="slug" type="string">

Fallback identifier used when `manager-slug` or `registry-slug` is omitted. For predictable sharing, use the specific slug attributes instead; `slug` supplies the same fallback value to both contexts.

<ComponentExample>

```html
<thermal-registry-app slug="survey">
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

<ComponentAttribute name="is-loading" type="boolean" default="false" tag="thermal-registry-app">

Read-only output. The application sets `is-loading` while registry files are loading and removes it when loading finishes. Do not set it as an input; it can be used as a CSS styling hook.

<ComponentExample>

```html
<thermal-registry-app>
    <thermal-group label="Exterior">
        <thermal-file thermal="/files/les_thermal.lrc"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

</ComponentAttribute>

## Groups and files

Put one `<thermal-group>` directly inside `<thermal-registry-app>` for each group. Put that group's `<thermal-file>` definitions directly inside it. Each valid file needs a non-empty `thermal` URL; `visible` and `label` are optional. The application takes these definitions from the initial HTML. It displays groups in the order they appear unless their `orderby` and `order` attributes request a different order.

| Group attribute | Meaning |
| --- | --- |
| `label` | Optional name shown for the group. When omitted, its `slug` is used as the name. |
| `slug` | Optional stable group identifier. If omitted, it is generated from `label` by lowercasing it and replacing whitespace with hyphens; without a label, a random identifier is generated. |
| `orderby` | `definition` (default) keeps the declared order; `label` sorts by group label. |
| `order` | `asc` (default) or `desc`; reverses definition order or sorts labels ascending/descending. |

| File attribute | Meaning |
| --- | --- |
| `thermal` | Required URL or path of the thermal LRC file. Empty values are ignored. |
| `visible` | Optional URL or path of a visible-spectrum image paired with the thermal file. |
| `label` | Optional file label. |

Attribute values are trimmed. Use absolute or relative URLs that are accessible to the page. A group needs at least one valid file to show a group card.

<ComponentExample>

```html
<thermal-registry-app label="Building survey" style="width: 100%">
    <thermal-group slug="north-wing" label="North wing" orderby="label" order="asc">
        <thermal-file
            thermal="/files/les_thermal.lrc"
            visible="/files/les_visual.png"
            label="Outside wall"
        ></thermal-file>
        <thermal-file
            thermal="/files/soustruh.lrc"
            label="Workshop"
        ></thermal-file>
    </thermal-group>
    <thermal-group slug="animals" label="Animal area">
        <thermal-file thermal="/files/makak.lrc" label="Macaque"></thermal-file>
        <thermal-file thermal="/files/klokan.lrc" label="Kangaroo"></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

## Examples

### A group with a visible image

Pair a thermal LRC file with its visible-spectrum image using `visible`. In the file list, the image-blending slider appears beside the group download control whenever at least one file in that group has a visible image. In a file detail, it appears beside that file's download control only when that file has a visible image.

<ComponentExample>

```html
<thermal-registry-app label="Forest survey" style="width: 100%">
    <thermal-group label="Forest">
        <thermal-file
            thermal="/files/les_thermal.lrc"
            visible="/files/les_visual.png"
            label="Tree line"
        ></thermal-file>
    </thermal-group>
</thermal-registry-app>
```

</ComponentExample>

### Complete HTML document

Place the IIFE bundle at `./lib/labirthermal.iife.js` relative to this HTML file, or change the script URL to its actual location. The files referenced by `thermal` and `visible` must also be reachable at their specified URLs.

`DOMContentLoaded` ensures the document body is parsed and deferred scripts have run. `customElements.whenDefined('thermal-registry-app')` ensures the app tag has been registered. Neither wait guarantees file fetching or any other component-specific asynchronous work is complete.

```html
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Thermal registry application</title>
    <script defer src="./lib/labirthermal.iife.js"></script>
</head>
<body>
    <script>
        function reportAppClick() {
            document.getElementById('app-status').textContent = 'Application clicked.';
        }

        document.addEventListener('DOMContentLoaded', async () => {
            await customElements.whenDefined('thermal-registry-app');

            const app = document.getElementById('registry');
            app.addEventListener('click', reportAppClick);
        });
    </script>

    <thermal-registry-app id="registry" label="Building survey">
        <thermal-group slug="north-wing" label="North wing">
            <thermal-file
                thermal="./files/les_thermal.lrc"
                visible="./files/les_visual.png"
                label="Outside wall"
            ></thermal-file>
            <thermal-file
                thermal="./files/soustruh.lrc"
                label="Workshop"
            ></thermal-file>
        </thermal-group>
        <thermal-group slug="animals" label="Animal area">
            <thermal-file thermal="./files/makak.lrc" label="Macaque"></thermal-file>
            <thermal-file thermal="./files/klokan.lrc" label="Kangaroo"></thermal-file>
        </thermal-group>
    </thermal-registry-app>
    <output id="app-status" aria-live="polite">Select a group or file.</output>
</body>
</html>
```
