const toggle = document.querySelector('.theme-toggle');
function setDarkMode(enabled) {
  document.documentElement.classList.toggle('dark', enabled);
  toggle.setAttribute('aria-pressed', String(enabled));
  toggle.title = enabled ? 'Switch to light mode' : 'Switch to dark mode';
}
setDarkMode(matchMedia('(prefers-color-scheme: dark)').matches);
toggle.addEventListener('click', () => {
  setDarkMode(!document.documentElement.classList.contains('dark'));
});

// Build the download from the visible card so edits carry over automatically.
const profileName = document.querySelector('.details h1').textContent.trim();
const role = document.querySelector('.role').textContent.trim();
const skills = Array.from(document.querySelectorAll('.skills li'), (skill) => {
  return '- ' + skill.textContent.trim();
});
const experience = Array.from(document.querySelectorAll('.timeline li'), (entry) => {
  return Array.from(entry.children, (line) => line.textContent.trim()).join('\n');
});
const profile = [
  profileName,
  role,
  '',
  'Technical skills',
  ...skills,
  '',
  'Career journey',
  experience.join('\n\n'),
  ''
].join('\n');
const download = document.querySelector('.profile-download');
download.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(profile);
download.hidden = false;
