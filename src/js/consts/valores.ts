/**
 * valores.ts — los vocabularios de la app: los valores que viajan al API (tipos de movimiento y de pedido, roles) y los
 * de las pestañas. Viven aquí y no en los `*.schemas.ts` (que declaran las formas) para que los schemas no redeclaren
 * los nombres de las entidades del contrato, que son los del API (`GET {api}/public-controllers`).
 */

/** Tipos de movimiento del inventario (`ajuste` fija el stock al conteo físico). */
export const TIPOS_MOVIMIENTO = ['entrada', 'salida', 'ajuste'] as const;

/** El tipo de movimiento que fija el stock al conteo físico. */
export const TIPO_AJUSTE = 'ajuste';

/** A quién se le pide un pedido. */
export const TIPOS_PEDIDO = ['proveedor', 'cliente'] as const;

/** Roles de una persona dentro de la empresa (los del API). */
export const ROLES_EMPRESA = ['propietario', 'admin', 'miembro', 'invitado'] as const;

/** El rol con el que se invita a alguien a la empresa. */
export const ROL_EMPRESA_INICIAL = 'miembro';

/** Roles de una persona dentro de un equipo. */
export const ROLES_EQUIPO = ['lider', 'integrante'] as const;

/** Modos del panel de información de un chat. */
export const MODOS_CHAT = ['chat', 'mensaje'] as const;

/** Pestañas de la vista de administración. */
export const PESTANAS_ADMIN = ['usuarios', 'roles', 'almacenamiento', 'cuenta'] as const;

/** La pestaña con la que abre la vista de administración. */
export const PESTANA_ADMIN_INICIAL = PESTANAS_ADMIN[0];

/** Pestañas de la vista de organización. */
export const PESTANAS_ORGANIZACION = ['empresa', 'miembros', 'equipos'] as const;
