// Export the Figma side of the parity check.
// Run with the Figma MCP tool use_figma (read-only) on your copy of the
// Playground Design System library, then save the returned JSON as
// figma/figma-manifest.json and run: npm run build-storybook && npm run parity
// It loads each page without switching to it, so one call covers the whole file.
// Pages whose names start with "Track B" hold the prototype template, not the system: skipped.
const components = {};
for (const page of figma.root.children) {
  if (page.name.startsWith('Track B')) continue;
  await page.loadAsync();
  for (const n of page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })) {
    if (n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET') continue; // variants
    const properties = {};
    for (const [k, d] of Object.entries(n.componentPropertyDefinitions)) {
      const name = k.split('#')[0];
      properties[name] = { type: d.type, default: d.defaultValue };
      if (d.type === 'VARIANT') properties[name].values = d.variantOptions;
    }
    components[n.name] = {
      id: n.id,
      key: n.key,
      page: page.name,
      type: n.type,
      variants: n.type === 'COMPONENT_SET' ? n.children.length : 1,
      properties,
    };
  }
}
return { fileKey: figma.fileKey, generatedAt: new Date().toISOString(), components };
