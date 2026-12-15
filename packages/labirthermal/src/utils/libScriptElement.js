const scriptId = "labirthermal_frontend_js";

const homeUrl = window.location.origin;


/**
 * Create a script element with the ESM library 
 * 
 * It shall be used in block editor.
 * 
 * @param {Document} document 
 */
export const createLibScriptElement = ( document ) => {

    const element = document.createElement( "script" );
    element.type = "module";
    element.id = scriptId;
    element.innerHTML = `import '${homeUrl}/wp-content/plugins/labirthermal/assets/labirthermal.iife.js'`;

    return element;

}


/**
 * Check if the given document includes the necessary script.
 * 
 * @param {Document} document 
 * @returns {Boolean}
 */
export const documentHasLibScriptElement = ( document ) => {

    const element = document.getElementById( scriptId );

    return element ? true : false;

}