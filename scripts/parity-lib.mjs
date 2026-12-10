// Parity check: code manifest vs Figma manifest. Deterministic, no AI.
// Code is the source of truth: every mismatch is reported as "Figma differs from code".
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

/**
 * Adapter for Storybook's components manifest. The schema "is not a public API and may change"
 * (Storybook docs, Dec 2026), so everything version-specific lives here.
 * Supports the ref-based v1 manifest written by `storybook build` (Storybook 11).
 */
export function readCodeManifest(manifestPath) {
  if (!existsSync(manifestPath)) {
    throw new Error(`No components manifest at ${manifestPath}. Run "npm run build-storybook" first.`);
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (manifest.v !== 1) {
    throw new Error(`Unsupported manifest version ${manifest.v}. Update readCodeManifest() in scripts/parity-lib.mjs.`);
  }
  const base = dirname(manifestPath);
  const components = {};
  for (const entry of Object.values(manifest.components)) {
    const meta = resolveRef(base, entry.docgen)?.reactComponentMeta;
    if (!meta) throw new Error(`No reactComponentMeta for ${entry.id}. Update readCodeManifest().`);
    components[entry.name] = { id: entry.id, description: entry.description ?? '', props: meta.props ?? {} };
  }
  return components;
}

function resolveRef(base, value) {
  if (!value?.$ref) return value;
  const [file, pointer] = value.$ref.split('#');
  const doc = JSON.parse(readFileSync(join(base, file), 'utf8'));
  return pointer.split('/').filter(Boolean).reduce((node, key) => node?.[key], doc);
}

const unquote = (v) => String(v).trim().replace(/^['"`]|['"`]$/g, '');

/**
 * Turns one code prop into what Figma can express, or explains why it can't.
 * enum -> VARIANT, boolean -> VARIANT (true/false) or BOOLEAN, string -> TEXT,
 * ReactNode content slot -> TEXT or INSTANCE_SWAP (optional in Figma).
 * Optional text and slot props may have a Figma-only visibility toggle named has<Prop>.
 */
export function figmaShapeOf(name, prop) {
  const type = prop.type ?? {};
  const raw = type.raw ?? type.name ?? '';
  const def = prop.defaultValue?.value;
  if (/^on[A-Z]/.test(name)) return { skip: 'event handler: behavior, not expressible in Figma' };
  if (/^Code only:/i.test(prop.description ?? '')) return { skip: 'marked "Code only" in its description' };
  if (type.name === 'enum' && Array.isArray(type.value)) {
    const values = type.value.map((v) => unquote(v.value));
    if (values.every((v) => v === 'true' || v === 'false') && values.length === 2) {
      return { kind: 'boolean', default: def === undefined ? 'false' : unquote(def) };
    }
    if (values.some((v) => !/^[\w./:-]+$/.test(v))) return { skip: `type ${raw}: not a closed list of values` };
    return { kind: 'variant', values, default: def === undefined ? null : unquote(def) };
  }
  if (type.name === 'boolean') return { kind: 'boolean', default: def === undefined ? 'false' : unquote(def) };
  if (type.name === 'string') return { kind: 'text', optional: !prop.required };
  if (type.name === 'ReactNode') return { kind: 'slot', optional: !prop.required };
  return { skip: `type ${raw || type.name}: content slot or data, not a Figma property` };
}

/** The normalized spec a Figma library must match, derived from code. */
export function expectedFigmaSpec(codeComponents) {
  const spec = {};
  for (const [name, comp] of Object.entries(codeComponents)) {
    if (comp.id.startsWith('layout-')) continue; // layout primitives are named auto-layout frames, not components
    if (!comp.id.startsWith('components-')) continue; // prototypes and anything else outside the design system
    const properties = {};
    const notExpressible = {};
    for (const [propName, prop] of Object.entries(comp.props)) {
      const shape = figmaShapeOf(propName, prop);
      if (shape.skip) notExpressible[propName] = shape.skip;
      else properties[propName] = shape;
    }
    spec[name] = { description: comp.description, properties, notExpressible };
  }
  return spec;
}

/** Compares the code-derived spec with a Figma manifest. Returns rows for the report. */
export function compare(spec, figmaManifest) {
  const rows = [];
  const figma = figmaManifest.components ?? {};
  const add = (component, property, check, ok, detail = '') => rows.push({ component, property, check, ok, detail });

  for (const [name, expected] of Object.entries(spec)) {
    const fig = figma[name];
    if (!fig) {
      add(name, '—', 'component exists in Figma', false, 'missing in Figma');
      continue;
    }
    add(name, '—', 'component exists in Figma', true);
    const figProps = fig.properties ?? {};
    for (const [prop, shape] of Object.entries(expected.properties)) {
      const fp = figProps[prop];
      if (!fp) {
        if (shape.kind === 'slot') continue; // a slot may be filled by editing the instance's layers
        add(name, prop, 'property exists', false, 'missing in Figma');
        continue;
      }
      if (shape.kind === 'variant') {
        const ok = fp.type === 'VARIANT';
        add(name, prop, 'type VARIANT', ok, ok ? '' : `Figma has ${fp.type}`);
        const want = [...shape.values].sort().join(', ');
        const got = [...(fp.values ?? [])].map(String).sort().join(', ');
        add(name, prop, 'allowed values', want === got, want === got ? '' : `code: ${want} | Figma: ${got}`);
        if (shape.default !== null) {
          const gotDef = String(fp.default);
          add(name, prop, 'default', gotDef === shape.default, gotDef === shape.default ? '' : `code: ${shape.default} | Figma: ${gotDef}`);
        }
      } else if (shape.kind === 'boolean') {
        const asVariant = fp.type === 'VARIANT' && [...(fp.values ?? [])].map(String).sort().join() === 'false,true';
        const ok = fp.type === 'BOOLEAN' || asVariant;
        add(name, prop, 'type BOOLEAN or true/false VARIANT', ok, ok ? '' : `Figma has ${fp.type}`);
        const gotDef = String(fp.default);
        add(name, prop, 'default', gotDef === shape.default, gotDef === shape.default ? '' : `code: ${shape.default} | Figma: ${gotDef}`);
      } else if (shape.kind === 'text') {
        const ok = fp.type === 'TEXT';
        add(name, prop, 'type TEXT', ok, ok ? '' : `Figma has ${fp.type}`);
      } else if (shape.kind === 'slot') {
        const ok = fp.type === 'TEXT' || fp.type === 'INSTANCE_SWAP';
        add(name, prop, 'content slot as TEXT or INSTANCE_SWAP', ok, ok ? '' : `Figma has ${fp.type}`);
      }
    }
    // Figma-only visibility toggles for optional text: has<Prop> (e.g. hasHint), BOOLEAN or true/false VARIANT.
    const toggles = new Set(
      Object.entries(expected.properties)
        .filter(([, s]) => (s.kind === 'text' || s.kind === 'slot') && s.optional)
        .map(([p]) => `has${p[0].toUpperCase()}${p.slice(1)}`),
    );
    for (const prop of Object.keys(figProps)) {
      if (toggles.has(prop)) continue;
      if (!(prop in expected.properties)) {
        add(name, prop, 'property exists in code', false, 'extra in Figma (not in code, or not expressible)');
      }
    }
  }
  for (const name of Object.keys(figma)) {
    if (name.startsWith('_') || name.startsWith('.')) continue; // private Figma helpers (not published)
    if (!(name in spec)) add(name, '—', 'component exists in code', false, 'extra in Figma');
  }
  return rows;
}
