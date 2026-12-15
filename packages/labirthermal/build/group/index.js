/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/app/hooks/attachWebcomponent.js"
/*!*********************************************!*\
  !*** ./src/app/hooks/attachWebcomponent.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   attachWebcomponent: () => (/* binding */ attachWebcomponent)
/* harmony export */ });
/* harmony import */ var _utils_libScriptElement__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../utils/libScriptElement */ "./src/utils/libScriptElement.js");


/**
 * Initialize a webcomponent after its runtime is ready.
 *
 * @param {HTMLElement}                                   element Custom element.
 * @param {(element: HTMLElement) => (void|(() => void))} onReady Initialization callback.
 * @param {string}                                        tagName Custom element name.
 * @return {() => void} Cancels initialization or cleans up the callback.
 */
const attachWebcomponent = (element, onReady, tagName) => {
  const registry = element.ownerDocument.defaultView.customElements;
  let cancelled = false;
  let cleanup;
  const initialize = () => {
    if (cancelled) {
      return;
    }
    if (!registry.get(tagName)) {
      throw new Error(`Custom element ${tagName} was not registered.`);
    }
    registry.upgrade(element);
    cleanup = onReady(element);
  };
  if (registry.get(tagName)) {
    initialize();
  } else {
    (0,_utils_libScriptElement__WEBPACK_IMPORTED_MODULE_0__.loadLibScript)(element.ownerDocument, tagName).then(initialize).catch(error => {
      // eslint-disable-next-line no-console
      console.error(`Failed to initialize ${tagName} preview:`, error);
    });
  }
  return () => {
    cancelled = true;
    if (typeof cleanup === 'function') {
      cleanup();
    }
  };
};

/***/ },

/***/ "./src/app/hooks/useWebcomponent.js"
/*!******************************************!*\
  !*** ./src/app/hooks/useWebcomponent.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useWebcomponent: () => (/* binding */ useWebcomponent)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _attachWebcomponent__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./attachWebcomponent */ "./src/app/hooks/attachWebcomponent.js");



/**
 * Creates a React ref callback for a webcomponent
 * @param {(element: HTMLElement) => (void|(() => void))} onReady   Callback invoked when the webcomponent is ready
 * @param {string}                                        [tagName] Custom element to wait for; defaults to the element's tag.
 * @return {(element: HTMLElement) => void} React ref callback
 */
const useWebcomponent = (onReady, tagName) => {
  const cleanupRef = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  return (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)(element => {
    cleanupRef.current?.();
    cleanupRef.current = undefined;
    if (!element) {
      return;
    }
    cleanupRef.current = (0,_attachWebcomponent__WEBPACK_IMPORTED_MODULE_1__.attachWebcomponent)(element, onReady, tagName || element.localName);
  }, [cleanupRef, onReady, tagName]);
};

/***/ },

/***/ "./src/group/components/empty.js"
/*!***************************************!*\
  !*** ./src/group/components/empty.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Empty)
/* harmony export */ });
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);




function Empty({
  onSelect
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Placeholder, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Group of IR images', 'labirthermal'),
    instructions: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Select one or more thermal files in the sidebar or add them here.', 'labirthermal'),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.MediaUpload, {
      allowedTypes: ['application/octet-stream'],
      multiple: true,
      onSelect: onSelect,
      render: ({
        open
      }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: open,
        variant: "primary",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Select thermal files', 'labirthermal')
      })
    })
  });
}

/***/ },

/***/ "./src/group/components/file.js"
/*!**************************************!*\
  !*** ./src/group/components/file.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GroupFile)
/* harmony export */ });
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);




