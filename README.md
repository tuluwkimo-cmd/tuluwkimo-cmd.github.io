# Tulu Wario Kimo

My personal website: <https://tuluwkimo-cmd.github.io/>

## How to update it

Edit or add a file here on GitHub and commit. The site rebuilds by itself, usually within a few minutes.

| To change | Edit |
|---|---|
| Add a project | New file in `_projects/` (copy one and change it). `order` sets its place; `group` its filter (ai, software, community, research); `cover` its picture; `why` and `how` its summary; `featured: true` puts it on the home page. |
| First-screen picture tiles | `_data/glance.yml` |
| Story scenes on the home page | `_data/scenes.yml` |
| Photos and their credits | `_data/photos.yml`, `assets/img/photo/` |
| Hill-to-technology path | `_data/signal_path.yml` |
| Experience tabs | `_data/experience.yml` |
| Achievements | `_data/recognition.yml` (`mark` is the big word or number) |
| Publications and research updates | `_data/research.yml` |
| Home page questions | `_data/thinking.yml` |
| Timeline | `_data/timeline.yml` |
| Leadership roles | `_data/leadership.yml` |
| Subjects studied | `_data/learning.yml` |
| Skills (name, level, logo) | `_data/skills.yml`, logos in `assets/img/skills/` |
| Beyond the Code | `_data/beyond.yml` |
| Story text | `story.html` |
| Home introduction | `index.html` |

Pictures go in `assets/img/`. The résumé page is built from the same files, so it stays current.

In the `.yml` files, keep the indentation, and put text that contains a colon in "quotes".
If a change does not appear, open the repository's **Actions** tab to see what went wrong.

## Contact form

The form prepares a Telegram message; the visitor sends it. The site has no server and stores nothing.
