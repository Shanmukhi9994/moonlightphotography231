const { execSync } = require('child_process');
try {
  execSync('npm run build', { stdio: 'pipe' });
  console.log('Build successful');
} catch (error) {
  require('fs').writeFileSync('build_error.log', error.stdout.toString() + '\n' + error.stderr.toString());
  console.log('Build failed, logged to build_error.log');
}
