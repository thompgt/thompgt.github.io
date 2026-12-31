import { z } from 'astro/zod';
import data from './resume.json';

/**
 * Edit `resume.json`, not this file. It is checked here on every build, so a
 * mistake in it stops the deploy instead of publishing a broken page.
 */
const text = z.string().trim().min(1);

const role = z.strictObject({
  company: text,
  title: text,
  dates: text,
  /** One line shown on the collapsed home-page card. Defaults to the first point. */
  summary: text.optional(),
  /** Bullets; wrap text in **double asterisks** to bold it. */
  points: z.array(text),
});

const schema = z.strictObject({
  education: z.strictObject({ school: text, degree: text, minor: text, graduation: text }),
  experience: z.array(role).min(1),
  /** Academic projects that appear on the resume but don't have their own project page. */
  resumeProjects: z.array(role),
  skills: z.array(z.strictObject({ category: text, items: z.array(text).min(1) })).min(1),
  coursework: z.array(text),
  interests: z.array(z.strictObject({ emoji: text, label: text })),
});

const result = schema.safeParse(data);
if (!result.success) {
  const problems = result.error.issues.map((i) => `  ${i.path.join('.') || 'file'}: ${i.message}`);
  throw new Error(`src/data/resume.json is not valid:\n${problems.join('\n')}`);
}

export type Role = z.infer<typeof role>;

export const { education, experience, resumeProjects, skills, coursework, interests } = result.data;
