/**
 * @vitest-environment jsdom
 */

import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { attachWebcomponent } from './attachWebcomponent';
import { loadLibScript } from '../../utils/libScriptElement';

beforeEach( () => {
	window.labirthermalScriptUrl = '/labirthermal.iife.js';
	document.head.replaceChildren();
	document.body.replaceChildren();
} );

afterEach( () => {
	delete window.labirthermalScriptUrl;
	vi.restoreAllMocks();
} );

test( 'waits for the element definition before initializing', async () => {
	const element = document.createElement( 'test-file-provider' );
	document.body.appendChild( element );
	const onReady = vi.fn();

	attachWebcomponent( element, onReady, element.localName );
	expect( onReady ).not.toHaveBeenCalled();

	const script = document.head.querySelector( 'script' );
	expect( script.src ).toContain( '/labirthermal.iife.js' );
	customElements.define(
		'test-file-provider',
		class extends HTMLElement {
			fileController = {};
		}
	);
	script.dispatchEvent( new Event( 'load' ) );
	await Promise.resolve();

	expect( onReady ).toHaveBeenCalledTimes( 1 );
	expect( onReady.mock.calls[ 0 ][ 0 ].fileController ).toBeDefined();
} );

test( 'cancels initialization when detached before loading', async () => {
	const element = document.createElement( 'test-cancelled-provider' );
	const onReady = vi.fn();
	const detach = attachWebcomponent( element, onReady, element.localName );
	detach();

	customElements.define(
		'test-cancelled-provider',
		class extends HTMLElement {}
	);
	document.head
		.querySelector( 'script' )
		.dispatchEvent( new Event( 'load' ) );
	await Promise.resolve();

	expect( onReady ).not.toHaveBeenCalled();
} );

test( 'runs cleanup when an initialized element is detached', () => {
	customElements.define(
		'test-ready-provider',
		class extends HTMLElement {}
	);
	const cleanup = vi.fn();
	const element = document.createElement( 'test-ready-provider' );
	const detach = attachWebcomponent(
		element,
		() => cleanup,
		element.localName
	);
	detach();

	expect( cleanup ).toHaveBeenCalledTimes( 1 );
} );

test( 'shares a script load across independently bundled copies', async () => {
	vi.resetModules();
	const { loadLibScript: secondLoad } =
		await import( '../../utils/libScriptElement' );

	const first = loadLibScript( document );
	const second = secondLoad( document );
	expect( first ).toBe( second );
	expect( document.head.querySelectorAll( 'script' ) ).toHaveLength( 1 );

	document.head
		.querySelector( 'script' )
		.dispatchEvent( new Event( 'load' ) );
	await expect( first ).resolves.toBeUndefined();
} );

test( 'uses an already registered component without loading a script', async () => {
	customElements.define(
		'test-existing-provider',
		class extends HTMLElement {}
	);
	const script = document.createElement( 'script' );
	script.id = 'labirthermal_frontend_js';
	document.head.appendChild( script );
	delete window.labirthermalScriptUrl;

	await expect(
		loadLibScript( document, 'test-existing-provider' )
	).resolves.toBeUndefined();
	expect( document.head.querySelectorAll( 'script' ) ).toHaveLength( 1 );
} );

test( 'waits for registration from an existing script without its own tracking', async () => {
	const script = document.createElement( 'script' );
	script.id = 'labirthermal_frontend_js';
	script.src = '/labirthermal.iife.js';
	document.head.appendChild( script );
	const element = document.createElement( 'test-external-provider' );
	const onReady = vi.fn();

	attachWebcomponent( element, onReady, element.localName );
	expect( onReady ).not.toHaveBeenCalled();
	customElements.define( element.localName, class extends HTMLElement {} );
	await vi.waitFor( () => expect( onReady ).toHaveBeenCalledWith( element ) );
	expect( document.head.querySelectorAll( 'script' ) ).toHaveLength( 1 );
} );

