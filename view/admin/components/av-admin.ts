/**
 * <av-admin> — shell de Administración: pestañas Usuarios | Roles y permisos | Mi cuenta. Solo con `avatar.seguridad`
 * (si no, «Sin permiso»; Mi cuenta sí la ve cualquiera). Habla con los plugins de identidad (`auth()`) y permisos
 * (`permisos()`) de DER y reparte props; los hijos solo pintan y emiten `av-*`.
 */
import { soloPestana } from '../../../src/js/components/av/av-pestanas.js';
import { crearComponente, define, html, avisar } from '../../../src/js/base/componente.js';
import { z } from '../../../src/js/base/zod.js';
import type { AvAdminProps, Rol, RolUsuario, Usuario, UsuarioForm } from '../../../src/js/consts/schemas/admin.schemas.js';
import { AccionRolSchema, CatalogoEntradaSchema, RolSchema, RolUsuarioSchema, SesionSchema, UsuarioSchema } from '../../../src/js/consts/schemas/admin.schemas.js';
import { sinPermiso as estadoSinPermiso } from '../../../src/js/consts/estados.js';
import { auth, cerrarSesion, dominio, mensajeDe, permisos, refrescarPermisos } from '../../../src/js/core/api.js';
import { type ClienteIdentity, type ClientePermisos, type Controlador } from '../../../src/js/consts/schemas/controllers.schemas.js';
import { estado } from '../../../src/js/core/estado.js';
import { ACCION, puede } from '../../../src/js/core/permisos.js';
import { ir } from '../../../src/js/core/router.js';
import { cuerpoUsuario, GRUPO } from '../utils/admin.js';
import './av-usuario-form.js';
import './av-usuarios.js';
import './av-roles.js';
import './av-almacenamiento.js';

type ConProps = HTMLElement & { props: Record<string, unknown> };
type Host = HTMLElement & { props: Partial<AvAdminProps> };
type Campo = HTMLElement & { value: string };

const plano = (p: unknown): unknown => (p && typeof p === 'object' && 'toJSON' in p && typeof (p as { toJSON: unknown }).toJSON === 'function' ? (p as { toJSON(): unknown }).toJSON() : p);
const planos = (lista: unknown): unknown[] => (Array.isArray(lista) ? lista.map(plano) : []);
const fecha = (v: unknown): string => (v instanceof Date ? v.toISOString() : typeof v === 'string' ? v : '');

