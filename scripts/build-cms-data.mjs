import { writeFile } from 'node:fs/promises';
import { createJiti } from 'jiti';
import { createCms } from 'v0-cms';

const jiti = createJiti(import.meta.url);
const { default: config } = await jiti.import('../v0-cms.config.ts');
const cms = createCms({ config });
const entries = await cms.getEntries('projects');

const projects = entries
  .filter(({ data }) => data.status === 'featured')
  .sort((a, b) => a.data.order - b.data.order)
  .map(({ data }, index) => ({
    number: String(index + 1).padStart(2, '0'),
    title: data.title,
    type: data.type,
    description: data.description,
    tech: data.technologies,
    github: data.githubUrl ?? '',
    live: data.liveUrl ?? '',
    image: data.image,
    tone: data.tone,
  }));

if (projects.length === 0) {
  throw new Error('Add at least one featured project in .v0-cms/projects before building.');
}

await writeFile(
  new URL('../src/data/projects.generated.ts', import.meta.url),
  `const projects = ${JSON.stringify(projects, null, 2)} as const;\n\nexport default projects;\n`,
);
