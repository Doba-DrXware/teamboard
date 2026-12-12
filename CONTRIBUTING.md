# CONTRIBUTING

## Branches

- feat/<description> : nouvelle fonctionnalite
- fix/<description> : correction
- docs/<description> : documentation

## Commits (Conventional Commits)

- feat: ...
- fix: ...
- docs: ...
- chore: ...

## Pull Requests

- Titre : phrase imperative courte
- Description : 2-3 lignes
- Lien : Closes #<numero-issue>
- Taille : < 200 lignes si possible
- Branche a jour : git pull --rebase origin main

## Definition of Done

1. La feature fonctionne (npm run dev)
2. Les criteres d'acceptation sont remplis
3. La branche est a jour avec main
4. Les commits sont conventionnels
5. La PR est petite et claire
6. Aucun fichier hors scope n'est modifie
7. Aucun console.log de debug

## Interdits

- Push direct sur main
- PR sans issue associee
- PR sans review du Lead
- git push --force (sans --with-lease)