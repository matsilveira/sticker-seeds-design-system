// Development plugin: exports the open Figma file's variables as design tokens
// in the DTCG 2025.10 format (https://www.designtokens.org/tr/2025.10/format/).
// The downloaded files replace the ones in the repository's /tokens folder.
//
// Rules:
// - One file per collection. Collections whose modes differ get one file per mode
//   (e.g. responsive.desktop.tokens.json and responsive.mobile.tokens.json).
//   Collections whose modes are identical get a single file.
// - The "brand" collection (primitives) is nested under a "brand" group so it never
//   collides with same-named tokens elsewhere (e.g. Foundation/black exists in brand and alias).
// - Aliases become "{group.token}" references, keeping the semantic -> alias -> brand chain.
// - Boolean/string variables that are not font families, and "_deprecated" names, are skipped.

async function buildTokenFiles() {
  const NAMESPACE = { brand: 'brand' };
  const SKIP_NAME = /(^|\/)_deprecated|↪/;

  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const byId = {};
  for (const c of collections) {
    for (const id of c.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(id);
      if (v) byId[id] = { v, c };
    }
  }

  const pathOf = (v, c) => {
    const parts = v.name.split('/').map((s) => s.trim());
    return NAMESPACE[c.name] ? [NAMESPACE[c.name], ...parts] : parts;
  };

  const round = (n) => Math.round(n * 10000) / 10000;
  const hex = (c) => '#' + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');

  const typeOf = (v) => {
    if (v.resolvedType === 'COLOR') return 'color';
    if (v.resolvedType === 'FLOAT') return 'dimension';
    if (v.resolvedType === 'STRING' && /font family/i.test(v.name)) return 'fontFamily';
    return null;
  };

  const valueOf = (v, raw) => {
    if (raw && raw.type === 'VARIABLE_ALIAS') {
      const target = byId[raw.id];
      if (!target) return null;
      return '{' + pathOf(target.v, target.c).join('.') + '}';
    }
    const t = typeOf(v);
    if (t === 'color') {
      const out = { colorSpace: 'srgb', components: [round(raw.r), round(raw.g), round(raw.b)], hex: hex(raw) };
      if (raw.a !== undefined && raw.a < 1) out.alpha = round(raw.a);
      return out;
    }
    if (t === 'dimension') return { value: raw, unit: 'px' };
    return raw;
  };

  const setDeep = (obj, path, token) => {
    let cur = obj;
    for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]] = cur[path[i]] || {};
    cur[path[path.length - 1]] = token;
  };

  const files = {};
  for (const c of collections) {
    const modeFiles = c.modes.map((m) => ({ mode: m, tree: {} }));
    for (const id of c.variableIds) {
      const entry = byId[id];
      if (!entry) continue;
      const v = entry.v;
      const t = typeOf(v);
      if (!t || SKIP_NAME.test(v.name)) continue;
      for (const mf of modeFiles) {
        const value = valueOf(v, v.valuesByMode[mf.mode.modeId]);
        if (value === null || value === undefined) continue;
        const token = { $type: t, $value: value };
        if (v.description) token.$description = v.description;
        setDeep(mf.tree, pathOf(v, c), token);
      }
    }
    const name = c.name.toLowerCase().replace(/\s+/g, '-');
    const allEqual = modeFiles.every((mf) => JSON.stringify(mf.tree) === JSON.stringify(modeFiles[0].tree));
    if (modeFiles.length === 1 || allEqual) {
      files[`${name}.tokens.json`] = modeFiles[0].tree;
    } else {
      for (const mf of modeFiles) {
        files[`${name}.${mf.mode.name.toLowerCase().replace(/\s+/g, '-')}.tokens.json`] = mf.tree;
      }
    }
  }
  return files;
}

figma.showUI(__html__, { width: 420, height: 460, themeColors: true });

buildTokenFiles()
  .then((files) => figma.ui.postMessage({ type: 'files', files }))
  .catch((err) => figma.ui.postMessage({ type: 'error', message: String(err) }));

figma.ui.onmessage = (msg) => {
  if (msg.type === 'close') figma.closePlugin();
};
