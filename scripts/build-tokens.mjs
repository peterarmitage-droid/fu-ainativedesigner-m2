// Builds CSS custom properties from the DTCG token files in /tokens.
// Output: tokens/build/primitives.css (:root) and one file per mode.
// Semantic tokens keep their references, so --color-background-accent
// points at var(--color-blue-600) in the generated CSS.
import StyleDictionary from 'style-dictionary';

const modes = {
  light: ':root, [data-theme="light"]',
  dark: '[data-theme="dark"]',
  grayscale: '[data-theme="grayscale"]',
};

const base = {
  log: { verbosity: 'silent', warnings: 'disabled' },
  usesDtcg: true,
};

// Primitives and typography, once.
const primitives = new StyleDictionary({
  ...base,
  source: ['tokens/primitives.json', 'tokens/typography.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'tokens/build/',
      files: [
        {
          destination: 'primitives.css',
          format: 'css/variables',
          options: { selector: ':root', outputReferences: true },
        },
      ],
    },
  },
});
await primitives.buildAllPlatforms();

// Semantic tokens, one file per mode.
for (const [mode, selector] of Object.entries(modes)) {
  const sd = new StyleDictionary({
    ...base,
    include: ['tokens/primitives.json'],
    source: [`tokens/semantic.${mode}.json`],
    platforms: {
      css: {
        transformGroup: 'css',
        buildPath: 'tokens/build/',
        files: [
          {
            destination: `semantic.${mode}.css`,
            format: 'css/variables',
            filter: (token) => token.isSource,
            options: { selector, outputReferences: true },
          },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
}

console.log('Tokens built: tokens/build/{primitives,semantic.light,semantic.dark,semantic.grayscale}.css');
