// GitHub Pages addresses are case-sensitive: /moneywise/ is a 404 when the repo is called MoneyWise.
// GitHub shows 404.html for any such address, and this sends the visitor to the right project.
;(() => {
  const PROJECTS = ['babelcontrol', 'moleprint', 'freelunch', 'originlock', 'MoneyWise', 'Rakshak-v2', 'Rakshak', 'LabelLens', 'Apple-at-50', 'RxMunshi', 'khadya-disha', 'halfsecond']
  const OLD_NAMES = { 'rakshak-sdg': 'Rakshak-v2' }

  const [, first = '', ...rest] = location.pathname.split('/')
  const typed = first.toLowerCase()
  const match = (names) => names.find((name) => name.toLowerCase() === typed)

  const go = (name) => {
    // The same name means the project exists but the page inside it does not, so redirecting would loop.
    if (!name || name === first) return false
    location.replace(`/${name}/${rest.join('/')}${location.search}${location.hash}`)
    return true
  }

  if (!typed || go(OLD_NAMES[typed] ?? match(PROJECTS)) || match(PROJECTS)) return

  // Projects added after this list was written.
  fetch('https://api.github.com/users/saharshkumar7/repos?per_page=100')
    .then((response) => (response.ok ? response.json() : []))
    .then((repos) => go(match(repos.filter((repo) => repo.has_pages).map((repo) => repo.name))))
    .catch(() => {})
})()
