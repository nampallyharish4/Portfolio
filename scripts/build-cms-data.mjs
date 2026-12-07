import { writeFile } from 'node:fs/promises';
import { createJiti } from 'jiti';
import { createCms } from 'v0-cms';

const jiti = createJiti(import.meta.url);
const { default: config } = await jiti.import('../v0-cms.config.ts');
const cms = createCms({ config });
const entries = await cms.getEntries('projects');
const profiles = await cms.getEntries('profile');
const skills = await cms.getEntries('skills');
const experience = await cms.getEntries('experience');
const education = await cms.getEntries('education');
const credentials = await cms.getEntries('credentials');
const profile = profiles.find(({ slug }) => slug === 'harish');

if (!profile) {
  throw new Error('Add the Harish profile in .v0-cms/profile before building.');
}

const orderedData = (items) => items
  .sort((a, b) => a.data.order - b.data.order)
  .map(({ data }) => data);

const projects = entries
  .filter(({ data }) => data.status === 'featured')
  .sort((a, b) => a.data.order - b.data.order)
  .map(({ data }, index) => ({
    number: String(index + 1).padStart(2, '0'),
    title: data.title,
    type: data.type,
    description: data.description,
    highlights: data.highlights ?? [],
    tech: data.technologies,
    github: data.githubUrl ?? '',
    live: data.liveUrl ?? '',
    image: data.image,
    tone: data.tone,
  }));

if (projects.length === 0) {
  throw new Error('Add at least one featured project in .v0-cms/projects before building.');
}

const portfolio = {
  skills: orderedData(skills),
  experience: orderedData(experience),
  education: orderedData(education),
  credentials: orderedData(credentials),
};

await writeFile(
  new URL('../src/data/projects.generated.ts', import.meta.url),
  `const projects = ${JSON.stringify(projects, null, 2)} as const;\n\nexport default projects;\n`,
);

await writeFile(
  new URL('../src/data/profile.generated.ts', import.meta.url),
  `const profile = ${JSON.stringify(profile.data, null, 2)} as const;\n\nexport default profile;\n`,
);

await writeFile(
  new URL('../src/data/portfolio.generated.ts', import.meta.url),
  `const portfolio = ${JSON.stringify(portfolio, null, 2)} as const;\n\nexport default portfolio;\n`,
);
