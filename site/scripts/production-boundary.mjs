import path from 'node:path';
import { fileURLToPath } from 'node:url';

const explorationRoot = fileURLToPath(new URL('../art/', import.meta.url));

export function assertProductionModule(id) {
  if (id.startsWith('\0')) return;
  const filename = id.replace(/^\/@fs\//, '/').split(/[?#]/, 1)[0];
  const relative = path.relative(explorationRoot, filename);
  if (relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative))) {
    throw new Error('Production modules cannot load site/art. Promote approved assets to site/src/assets first.');
  }
}

export function productionBoundary() {
  return {
    name: 'my-staff-production-boundary',
    enforce: 'pre',
    resolveId: {
      order: 'pre',
      handler(source, importer) {
        if (source.startsWith('.') && importer) {
          assertProductionModule(path.resolve(path.dirname(importer.split('?')[0]), source));
        } else if (path.isAbsolute(source)) {
          assertProductionModule(source);
        }
        return null;
      },
    },
    load: {
      order: 'pre',
      handler(id) {
        assertProductionModule(id);
        return null;
      },
    },
  };
}
