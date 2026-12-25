import { execFileSync } from 'node:child_process';
import type { Lang } from '../paths';

/* the language decides fixed words such as "Profile" and where words are divided */
const TOKENS: Record<Lang, object> = { en: {}, de: { lang: 'de', region: 'ch' }, es: { lang: 'es' } };

/* Runs typst with the data and gives back the finished document. The template typst-swiss is a local typst package. */
export function typst(template: 'pdf' | 'sheet', format: 'pdf' | 'svg', lang: Lang, data: string) {
  try {
    return new Uint8Array(execFileSync('typst', ['compile', '--font-path', 'cv/fonts', '--ignore-system-fonts', '--input', `data=${data}`, '--input', `tokens=${JSON.stringify(TOKENS[lang])}`, '--format', format, `cv/${template}.typ`, '-'], { maxBuffer: 32e6, stdio: ['ignore', 'pipe', 'pipe'] }));
  } catch (e) {
    const { code, stderr } = e as { code?: string; stderr?: Uint8Array };
    if (code === 'ENOENT') throw new Error('The CV needs typst. Install it with "brew install typst", see README.md.');
    throw new Error(`typst could not make cv/${template}.typ:\n${stderr ? new TextDecoder().decode(stderr) : e}`);
  }
}
