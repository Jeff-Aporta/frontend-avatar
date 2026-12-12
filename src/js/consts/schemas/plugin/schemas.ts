/**
 * schemas.ts — los TIPOS del CONTRATO DE PLUGIN de Avatar (`iswc-plugin/v1`): lo que el manifiesto
 * (`dist/cdn/plugin.json`) publica y lo que el gateway del kit lee para enrutar una ruta a una vista.
 *
 * Regla del repo: los tipos salen de `z.infer<>` y viven aqui; la logica hace `import type`.
 * El manifiesto lo escribe el build (`construirApp` del kit) y lo completa `src/utils/plugin-manifiesto.ts`.
 */
import { z } from '../../../base/zod.js';

/** Una vista del manifiesto (forma v2): `titulo`, la pagina que abre (`ruta`, relativa al repo), sus tags y su layout. */
export const VistaPluginSchema = z.object({
  titulo: z.string().optional(),
  ruta: z.string(),
  tags: z.array(z.string()).default([]),
  layout: z.string().optional(),
});
export type VistaPlugin = z.infer<typeof VistaPluginSchema>;

/** Un layout (armazon) del manifiesto: los tags con los que se monta y, si tiene, la pagina que lo demuestra. */
export const LayoutPluginSchema = z.object({
  titulo: z.string().optional(),
  ruta: z.string().optional(),
  tags: z.array(z.string()).default([]),
});
export type LayoutPlugin = z.infer<typeof LayoutPluginSchema>;

/** El mapa de sellado del build (`asset-hashes.json`): `files` -> ruta -> hash. */
export const SellosSchema = z.object({
  v: z.number().optional(),
  files: z.record(z.string(), z.string()).default({}),
});
export type Sellos = z.infer<typeof SellosSchema>;

/** El manifiesto completo que publica la app: lo que `construirApp` escribe mas lo que lo completa la app. */
export const ManifiestoPluginSchema = z.object({
  schema: z.string(),
  app: z.string(),
  repo: z.string(),
  prefijo: z.string(),
  titulo: z.string().optional(),
  loader: z.string().optional(),
  kit: z.object({ repo: z.string(), sha: z.string() }).optional(),
  tags: z.record(z.string(), z.string()).default({}),
  deps: z.record(z.string(), z.array(z.string())).default({}),
  version: z.string().optional(),
  ruta: z.string().optional(),
  vistas: z.record(z.string(), VistaPluginSchema).optional(),
  layouts: z.record(z.string(), LayoutPluginSchema).optional(),
  rutas: z.record(z.string(), z.string()).optional(),
  datos: z.record(z.string(), z.unknown()).optional(),
  chunks: z.array(z.string()).optional(),
  hashes: z.record(z.string(), z.string()).optional(),
});
export type ManifiestoPlugin = z.infer<typeof ManifiestoPluginSchema>;