test( 'recognizes the same runtime loaded under another script id', async () => {
	const script = document.createElement( 'script' );
	script.id = 'wordpress-runtime-js';
	script.src = '/labirthermal.iife.js?ver=older';
	document.head.appendChild( script );
	const ready = loadLibScript( document, 'test-other-id-provider' );

	customElements.define(
		'test-other-id-provider',
		class extends HTMLElement {}
	);
	await expect( ready ).resolves.toBeUndefined();
	expect( document.head.querySelectorAll( 'script' ) ).toHaveLength( 1 );
} );

test( 'reports failure of an existing external script', async () => {
	const script = document.createElement( 'script' );
	script.id = 'labirthermal_frontend_js';
	script.src = '/labirthermal.iife.js';
	document.head.appendChild( script );
	const ready = loadLibScript( document, 'test-external-error' );
	script.dispatchEvent( new Event( 'error' ) );

	await expect( ready ).rejects.toThrow( 'Failed to load' );
} );

test( 'ignores stale undefined scripts and loads the correct runtime once', async () => {
	for ( let i = 0; i < 4; i++ ) {
		const script = document.createElement( 'script' );
		script.id = 'labirthermal_frontend_js';
		script.src = 'undefined';
		document.head.appendChild( script );
	}

	const first = loadLibScript( document, 'test-stale-provider' );
	const second = loadLibScript( document, 'test-stale-provider' );
	const scripts = Array.from( document.scripts ).filter( ( script ) =>
		script.src.endsWith( '/labirthermal.iife.js' )
	);

	expect( scripts ).toHaveLength( 1 );
	expect( first ).toBe( second );
	scripts[ 0 ].dispatchEvent( new Event( 'load' ) );
	await expect( first ).resolves.toBeUndefined();
} );

test( 'does not insert an invalid script before the runtime URL is available', async () => {
	delete window.labirthermalScriptUrl;
	await expect(
		loadLibScript( document, 'test-missing-url' )
	).rejects.toThrow( 'script URL is not available' );
	expect( document.head.querySelector( 'script' ) ).toBeNull();
} );

test( 'uses the element document and its custom element registry', async () => {
	const iframe = document.createElement( 'iframe' );
	document.body.appendChild( iframe );
	const frame = iframe.contentWindow;
	const element = frame.document.createElement( 'test-frame-provider' );
	frame.document.body.appendChild( element );
	const onReady = vi.fn();

	attachWebcomponent( element, onReady, element.localName );
	expect( document.head.querySelector( 'script' ) ).toBeNull();
	frame.customElements.define(
		element.localName,
		class extends frame.HTMLElement {}
	);
	frame.document.head
		.querySelector( 'script' )
		.dispatchEvent( new frame.Event( 'load' ) );
	await Promise.resolve();
	expect( onReady ).toHaveBeenCalledWith( element );
} );

test( 'reports a script loading failure', async () => {
	const error = vi.spyOn( console, 'error' ).mockImplementation( () => {} );
	const element = document.createElement( 'test-failed-provider' );
	attachWebcomponent( element, vi.fn(), element.localName );
	document.head
		.querySelector( 'script' )
		.dispatchEvent( new Event( 'error' ) );
	await Promise.resolve();
	await Promise.resolve();

	expect( error ).toHaveBeenCalledWith(
		expect.stringContaining( 'test-failed-provider' ),
		expect.any( Error )
	);
} );

test( 'reports a loaded runtime that did not register the element', async () => {
	const error = vi.spyOn( console, 'error' ).mockImplementation( () => {} );
	const onReady = vi.fn();
	const element = document.createElement( 'test-missing-provider' );
	attachWebcomponent( element, onReady, element.localName );
	document.head
		.querySelector( 'script' )
		.dispatchEvent( new Event( 'load' ) );
	await Promise.resolve();
	await Promise.resolve();

	expect( onReady ).not.toHaveBeenCalled();
	expect( error ).toHaveBeenCalledWith(
		expect.stringContaining( 'test-missing-provider' ),
		expect.objectContaining( {
			message: expect.stringContaining( 'not registered' ),
		} )
	);
} );
