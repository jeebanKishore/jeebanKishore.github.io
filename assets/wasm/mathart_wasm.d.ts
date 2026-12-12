/* tslint:disable */
/* eslint-disable */

export function colorize_field(field: Float32Array | number[], kind: string, palette_name: string): Uint8ClampedArray;

export function field_to_stream_wasm(field: Float32Array | number[], w: number, h: number, kind: string, size_mm: number, levels: number): Float32Array;

export function optimize_stream_wasm(buf: Float32Array | number[], tol_mm: number): string;

export function render_raster_tile(id: string, params_json: string, seed: number, w: number, h: number, tx: number, ty: number, tw: number, th: number): Float32Array;

export function render_vector(id: string, params_json: string, seed: number): Float32Array;

export function run_cut_ready_wasm(buf: Float32Array | number[], pen: number, mode: string, bridge: number, bridges_per: number, min_width: number, min_gap: number, resolution: number, halo_offset: number): string;

export function supports_raster(id: string): boolean;

export function supports_vector(id: string): boolean;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly colorize_field: (a: number, b: number, c: number, d: number, e: number, f: number) => any;
    readonly field_to_stream_wasm: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => any;
    readonly optimize_stream_wasm: (a: number, b: number, c: number, d: number) => void;
    readonly render_raster_tile: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number) => void;
    readonly render_vector: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly run_cut_ready_wasm: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number) => void;
    readonly supports_raster: (a: number, b: number) => number;
    readonly supports_vector: (a: number, b: number) => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_export: (a: number, b: number) => number;
    readonly __wbindgen_export2: (a: number, b: number, c: number) => void;
    readonly __wbindgen_export3: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_add_to_stack_pointer: (a: number) => number;
    readonly __wbindgen_export4: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
