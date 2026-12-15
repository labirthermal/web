=== LabIR Thermal - IR Files ===
Contributors:      LabIR Thermal - IR Files Blocks
Tags:              block, infrared, thermal-imaging, thermography
Tested up to:      6.6
Stable tag:        2.0.4
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html
Author:            Jan Jáchim

Display and analyse radiometric thermal images and recordings in WordPress.

== Supported file types ==

* **LabIR Recording (`.lrc`)** — thermal still images and recordings with sequences. Supported by the IR File, IR File Group and Visitor IR File Inspector blocks.
* **FLIR radiometric JPEG (`.jpg`, `.jpeg`)** — single images containing FLIR thermal data. Supported by the IR File block. Ordinary JPEGs without embedded FLIR radiometric data are not thermal inputs.
* **Visible-light images** — optional reference images, such as PNG or JPEG, can accompany a thermal file. They are displayed as visual context and are not analysed as thermal data.

Files are identified by their contents, not only by their filename extension. FLIR sequences and ordinary JPEG photographs are not supported as thermal files.

== Description ==

LabIR Thermal adds four blocks for displaying and analysing infrared files and calculating apparent temperature. The thermal viewers run in the browser; the plugin does not require a separate LabIR account or service.

The plugin uses the [LabIR Thermal webcomponents](https://labirthermal.github.io/web/webcomponents/). Their source code and this WordPress integration are available in the [LabIR Thermal GitHub repository](https://github.com/labirthermal/web/tree/main/packages/labirthermal). See the [webcomponents documentation in GitHub](https://github.com/labirthermal/web/tree/main/packages/docs/webcomponents) for the component reference.

== Blocks and features ==

* **IR File** (`labirthermal/file`, `<thermal-file-app>`) — displays one LRC file or FLIR radiometric JPEG. Inspect temperatures, change the palette, units and thermal range, play LRC sequences, and use the analysis tools. An optional visible-light image can be shown alongside the thermogram.
* **IR File Group** (`labirthermal/group`, `<thermal-group-app>`) — displays a collection of LRC files for comparison. Add labels and optional visible-light images, compare files with shared palette and range controls, and analyse individual files.
* **Visitor IR File Inspector** (`labirthermal/dropin`, `<thermal-dropin-app>`) — lets visitors select or upload their own LRC files for in-browser analysis. Site owners can configure its palette, units, initial tool and appearance.
* **Wind Chill Calculator** (`labirthermal/wind-chill`, `<apparent-temperature-aat>`) — calculates Australian Apparent Temperature from air temperature, wind speed and relative humidity.

Depending on the block, controls include colour palettes, Celsius/Fahrenheit/Kelvin units, thermal range, playback, point and area analysis, graphs, smoothing and fullscreen display.

== Installation ==

1. Install the plugin through **Plugins > Add New Plugin > Upload Plugin**, or upload the plugin folder to `/wp-content/plugins/`.
2. Activate **LabIR Thermal - IR Files** through the **Plugins** screen.
3. Add one of the LabIR Thermal blocks in the block editor and configure it in the block settings.

== Frequently Asked Questions ==

= Can I use an ordinary JPEG photograph as a thermal file? =

No. JPEG input must contain supported FLIR radiometric data. Ordinary JPEGs can only be used as optional visible-light reference images.

= Does the Visitor IR File Inspector accept FLIR JPEG files? =

The Visitor IR File Inspector is for LRC files. Use the IR File block for a single FLIR radiometric JPEG.

== Licensing ==

The LabIR Thermal core, webcomponents and client packages are MIT licensed. The WordPress plugin distribution also uses GPL-licensed WordPress packages, including `@wordpress/ui`; the complete plugin is therefore distributed as GPL-2.0-or-later. Third-party components retain their respective licenses.

== Changelog ==

= 2.0.4 =
* Updated plugin documentation and WordPress integration.