function GroupFile({
  file,
  updateFileLabel,
  updateFileVisible,
  removeFile
}) {
  const title = file.label || file.thermal.split('/').pop();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelBody, {
    title: title,
    initialOpen: false,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.TextControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Label', 'labirthermal'),
      value: file.label || '',
      onChange: value => updateFileLabel(file.thermal, value)
    }), file.visible && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("img", {
      src: file.visible,
      alt: "",
      style: {
        display: 'block',
        maxWidth: '100%',
        marginBottom: '0.5rem'
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.MediaUpload, {
      allowedTypes: ['image'],
      onSelect: image => updateFileVisible(file.thermal, image.url),
      render: ({
        open
      }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: open,
        variant: "secondary",
        size: "compact",
        children: file.visible ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Change visible image', 'labirthermal') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Add visible image', 'labirthermal')
      })
    }), file.visible && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      onClick: () => updateFileVisible(file.thermal, undefined),
      variant: "tertiary",
      size: "compact",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Remove visible image', 'labirthermal')
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      style: {
        marginTop: '0.75rem'
      },
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
        onClick: () => removeFile(file.thermal),
        variant: "secondary",
        isDestructive: true,
        size: "compact",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Remove file', 'labirthermal')
      })
    })]
  });
}

/***/ },

/***/ "./src/group/components/preview.js"
/*!*****************************************!*\
  !*** ./src/group/components/preview.js ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GroupPreview)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _app_hooks_useWebcomponent__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../app/hooks/useWebcomponent */ "./src/app/hooks/useWebcomponent.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);





function GroupPreview({
  ID,
  attributes,
  setAttributes
}) {
  const onReady = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useCallback)(element => {
    const palette = element.managerController.managerObject.palette;
    const unit = element.managerController.managerObject.unit;
    const range = element.registryController.registryObject.range;
    const paletteKey = `${ID}_palette`;
    const unitKey = `${ID}_unit`;
    const rangeKey = `${ID}_range`;
    palette.addListener(paletteKey, value => setAttributes({
      palette: value
    }));
    unit.addListener(unitKey, value => setAttributes({
      unit: value
    }));
    range.addListener(rangeKey, value => {
      if (value) {
        setAttributes({
          from: element.managerController.toCurrentUnit(value.from),
          to: element.managerController.toCurrentUnit(value.to)
        });
      } else {
        setAttributes({
          from: undefined,
          to: undefined
        });
      }
    });
    return () => {
      palette.removeListener(paletteKey);
      unit.removeListener(unitKey);
      range.removeListener(rangeKey);
    };
  }, [ID, setAttributes]);
  const webcomponentRef = (0,_app_hooks_useWebcomponent__WEBPACK_IMPORTED_MODULE_3__.useWebcomponent)(onReady, 'thermal-group-app');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Tooltip, {
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Click to edit', 'labirthermal'),
    delay: 300,
    hideOnClick: false,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "thermal__content-editor__container",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("thermal-group-app", {
            "group-files": attributes.files,
            label: attributes.label,
            author: attributes.author,
            license: attributes.license,
            palette: attributes.palette,
            unit: attributes.unit,
            from: attributes.from,
            to: attributes.to,
            opacity: attributes.opacity,
            tool: attributes.tool,
            autohighlight: attributes.autohighlight,
            "show-fullscreen": attributes.showfullscreen,
            "smooth-thermograms": attributes.smooththermograms,
            "smooth-graph": attributes.smoothgraph,
            "advanced-palettes": true,
            "autoclear-group": true,
            skin: attributes.skin,
            lines: attributes.lines,
            corners: attributes.corners,
            analysis1: attributes.analysis1,
            analysis2: attributes.analysis2,
            analysis3: attributes.analysis3,
            analysis4: attributes.analysis4,
            analysis5: attributes.analysis5,
            analysis6: attributes.analysis6,
            analysis7: attributes.analysis7,
            ref: webcomponentRef
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
          className: "thermal__content-editor__wrapper",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Edit parameters in the sidebar.', 'labirthermal')
          })
        })]
      })
    })
  });
}

/***/ },

