import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const projectRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '..'
);
const source = path.join(projectRoot, 'public', 'icon.svg');
const outputDirectory = path.join(projectRoot, 'public', 'icons');
const sizes = [192, 512];

await mkdir(outputDirectory, { recursive: true });
await Promise.all(
    sizes.map((size) =>
        sharp(source)
            .resize(size, size)
            .png()
            .toFile(path.join(outputDirectory, `app-${size}.png`))
    )
);
