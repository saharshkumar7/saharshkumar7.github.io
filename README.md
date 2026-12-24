# saharshkumar7.github.io

Home page for my projects: https://saharshkumar7.github.io/

## Projects

| Project | What it does | Code |
|---|---|---|
| [KinShield](https://akshatinnovate-png.github.io/KinShield/) | A family shield against cyber fraud, built with Akshat Sarkar and Aarush | [GitHub](https://github.com/akshatinnovate-png/KinShield) |
| [Moleprint](https://saharshkumar7.github.io/moleprint/) | Finds whose copy of an exam paper leaked, from a photo | [GitHub](https://github.com/saharshkumar7/moleprint) |
| [Freelunch](https://saharshkumar7.github.io/freelunch/) | Finds and closes free-money loops in shop rules | [GitHub](https://github.com/saharshkumar7/freelunch) |
| [OriginLock](https://saharshkumar7.github.io/originlock/) | Firewall for AI agents that blocks private data going to an address a stranger supplied | [GitHub](https://github.com/saharshkumar7/originlock) |
| [BabelControl](https://saharshkumar7.github.io/babelcontrol/) | Cross-lingual AI Control benchmark and local runtime defense across Indic scripts and Romanized code-mixing | [GitHub](https://github.com/saharshkumar7/babelcontrol) |
| [MoneyWise](https://saharshkumar7.github.io/MoneyWise/) | Pocket money and savings tracker for students | [GitHub](https://github.com/saharshkumar7/MoneyWise) |
| [Rakshak v2](https://saharshkumar7.github.io/Rakshak-v2/) | Shield against scam calls, phishing links, fake UPI codes and expired medicine | [GitHub](https://github.com/saharshkumar7/Rakshak-v2) |
| [Khadya Disha](https://saharshkumar7.github.io/khadya-disha/) | Voice-first guide to an FSSAI food registration or licence | [GitHub](https://github.com/saharshkumar7/khadya-disha) |
| [HalfSecond](https://saharshkumar7.github.io/halfsecond/) | Finds near-misses between people and vehicles in a video of a school gate | [GitHub](https://github.com/saharshkumar7/halfsecond) |
| [LabelLens](https://saharshkumar7.github.io/LabelLens/) | Reads the tiny print on medicine strips and food labels aloud | [GitHub](https://github.com/saharshkumar7/LabelLens) |
| [RxMunshi](https://saharshkumar7.github.io/RxMunshi/) | Approval-based assistant for Indian pharmacies | [GitHub](https://github.com/saharshkumar7/RxMunshi) |
| [Apple at 50](https://saharshkumar7.github.io/Apple-at-50/) | Apple-inspired web experience in plain HTML, CSS and JavaScript | [GitHub](https://github.com/saharshkumar7/Apple-at-50) |
| [Rakshak](https://saharshkumar7.github.io/Rakshak/) | The first version of Rakshak | [GitHub](https://github.com/saharshkumar7/Rakshak) |

## How the site is made

Plain HTML, CSS and JavaScript. There is no build step.

| File | What it does |
|---|---|
| `index.html` | All the content |
| `stamps3d.js` | The 3D stamps in the hero (WebGL2). Without WebGL it shows a normal grid |
| `demos.js` | The small playable demo for each project |
| `main.js` | Scrolling, dialogs, the postcard form and the GitHub list |
| `tools/stamps.py` | Draws the stamps and saves them to `assets/stamps` |
| `tools/name_sdf.py` | Builds the ink texture for the Hindi and English name |
| `tools/pages.py` | Builds the page for each project, share images and the sitemap |
| `tools/fonts.py` | Downloads the fonts |

To add a project, draw its stamp in `tools/stamps.py`, run the script, then copy one of the project blocks in `index.html`.

## How the redirects work

GitHub Pages addresses are case-sensitive. `404.html` and `redirect.js` send links with the wrong capitals, or a project's old name, to the right place.

After renaming a project, add its old name to `OLD_NAMES` in `redirect.js`, and update `PROJECTS`, `index.html` and the table above.
