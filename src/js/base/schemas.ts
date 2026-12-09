/**
 * schemas.ts — los tipos de `src/js/base` (el estandar del repo: los tipos SOLO aqui;
 * la logica hace `import type`). Los esquemas Zod viven aqui con el tipo que derivan.
 */

/**
 * El host de un componente: el elemento con sus `props` (la clase base los declara con un getter/setter).
 * Los componentes reciben este tipo, asi que no hace falta castearlo para leer o escribir sus props.
 */
export type HostComponente<P> = HTMLElement & {
  /** Se lee completo. */
  get props(): P;
  /** Se escribe parcial (la clase base mezcla lo nuevo con lo anterior). */
  set props(v: Partial<P> | null | undefined);
};

// ---- de campos.ts ---------------------------------------------------

// ---- de componente.ts -----------------------------------------------
export type ToastEstatico = { promise?(p: Promise<unknown>, mensajes: object): Promise<unknown> };

// ---- de intencion.ts ------------------------------------------------

// ---- de props-registro.ts -------------------------------------------

// ---- de zod.ts ------------------------------------------------------
