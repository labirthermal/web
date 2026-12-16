=== LabIR Thermal - IR Files ===
Contributors:      moichim
Tags:              block, infrared, thermal-imaging, thermography, flir
Tested up to:      7.2
Requires at least: 7.0
Requires PHP:      8.0
Stable tag:        2.0.4
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html
Author:            Jan Jáchim, University of West Bohemia in Pilsen

Display and analyse radiometric thermal images and recordings in WordPress.

== Description ==

Use our configurable blocks to publish thermal files captured by IR cameras! Every block has a rich interfaces that enables you (or the visitor) to inspect temperatures directly in the browser.

== Blocks ==

- **IR file** - publish one radiometric file
- **Group of IR Files** - publish a collection of multiple files sharing one analytical interface
- **Inspector of IR files** - any visitor can provide their own files and inspect them (nothing is saved to Wordpress)
- **Wind chill** - calculator of apparent temperature from wind speed, humidity and solar radiation

== Key features ==

1. The entire processing runs in the browser. No backend is used for analysis of the radiometric files.
2. Uses our open-source library [@labirthermal/web](https://github.com/labirthermal/web) (MIT license).
3. Intuitive GUI for work with the thermal scale, colour palette and other thermographic tools.
4. Designed to inspect multiple files at once.
5. Available analyses: point, rectangle, elipsis.
6. Available colour palettes: iron, jet, white_hot, black_hot, amber, lava, rainbow, rainbow_hc
7. Configurable graphs of analyses values
8. Export analyses data to CSV
9. Export radiometric image to JPEG containing analyses and graphs
10. Export sequences to MP4 videos containing analyses and graphs
11. Works in all modern web browsers.

== Supported file types ==

* **FLIR radiometric JPEG (`.jpg`, `.jpeg`)** — images containing FLIR thermal data.
* **LabIR Recording (`.lrc`)** — thermal still images and recordings with sequences. It is a custom file format developed by the UWB in Pilsen (CZ)

== @labirthermal/web ==

This Wordpress plugin implements the open source TypeScript toolkit [@labirthermal/web](https://github.com/labirthermal/web) that provides advanced functionality for work with radiometric data in web browsers. See the [developer guide and documentation](https://labirthermal.github.io/web/).

The block interfaces are written as [webcomponents](https://labirthermal.github.io/web/webcomponents/). If the [@labirthermal/webcomponents](https://labirthermal.github.io/web/webcomponents/) library is used standalone, you can build your own analytical GUIs.

== Localisation ==

The Wordpress editing experience is in English. Blocks themselves support the following languages:

- English
- French
- German
- Czech
- Welsh

The actual language of blocks is detected automatically from the browser locale. Visitors may switch the language in their GUI.

== Installation ==

1. Install the plugin through **Plugins > Add New Plugin > Upload Plugin**, or upload the plugin folder to `/wp-content/plugins/`.
2. Activate **LabIR Thermal - IR Files** through the **Plugins** screen.
3. Add one of the LabIR Thermal blocks in the block editor and configure it in the block settings.

== Screenshots ==

1. Available blocks
2. Block editor experience with the IR File block
3. Frontend view of the IR File block
4. Frontend view of the Group of IR Files block
5. Detail of a file from a group
6. The Inspector block waiting for the visitor's files
7. The Inspector block with two files provided by the visitor

== Frequently Asked Questions ==

= Can I use an ordinary JPEG photograph as a thermal file? =

No. JPEG input must contain supported FLIR radiometric data. Ordinary JPEGs can only be used as optional visible-light reference images.

= Does the Visitor IR File Inspector accept FLIR JPEG files? =

The Visitor IR File Inspector is for LRC files. Use the IR File block for a single FLIR radiometric JPEG.

= What is LRC? =

LRC = LabIR Recording. An open file format for thermographic recordings. Supports various levels of data compression. May include a sequence of frames - "videos". So far, the LRC file format is used by devices developed by UWB in Pilsen, but any manufacturer can use our [DLL library](https://github.com/labirthermal/lrc-recording) to implement LRC in their devices.

== Licensing ==

The @labirthermal/web packages are MIT licensed:
- [@labirthermal/core](https://github.com/labirthermal/web/tree/main/packages/core)
- [@labirthermal/webcomponents](https://github.com/labirthermal/web/tree/main/packages/webcomponents)
This WordPress plugin distribution also uses GPL-licensed WordPress packages, including `@wordpress/ui`, `@wordpress/icons` and `@wordpress/scripts`. 
This plugin as a whole is therefore distributed as GPL-2.0-or-later. @labirthermal components retain their respective licenses.

== Changelog ==

= 2.0.4 =
* Updated plugin documentation and WordPress integration.
