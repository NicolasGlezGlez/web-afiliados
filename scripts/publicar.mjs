// Genera la web y la sube a la rama gh-pages, que es la que sirve GitHub Pages.
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8' }).trim();
const conf = (k) => git('.', 'config', k);
const origen = git('.', 'remote', 'get-url', 'origin');
rmSync('dist', { recursive: true, force: true });
execFileSync('npm run build', { stdio: 'inherit', shell: true });
git('dist', 'init', '-q', '-b', 'gh-pages');
git('dist', 'config', 'core.autocrlf', 'false');
git('dist', 'add', '-A');
git('dist', '-c', `user.name=${conf('user.name')}`, '-c', `user.email=${conf('user.email')}`, 'commit', '-q', '-m', 'Publicar web');
git('dist', 'push', '-q', '--force', origen, 'gh-pages');
rmSync('dist/.git', { recursive: true, force: true });
console.log('Subida. GitHub tarda un poco en actualizarla.');