const AvAdmin = crearComponente<AvAdminProps>(import.meta.url, 'av-admin', { id: null, pestana: 'usuarios', version: 0 }, (root, props, host) => {
  const h = host as Host;
  const admin = puede(estado.perfil, ACCION.seguridad, 'PUT');
  const q = <T extends HTMLElement>(sel: string) => root.querySelector(sel) as T | null;
  const fallo = (err: unknown) => avisar(mensajeDe(err), 'danger');
  const ctlAuth = <K extends keyof ClienteIdentity['controllers']>(clave: K): Controlador<ClienteIdentity['controllers'][K]> => {
    const c = auth().controllers[clave];
    if (!c) throw new Error(`No hay controller ${clave}`);
    return c as Controlador<ClienteIdentity['controllers'][K]>;
  };
  const ctlPermisos = <K extends keyof ClientePermisos['controllers']>(clave: K): Controlador<ClientePermisos['controllers'][K]> => {
    const c = permisos().controllers[clave];
    if (!c) throw new Error(`No hay controller ${clave}`);
    return c as Controlador<ClientePermisos['controllers'][K]>;
  };

  // ---- usuarios
  let usuarios: Usuario[] = [];
  let roles: Rol[] = [];
  let asignaciones: RolUsuario[] = [];
  const cargarUsuarios = async () => {
    const u = q<ConProps>('#usuarios');
    if (!u) return;
    u.props = { cargando: true };
    try {
      const [lu, lr, la] = await Promise.all([ctlAuth('usuarios').list(), ctlPermisos('roles').query({ where: { igrupo: GRUPO } }), ctlPermisos('rolesUsuario').list()]);
      const ru = z.array(UsuarioSchema).safeParse(planos(lu));
      const rr = z.array(RolSchema).safeParse(planos(lr));
      const ra = z.array(RolUsuarioSchema).safeParse(planos(la));
      usuarios = ru.success ? ru.data : [];
      roles = rr.success ? rr.data : [];
      asignaciones = ra.success ? ra.data : [];
    } catch (err) {
      fallo(err);
    }
    u.props = { items: usuarios, roles, asignaciones, cargando: false };
  };
  const abrirUsuario = (datos: UsuarioForm) => (q<ConProps>('#usuario-form')!.props = { abierto: true, datos, error: '', ocupado: false });
  const guardarUsuario = async (e: Event) => {
    const { datos } = (e as CustomEvent<{ datos: UsuarioForm }>).detail;
    const form = q<ConProps>('#usuario-form')!;
    form.props = { ocupado: true, error: '' };
    try {
      const c = ctlAuth('usuarios');
      if (datos.nuevo) await c.post(c.pojo(cuerpoUsuario(datos)));
      else await c.put(c.pojo(cuerpoUsuario(datos)));
      form.props = { abierto: false, ocupado: false };
      avisar(datos.nuevo ? `Usuario ${datos.iusuario} creado` : 'Usuario actualizado', 'success');
      await cargarUsuarios();
    } catch (err) {
      form.props = { ocupado: false, error: mensajeDe(err) };
    }
  };
  const editarUsuario = (e: Event) => {
    const { iusuario } = (e as CustomEvent<{ iusuario: string }>).detail;
    const u = usuarios.find((x) => x.iusuario === iusuario);
    if (u) abrirUsuario({ nuevo: false, iusuario: u.iusuario, nombre: u.nombre ?? '', email: u.email ?? '', password: '', bactivo: u.bactivo !== false });
  };
  const eliminarUsuario = async (e: Event) => {
    const { iusuario } = (e as CustomEvent<{ iusuario: string }>).detail;
    if (iusuario === estado.yo?.iusuario) return avisar('No puedes eliminar tu propio usuario', 'warning');
    try {
      const c = ctlAuth('usuarios');
      await c.delete(c.pojo({ iusuario }));
      avisar(`Usuario ${iusuario} eliminado`, 'neutral');
      await cargarUsuarios();
    } catch (err) {
      fallo(err);
    }
  };
  const cambiarRol = async (e: Event) => {
    const { iusuario, irol } = (e as CustomEvent<{ iusuario: string; irol: string }>).detail;
    try {
      const c = ctlPermisos('rolesUsuario');
      for (const a of asignaciones.filter((x) => x.iusuario === iusuario && x.irol !== irol)) await c.delete(c.pojo({ iusuario, irol: a.irol }));
      if (irol && !asignaciones.some((x) => x.iusuario === iusuario && x.irol === irol)) await c.post(c.pojo({ iusuario, irol, bprincipal: true }));
      avisar(`Rol de ${iusuario} actualizado`, 'success');
      await refrescarPermisos();
      await cargarUsuarios();
    } catch (err) {
      fallo(err);
    }
  };

  // ---- roles
  const cargarRoles = async () => {
    const r = q<ConProps>('#roles');
    if (!r) return;
    r.props = { cargando: true, error: '' };
    try {
      const [lr, la, cat] = await Promise.all([ctlPermisos('roles').query({ where: { igrupo: GRUPO } }), ctlPermisos('acciones').list(), permisos()['call']('profile', { catalogo: '1' })]);
      const rr = z.array(RolSchema).safeParse(planos(lr));
      const ra = z.array(AccionRolSchema).safeParse(planos(la));
      const rc = z.array(CatalogoEntradaSchema).safeParse(cat);
      const ids = new Set((rr.success ? rr.data : []).map((x) => x.irol));
      r.props = { roles: rr.success ? rr.data : [], acciones: ra.success ? ra.data.filter((a) => ids.has(a.irol)) : [], catalogo: rc.success ? rc.data : [], cargando: false };
    } catch (err) {
      r.props = { cargando: false, error: mensajeDe(err) };
    }
  };
  const conRoles = async (fn: () => Promise<unknown>, ok: string) => {
    const r = q<ConProps>('#roles')!;
    r.props = { ocupado: true, error: '' };
    try {
      await fn();
      avisar(ok, 'success');
      await refrescarPermisos();
      r.props = { ocupado: false };
      await cargarRoles();
    } catch (err) {
      r.props = { ocupado: false, error: mensajeDe(err) };
    }
  };
  const crearRol = (e: Event) => {
    const { irol, nombre } = (e as CustomEvent<{ irol: string; nombre: string }>).detail;
    const c = ctlPermisos('roles');
    void conRoles(() => c.post(c.pojo({ irol, igrupo: GRUPO, nombre, bactivo: true })), `Rol ${irol} creado`);
  };
  const ponerAccion = (e: Event) => {
    const { irol, iaccion, valor } = (e as CustomEvent<{ irol: string; iaccion: string; valor: boolean }>).detail;
    void conRoles(() => permisos()['call']('load', { acciones: [{ irol, iaccion, valor }] }), `${iaccion} → ${irol}`);
  };
  const quitarAccion = (e: Event) => {
    const { irol, iaccion } = (e as CustomEvent<{ irol: string; iaccion: string }>).detail;
    const c = ctlPermisos('acciones');
    void conRoles(() => c.delete(c.pojo({ irol, iaccion })), `Acción ${iaccion} quitada de ${irol}`);
  };

  // ---- mi cuenta
  const cargarSesiones = async () => {
    const lista = q<HTMLElement>('#sesiones');
    if (!lista) return;
    try {
      const r = z.array(SesionSchema).safeParse(await auth()['sessions']());
      const sesiones = r.success ? r.data : [];
      lista.replaceChildren(html`${sesiones.map((s) => html`
        <li class="sesion" data-actual=${s.actual ? '1' : '0'}>
          <iswc-icon icon=${/m[oó]vil|android|iphone/i.test(s.dispositivo ?? '') ? 'mdi:cellphone' : 'mdi:monitor'}></iswc-icon>
          <span class="texto"><strong>${s.navegador ?? 'Navegador'} · ${s.so ?? 'SO'}</strong><span>${s.ip ?? ''}${s.actual ? ' · esta sesión' : ''}</span></span>
          ${fecha(s.ultimo_acceso ?? s.emitido) ? html`<iswc-relative-time date=${fecha(s.ultimo_acceso ?? s.emitido)} format="short"></iswc-relative-time>` : html`<span></span>`}
        </li>`)}`);
    } catch (err) {
      fallo(err);
    }
  };
  const cambiarClave = async () => {
    const actual = q<Campo>('#c-actual')!.value;
    const nueva = q<Campo>('#c-nueva')!.value;
    const repetir = q<Campo>('#c-repetir')!.value;
    if (nueva.length < 8) return avisar('La nueva contraseña debe tener al menos 8 caracteres', 'warning');
    if (nueva !== repetir) return avisar('Las contraseñas no coinciden', 'warning');
    try {
      await auth()['changePassword']({ actual, nueva });
      for (const id of ['#c-actual', '#c-nueva', '#c-repetir']) q<Campo>(id)!.value = '';
      avisar('Contraseña actualizada; las demás sesiones se cerraron', 'success');
      await cargarSesiones();
    } catch (err) {
      fallo(err);
    }
  };
  const cerrarTodas = async () => {
    try {
      await auth()['logoutAll']();
    } catch (err) {
      fallo(err);
    }
    await cerrarSesion();
    ir('acceso');
  };

  // ---- almacenamiento
  const cargarAlmacenamiento = async () => {
    const a = q<ConProps>('#almacenamiento');
    if (!a) return;
    try {
      const r = (await dominio()['ajustesArchivos']!(true)) as { max_mb: number; tope_mb: number; archivos: number | null; bytes: number | null };
      a.props = { maxMb: r.max_mb, topeMb: r.tope_mb, archivos: r.archivos, bytes: r.bytes };
    } catch (err) {
      fallo(err);
    }
  };
  const guardarAlmacenamiento = async (e: Event) => {
    const a = q<ConProps>('#almacenamiento')!;
    a.props = { ocupado: true };
    try {
      await dominio()['guardarAjustesArchivos']!((e as CustomEvent<{ max_mb: number }>).detail);
      avisar('Límite actualizado', 'success');
      await cargarAlmacenamiento();
    } catch (err) {
      fallo(err);
    }
    a.props = { ocupado: false };
  };

  const cambiarPestana = (e: Event) => {
    const { name } = (e as CustomEvent<{ name: string }>).detail;
    if (name === 'usuarios' || name === 'roles' || name === 'almacenamiento' || name === 'cuenta') h.props.pestana = name;
  };
  const pestanaInicial = admin ? props.id ?? props.pestana : 'cuenta';

  root.append(html`
    <div class="pagina" part="pagina"
      onav-usuario-nuevo=${() => abrirUsuario({ nuevo: true, iusuario: '', nombre: '', email: '', password: '', bactivo: true })}
      onav-usuario-editar=${editarUsuario} onav-usuario-eliminar=${eliminarUsuario} onav-usuario-rol=${cambiarRol}
      onav-usuario-guardar=${guardarUsuario} onav-usuario-cerrar=${() => (q<ConProps>('#usuario-form')!.props = { abierto: false })}
      onav-almacenamiento-guardar=${guardarAlmacenamiento} onav-rol-crear=${crearRol} onav-accion-poner=${ponerAccion} onav-accion-quitar=${quitarAccion}>
      <iswc-page-header id="cabecera">
        <iswc-button slot="acciones" variant="outlined compact" color="neutral" oniswc-click=${() => (h.props = { version: (props.version ?? 0) + 1 })}><iswc-icon slot="start" icon="mdi:refresh"></iswc-icon>Actualizar</iswc-button>
      </iswc-page-header>
      ${admin ? null : html`<iswc-empty-state id="sin-permiso"></iswc-empty-state>`}
      <av-pestanas vista="admin"><iswc-tab-group active=${pestanaInicial} oniswc-tab-show=${cambiarPestana}>
        ${admin ? html`<iswc-tab slot="nav" panel="usuarios"><iswc-icon slot="start" icon="mdi:account-multiple-outline"></iswc-icon>Usuarios</iswc-tab>
          <iswc-tab slot="nav" panel="roles"><iswc-icon slot="start" icon="mdi:shield-key-outline"></iswc-icon>Roles y permisos</iswc-tab>
          <iswc-tab slot="nav" panel="almacenamiento"><iswc-icon slot="start" icon="mdi:database-cog-outline"></iswc-icon>Almacenamiento</iswc-tab>` : null}
        <iswc-tab slot="nav" panel="cuenta"><iswc-icon slot="start" icon="mdi:account-cog-outline"></iswc-icon>Mi cuenta</iswc-tab>
        ${admin ? html`<iswc-tab-panel name="usuarios"><av-usuarios id="usuarios"></av-usuarios></iswc-tab-panel>
          <iswc-tab-panel name="roles"><av-roles id="roles"></av-roles></iswc-tab-panel>
          <iswc-tab-panel name="almacenamiento"><av-almacenamiento id="almacenamiento"></av-almacenamiento></iswc-tab-panel>` : null}
        <iswc-tab-panel name="cuenta">
          <div class="cuenta">
            <iswc-card variant="outlined">
              <strong slot="header"><iswc-icon icon="mdi:lock-reset"></iswc-icon> Cambiar contraseña</strong>
              <div class="campos">
                <iswc-input id="c-actual" type="password" label="Contraseña actual" password-toggle autocomplete="current-password"></iswc-input>
                <iswc-input id="c-nueva" type="password" label="Nueva contraseña" password-toggle autocomplete="new-password" hint="Mínimo 8 caracteres"></iswc-input>
                <iswc-input id="c-repetir" type="password" label="Repetir nueva" password-toggle autocomplete="new-password"></iswc-input>
              </div>
              <iswc-button variant="compact" slot="footer" id="cambiar-clave" color="brand" oniswc-click=${cambiarClave}>Cambiar contraseña</iswc-button>
            </iswc-card>
            <iswc-card variant="outlined">
              <strong slot="header"><iswc-icon icon="mdi:devices"></iswc-icon> Sesiones activas</strong>
              <iswc-button slot="header-actions" variant="plain compact" color="neutral" oniswc-click=${cargarSesiones}><iswc-icon icon="mdi:refresh"></iswc-icon></iswc-button>
              <ul id="sesiones" class="sesiones"></ul>
              <iswc-button slot="footer" id="cerrar-todas" variant="outlined compact" color="danger"><iswc-icon slot="start" icon="mdi:logout"></iswc-icon>Cerrar todas las sesiones</iswc-button>
              <iswc-popconfirm for="cerrar-todas" message="Se cerrará tu sesión en todos los dispositivos, también en este." oniswc-popconfirm-confirm=${cerrarTodas}>
                <iswc-button variant="compact" slot="confirm" color="danger">Cerrar todas</iswc-button>
                <iswc-button slot="cancel" variant="outlined compact" color="neutral">Cancelar</iswc-button>
              </iswc-popconfirm>
            </iswc-card>
          </div>
        </iswc-tab-panel>
      </iswc-tab-group></av-pestanas>
      <av-usuario-form id="usuario-form"></av-usuario-form>
    </div>
  `);
  q<ConProps>('#cabecera')!.props = { titulo: 'Administración', subtitulo: admin ? 'Usuarios, roles y permisos de Avatar' : 'Tu cuenta y tus sesiones', icono: 'mdi:shield-account-outline' };
  const sinPermiso = q<ConProps>('#sin-permiso');
  if (sinPermiso) sinPermiso.props = estadoSinPermiso('administración', 'Solo un administrador gestiona usuarios y roles. Aquí puedes administrar tu cuenta.', 'mdi:shield-lock-outline');
  void cargarSesiones();
  if (!admin) return;
  void cargarUsuarios();
  void cargarRoles();
  void cargarAlmacenamiento();
}, soloPestana);

define('av-admin', AvAdmin);
