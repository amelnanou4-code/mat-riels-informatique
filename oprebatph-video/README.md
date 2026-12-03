# OPREBATPH — dossier vidéo

Script, storyboard et dossier de production pour le film institutionnel **OPREBATPH**
(hygiène · prévention · formation). Bilingue français / arabe, deux montages.

| Fichier | Rôle |
|---|---|
| `storyboard-oprebatph.html` | **Document principal** — mise en page complète, prête à présenter et à imprimer en PDF (bouton « Imprimer / PDF ») |
| `script-oprebatph.md` | Script texte seul — à envoyer au client pour validation ou au comédien voix off |
| `images/` | Visuels de référence du storyboard (générés, pour fixer cadre et intention) |
| `build.py` | Générateur : les textes sont dans ce fichier, le HTML et le Markdown en sont produits |

## Modifier le contenu

Tout le texte (plans, durées, voix off FR/AR) est dans `build.py`, dans les listes `V16` et `V09`.
Après modification :

```bash
python3 build.py
```

Le script vérifie aussi la longueur de la voix off par rapport à la durée de chaque plan
(2,5 mots/s en français, 2 mots/s en arabe) et signale les plans trop bavards.

## Ce qui reste à fournir par OPREBATPH

Voir la section 08 du document : logo vectoriel, coordonnées, photos réelles, chiffres vérifiables,
agréments, prononciation du nom, musique sous licence.

## Rappel

Les images de `images/` sont des visuels de référence générés pour le storyboard. Pour le film final,
tourner avec les vraies équipes et les vrais chantiers : c'est ce qui rend un film de prévention crédible.