/***/ "./src/group/edit.js"
/*!***************************!*\
  !*** ./src/group/edit.js ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ EditGroup)
/* harmony export */ });
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _utils_appearence_AppearencePanel__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/appearence/AppearencePanel */ "./src/utils/appearence/AppearencePanel.js");
/* harmony import */ var _utils_useIdentificator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/useIdentificator */ "./src/utils/useIdentificator.js");
/* harmony import */ var _utils_useRegisterIframeScript__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../utils/useRegisterIframeScript */ "./src/utils/useRegisterIframeScript.js");
/* harmony import */ var _components_empty__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/empty */ "./src/group/components/empty.js");
/* harmony import */ var _components_file__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/file */ "./src/group/components/file.js");
/* harmony import */ var _components_preview__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/preview */ "./src/group/components/preview.js");
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./editor.scss */ "./src/group/editor.scss");
/* harmony import */ var _hooks_useFiles__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./hooks/useFiles */ "./src/group/hooks/useFiles.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__);













const paletteOptions = [{
  label: 'Iron',
  value: 'iron'
}, {
  label: 'Jet',
  value: 'jet'
}, {
  label: 'White hot',
  value: 'white_hot'
}, {
  label: 'Black hot',
  value: 'black_hot'
}, {
  label: 'Lava',
  value: 'lava'
}, {
  label: 'Arctic',
  value: 'arctic'
}, {
  label: 'Rainbow',
  value: 'rainbow'
}, {
  label: 'Rainbow high contrast',
  value: 'rainbow_hc'
}];
function EditGroup({
  attributes,
  setAttributes
}) {
  const ID = (0,_utils_useIdentificator__WEBPACK_IMPORTED_MODULE_5__.useIdentificator)();
  (0,_utils_useRegisterIframeScript__WEBPACK_IMPORTED_MODULE_6__.useRegisterIframeScript)();
  console.log("registring script");
  const {
    files,
    parsed,
    removeFile,
    syncUrls,
    updateFileLabel,
    updateFileVisible
  } = (0,_hooks_useFiles__WEBPACK_IMPORTED_MODULE_11__.useFiles)(attributes.files);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    if (parsed !== attributes.files) {
      setAttributes({
        files: parsed
      });
    }
  }, [parsed, attributes.files, setAttributes]);
  const onFilesSelect = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useCallback)(selectedFiles => {
    if (Array.isArray(selectedFiles)) {
      syncUrls(selectedFiles.map(file => file.url));
    }
  }, [syncUrls]);
  const updateRangeEndpoint = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useCallback)((key, value) => {
    if (value === '') {
      setAttributes({
        from: undefined,
        to: undefined
      });
      return;
    }
    const numericValue = Number(value);
    const otherEndpoint = key === 'from' ? attributes.to : attributes.from;
    setAttributes({
      from: key === 'from' ? numericValue : otherEndpoint ?? numericValue,
      to: key === 'to' ? numericValue : otherEndpoint ?? numericValue
    });
  }, [attributes.from, attributes.to, setAttributes]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.MediaUploadCheck, {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.InspectorControls, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelBody, {
          title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Thermal files', 'labirthermal'),
          initialOpen: true,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.MediaUpload, {
            allowedTypes: ['application/octet-stream'],
            multiple: true,
            onSelect: onFilesSelect,
            render: ({
              open
            }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
              onClick: open,
              variant: "primary",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Select thermal files', 'labirthermal')
            })
          }), Object.values(files).map(file => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_components_file__WEBPACK_IMPORTED_MODULE_8__["default"], {
            file: file,
            updateFileLabel: updateFileLabel,
            updateFileVisible: updateFileVisible,
            removeFile: removeFile
          }, file.thermal))]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelBody, {
          title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Information', 'labirthermal'),
          initialOpen: false,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.TextControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Label', 'labirthermal'),
            value: attributes.label || '',
            onChange: value => setAttributes({
              label: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.TextControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Author', 'labirthermal'),
            value: attributes.author || '',
            onChange: value => setAttributes({
              author: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.TextControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('License', 'labirthermal'),
            value: attributes.license || '',
            onChange: value => setAttributes({
              license: value
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelBody, {
          title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Application settings', 'labirthermal'),
          initialOpen: false,
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.SelectControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Colour palette', 'labirthermal'),
            value: attributes.palette,
            options: paletteOptions,
            onChange: value => setAttributes({
              palette: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.SelectControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Temperature unit', 'labirthermal'),
            value: attributes.unit,
            options: [{
              label: 'Celsius',
              value: 'C'
            }, {
              label: 'Fahrenheit',
              value: 'F'
            }, {
              label: 'Kelvin',
              value: 'K'
            }],
            onChange: value => setAttributes({
              unit: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.RangeControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Thermogram opacity', 'labirthermal'),
            value: attributes.opacity,
            min: 0,
            max: 1,
            step: 0.01,
            onChange: value => setAttributes({
              opacity: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.TextControl, {
            type: "number",
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Initial range minimum', 'labirthermal'),
            help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Set both range endpoints to use an initial range.', 'labirthermal'),
            value: attributes.from ?? '',
            onChange: value => updateRangeEndpoint('from', value)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.TextControl, {
            type: "number",
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Initial range maximum', 'labirthermal'),
            help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Set both range endpoints to use an initial range.', 'labirthermal'),
            value: attributes.to ?? '',
            onChange: value => updateRangeEndpoint('to', value)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.SelectControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Initial analysis tool', 'labirthermal'),
            value: attributes.tool,
            options: [{
              label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Inspect', 'labirthermal'),
              value: 'inspect'
            }, {
              label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Add point', 'labirthermal'),
              value: 'add-point'
            }, {
              label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Add rectangle', 'labirthermal'),
              value: 'add-rect'
            }, {
              label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Add ellipse', 'labirthermal'),
              value: 'add-ellipsis'
            }, {
              label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Edit', 'labirthermal'),
              value: 'edit'
            }],
            onChange: value => setAttributes({
              tool: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.CheckboxControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Highlight the selected file on hover', 'labirthermal'),
            checked: attributes.autohighlight,
            onChange: value => setAttributes({
              autohighlight: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.CheckboxControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Show fullscreen button', 'labirthermal'),
            checked: attributes.showfullscreen,
            onChange: value => setAttributes({
              showfullscreen: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.CheckboxControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Smooth thermograms', 'labirthermal'),
            checked: attributes.smooththermograms,
            onChange: value => setAttributes({
              smooththermograms: value
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.CheckboxControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Smooth analysis graphs', 'labirthermal'),
            checked: attributes.smoothgraph,
            onChange: value => setAttributes({
              smoothgraph: value
            })
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelBody, {
          title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Appearance settings', 'labirthermal'),
          initialOpen: false,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_utils_appearence_AppearencePanel__WEBPACK_IMPORTED_MODULE_4__.AppearencePanel, {
            ...attributes,
            setter: setAttributes
          })
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)("div", {
      ...(0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.useBlockProps)(),
      children: parsed ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_components_preview__WEBPACK_IMPORTED_MODULE_9__["default"], {
        ID: ID,
        attributes: {
          ...attributes,
          files: parsed
        },
        setAttributes: setAttributes
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_components_empty__WEBPACK_IMPORTED_MODULE_7__["default"], {
        onSelect: onFilesSelect
      })
    })]
  });
}

/***/ },

/***/ "./src/group/hooks/useFiles.js"
/*!*************************************!*\
  !*** ./src/group/hooks/useFiles.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useFiles: () => (/* binding */ useFiles)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);

const parseString = value => {
  if (!value) {
    return {};
  }
  return Object.fromEntries(value.split(';').map(record => {
    const file = {};
    record.split('|').forEach(segment => {
      const separatorIndex = segment.indexOf('~');
      if (separatorIndex < 0) {
        return;
      }
      const key = segment.slice(0, separatorIndex).trim();
      const rawValue = segment.slice(separatorIndex + 1);
      const entryValue = key === 'label' ? rawValue : rawValue.trim();
      if (key && entryValue) {
        file[key] = entryValue;
      }
    });
    return file.thermal ? [file.thermal, file] : undefined;
  }).filter(Boolean));
};
const serializeFiles = files => {
  const records = Object.values(files).map(file => {
    if (!file.thermal) {
      return undefined;
    }
    return [`thermal~${file.thermal}`, file.visible && `visible~${file.visible}`, file.label && `label~${file.label}`].filter(Boolean).join('|');
  }).filter(Boolean);
  return records.length > 0 ? records.join(';') : undefined;
};
const useFiles = initialValue => {
  const [files, setFiles] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(() => parseString(initialValue));
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setFiles(parseString(initialValue));
  }, [initialValue]);
  const parsed = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => serializeFiles(files), [files]);
  const syncUrls = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)(urls => {
    setFiles(previousFiles => Object.fromEntries(urls.filter(url => typeof url === 'string' && url.length > 0).map(url => [url, previousFiles[url] ?? {
      thermal: url
    }])));
  }, []);
  const removeFile = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)(url => {
    setFiles(previousFiles => {
      const remainingFiles = {
        ...previousFiles
      };
      delete remainingFiles[url];
      return remainingFiles;
    });
  }, []);
  const updateFile = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)((url, changes) => {
    setFiles(previousFiles => {
      const file = previousFiles[url];
      if (!file) {
        return previousFiles;
      }
      return {
        ...previousFiles,
        [url]: {
          ...file,
          ...changes
        }
      };
    });
  }, []);
  const updateFileLabel = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)((url, label) => {
    updateFile(url, {
      label
    });
  }, [updateFile]);
  const updateFileVisible = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)((url, visible) => {
    updateFile(url, {
      visible
    });
  }, [updateFile]);
  return {
    files,
    parsed,
    removeFile,
    syncUrls,
    updateFileLabel,
    updateFileVisible
  };
};

/***/ },

/***/ "./src/group/index.js"
/*!****************************!*\
  !*** ./src/group/index.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "./src/group/style.scss");
/* harmony import */ var _edit__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./edit */ "./src/group/edit.js");
/* harmony import */ var _block_json__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./block.json */ "./src/group/block.json");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);
/**
 * Registers a new block provided a unique name and an object defining its behavior.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */


/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * All files containing `style` keyword are bundled together. The code used
 * gets applied both to the front of your site and to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */


/**
 * Internal dependencies
 */



/**
 * Every block starts by registering a new block type definition.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */

(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockType)(_block_json__WEBPACK_IMPORTED_MODULE_3__.name, {
  /**
   * @see ./edit.js
   */
  edit: _edit__WEBPACK_IMPORTED_MODULE_2__["default"],
  icon: {
    src: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("svg", {
      id: "Vrstva_1",
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("defs", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("linearGradient", {
          id: "Nepojmenovan\xFD_p\u0159echod_12",
          "data-name": "Nepojmenovan\xFD p\u0159echod 12",
          x1: "284.42",
          y1: "36.32",
          x2: "4.77",
          y2: "252.5",
          gradientUnits: "userSpaceOnUse",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("stop", {
            offset: "0",
            "stop-color": "#eae200"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("stop", {
            offset: ".34",
            "stop-color": "#d42900"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("stop", {
            offset: "1",
            "stop-color": "#0007bf"
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("rect", {
        x: "1",
        width: "511",
        height: "406.08",
        rx: "19.65",
        ry: "19.65"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("rect", {
        x: "25",
        y: "80.12",
        width: "219.72",
        height: "143.62",
        rx: "7.86",
        ry: "7.86",
        fill: "url(#Nepojmenovan\xFD_p\u0159echod_12)"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("rect", {
        x: "262.54",
        y: "80.12",
        width: "219.72",
        height: "143.62",
        rx: "7.86",
        ry: "7.86",
        fill: "url(#Nepojmenovan\xFD_p\u0159echod_12)"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("rect", {
        x: "25",
        y: "238",
        width: "219.72",
        height: "143.62",
        rx: "7.86",
        ry: "7.86",
        fill: "url(#Nepojmenovan\xFD_p\u0159echod_12)"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("rect", {
        x: "262.54",
        y: "238",
        width: "219.72",
        height: "143.62",
        rx: "7.86",
        ry: "7.86",
        fill: "url(#Nepojmenovan\xFD_p\u0159echod_12)"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("line", {
        x1: "31.36",
        y1: "30",
        x2: "100.3",
        y2: "30",
        fill: "none",
        stroke: "#818080",
        "stroke-linecap": "round",
        "stroke-miterlimit": "10",
        "stroke-width": "11.89"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("g", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
          d: "M481.05,512v-171.78s.02-.09.03-.13c1.15-6.15-2.24-12.25-8.07-14.51l-96.57-37.53c-1.51-.59-3.11-.88-4.71-.88h0c-1.6,0-3.19.29-4.71.88l-95.38,37.05c-5.62,1.44-9.77,6.53-9.77,12.6v174.31h219.17Z",
          fill: "#fff"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("polyline", {
          points: "371.74 300.17 468.3 337.69 468.05 337.69 468.05 512 274.88 512 274.88 337.69 275.13 337.69 371.74 300.17"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
          d: "M351.14,468.3h23.02v-40.9h23.02c5.77,0,9.89,1.26,12.45,3.83,2.57,2.57,4.22,6.54,4.99,12.02.58,4.26,1.02,8.58,1.31,13.18.19,4.05,1.01,8.06,2.36,11.87h-.03l.05.05s-.01-.03-.02-.05h23.03c-1.16-1.65-1.99-3.44-2.42-5.38-.53-2.18-.92-4.41-1.16-6.64-.24-2.42-.44-4.65-.53-6.88s-.19-4.22-.29-5.86c-.19-2.62-.58-5.28-1.11-7.9-.48-2.57-1.36-4.99-2.57-7.27-1.16-2.18-2.71-4.12-4.55-5.72-2.04-1.7-4.46-2.96-7.03-3.59v-.29c5.28-1.89,9.79-5.48,12.7-10.27,2.67-4.89,3.97-10.42,3.83-15.99.05-3.83-.68-7.66-2.13-11.19-1.41-3.44-3.49-6.54-6.15-9.16-2.76-2.67-6.06-4.8-9.64-6.2-3.95-1.51-8.13-2.28-12.31-2.28-.13,0-.25,0-.38,0h-56.4v104.62",
          fill: "#fff"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("polyline", {
          points: "307.91 468.35 330.93 468.35 330.93 363.69 307.91 363.69 307.91 468.35",
          fill: "#fff"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("g", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            d: "M411.27,385.05c-2.62-2.28-6.59-3.44-11.92-3.44h-25.15v29.46h25.2c5.28,0,9.21-1.16,11.92-3.49,2.71-2.33,3.97-6.15,3.97-11.44s-1.36-8.77-4.02-11.05v-.05Z"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            d: "M399.35,381.61c5.33,0,9.3,1.16,11.92,3.44v.05c2.67,2.28,4.02,5.77,4.02,11.05s-1.26,9.11-3.97,11.44c-2.71,2.33-6.64,3.49-11.92,3.49h-25.2v-29.46h25.15"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("line", {
        x1: "31.36",
        y1: "59.57",
        x2: "481.52",
        y2: "59.57",
        fill: "none",
        stroke: "url(#Nepojmenovan\xFD_p\u0159echod_12)",
        "stroke-linecap": "round",
        "stroke-miterlimit": "10",
        "stroke-width": "11.89"
      })]
    })
  }
});

/***/ },

/***/ "./src/utils/appearence/AppearencePanel.js"
/*!*************************************************!*\
  !*** ./src/utils/appearence/AppearencePanel.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppearencePanel: () => (/* binding */ AppearencePanel)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);


const AppearencePanel = ({
  skin,
  lines,
  corners,
  setter
}) => {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.SelectControl, {
      label: "Skin",
      value: skin,
      options: [{
        label: "Default",
        value: "default"
      }, {
        label: "Dark",
        value: "dark"
      }, {
        label: "Dark HC",
        value: "darkhc"
      }, {
        label: "Solarized",
        value: "solarized"
      }, {
        label: "System",
        value: "system"
      }],
      onChange: value => setter({
        skin: value
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.SelectControl, {
      label: "Corners",
      value: corners,
      options: [{
        label: "Default",
        value: "default"
      }, {
        label: "Narrow",
        value: "narrow"
      }],
      onChange: value => setter({
        corners: value
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.SelectControl, {
      label: "Lines",
      value: lines,
      options: [{
        label: "Default",
        value: "default"
      }, {
        label: "Big",
        value: "big"
      }],
      onChange: value => setter({
        lines: value
      })
    })]
  });
};

/***/ },

/***/ "./src/utils/libScriptElement.js"
/*!***************************************!*\
  !*** ./src/utils/libScriptElement.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadLibScript: () => (/* binding */ loadLibScript)
/* harmony export */ });
const scriptId = 'labirthermal_frontend_js';
const scriptLoadKey = Symbol.for('labirthermal.webcomponents.scriptLoad');

/**
 * Create the web component runtime script element.
 *
 * @param {Document} document Editor document.
 * @return {HTMLScriptElement} The runtime script element.
 */
const createLibScriptElement = document => {
  const scriptElement = document.createElement('script');
  scriptElement.type = 'module';
  if (!document.getElementById(scriptId)) {
    scriptElement.id = scriptId;
  }
  scriptElement.src = window.labirthermalScriptUrl;
  return scriptElement;
};

/**
 * Load the webcomponents runtime once in the given document.
 *
 * @param {Document} document  Editor document.
 * @param {string}   [tagName] Element whose registration indicates readiness.
 * @return {Promise<void>} Resolves after the script loads.
 */
const loadLibScript = (document, tagName = 'file-provider') => {
  const registry = document.defaultView.customElements;
  if (registry.get(tagName)) {
    return Promise.resolve();
  }
  const scriptUrl = window.labirthermalScriptUrl;
  if (!scriptUrl) {
    return Promise.reject(new Error('The LabIR webcomponents script URL is not available.'));
  }
  const expectedUrl = new URL(scriptUrl, document.baseURI);
  const existing = Array.from(document.scripts).find(script => {
    if (!script.src) {
      return false;
    }
    const url = new URL(script.src);
    return url.origin === expectedUrl.origin && url.pathname === expectedUrl.pathname;
  });
  if (existing) {
    if (existing[scriptLoadKey]) {
      return existing[scriptLoadKey];
    }
    return new Promise((resolve, reject) => {
      const cleanup = () => {
        existing.removeEventListener('load', onLoad);
        existing.removeEventListener('error', onError);
      };
      const onLoad = () => {
        if (!registry.get(tagName)) {
          cleanup();
          reject(new Error(`Custom element ${tagName} was not registered.`));
        }
      };
      const onError = () => {
        cleanup();
        reject(new Error(`Failed to load ${existing.src}`));
      };
      existing.addEventListener('load', onLoad, {
        once: true
      });
      existing.addEventListener('error', onError, {
        once: true
      });
      registry.whenDefined(tagName).then(() => {
        cleanup();
        resolve();
      });
    });
  }
  const script = createLibScriptElement(document);
  script[scriptLoadKey] = new Promise((resolve, reject) => {
    script.addEventListener('load', () => resolve(), {
      once: true
    });
    script.addEventListener('error', () => reject(new Error(`Failed to load ${script.src}`)), {
      once: true
    });
  });
  document.head.appendChild(script);
  return script[scriptLoadKey];
};

/***/ },

/***/ "./src/utils/useIdentificator.js"
/*!***************************************!*\
  !*** ./src/utils/useIdentificator.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useIdentificator: () => (/* binding */ useIdentificator)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);

const useIdentificator = () => {
  return (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => Math.random().toString(), []);
};

/***/ },

/***/ "./src/utils/useRegisterIframeScript.js"
/*!**********************************************!*\
  !*** ./src/utils/useRegisterIframeScript.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useRegisterIframeScript: () => (/* binding */ useRegisterIframeScript)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _libScriptElement__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./libScriptElement */ "./src/utils/libScriptElement.js");



/**
 * Make sure the external library is loaded whenever any instance of this component is being edited
 */
const useRegisterIframeScript = () => {
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_libScriptElement__WEBPACK_IMPORTED_MODULE_1__.loadLibScript)(document).catch(error => {
      // eslint-disable-next-line no-console
      console.error('Failed to load LabIR webcomponents in the editor:', error);
    });
    const allIframes = document.querySelectorAll('iframe');
    for (let i = 0; i < allIframes.length; i++) {
      const iframe = allIframes[i];
      if (iframe.name === 'editor-canvas') {
        const doc = iframe.contentWindow.document;
        (0,_libScriptElement__WEBPACK_IMPORTED_MODULE_1__.loadLibScript)(doc).catch(error => {
          // eslint-disable-next-line no-console
          console.error('Failed to load LabIR webcomponents in the editor canvas:', error);
        });
      }
    }
  }, []);
};

/***/ },

/***/ "./src/group/editor.scss"
/*!*******************************!*\
  !*** ./src/group/editor.scss ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/group/style.scss"
/*!******************************!*\
  !*** ./src/group/style.scss ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "@wordpress/block-editor"
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
(module) {

module.exports = window["wp"]["blockEditor"];

/***/ },

/***/ "@wordpress/blocks"
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
(module) {

module.exports = window["wp"]["blocks"];

/***/ },

/***/ "@wordpress/components"
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
(module) {

module.exports = window["wp"]["components"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["element"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

/***/ },

/***/ "./src/group/block.json"
/*!******************************!*\
  !*** ./src/group/block.json ***!
  \******************************/
(module) {

module.exports = /*#__PURE__*/JSON.parse('{"$schema":"https://schemas.wp.org/trunk/block.json","apiVersion":3,"name":"labirthermal/group","version":"0.1.0","title":"Group of IR files","category":"labirthermal","icon":"file:./assets/icon.svg","description":"Upload multiple IR files and analyse them in the browser.","example":{},"supports":{"interactivity":false,"html":false,"anchor":true,"lock":true,"align":["wide","full"],"spacing":{"padding":true,"margin":true}},"textdomain":"labirthermal","editorScript":"file:./index.js","editorStyle":"file:./index.css","style":"file:./style-index.css","render":"file:./render.php","viewScript":"file:./view.js","keywords":["webcomponent","IR Camera","IR Files","LRC","FLIR","JPEG"],"attributes":{"layout":{"type":"object","default":{"type":"constrained"}},"files":{"type":"string"},"palette":{"type":"string","default":"iron"},"unit":{"type":"string","default":"C"},"opacity":{"type":"number","default":1},"from":{"type":"number"},"to":{"type":"number"},"tool":{"type":"string","default":"inspect"},"autohighlight":{"type":"boolean","default":false},"label":{"type":"string","default":"Collection of IR Files"},"author":{"type":"string"},"license":{"type":"string","default":"CC BY-SA 4.0"},"showfullscreen":{"type":"boolean","default":false},"smooththermograms":{"type":"boolean","default":false},"smoothgraph":{"type":"boolean","default":false},"analysis1":{"type":"string"},"analysis2":{"type":"string"},"analysis3":{"type":"string"},"analysis4":{"type":"string"},"analysis5":{"type":"string"},"analysis6":{"type":"string"},"analysis7":{"type":"string"},"skin":{"type":"string","default":"default"},"lines":{"type":"string","default":"default"},"corners":{"type":"string","default":"default"}}}');

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"group/index": 0,
/******/ 			"group/style-index": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = globalThis["webpackChunklabirthermal"] ||= [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["group/style-index"], () => (__webpack_require__("./src/group/index.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=index.js.map