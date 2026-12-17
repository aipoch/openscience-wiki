---
title: "Créer et partager un film de recherche"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Créer et partager un film de recherche

Transformez une conversation terminée en brève présentation pour une réunion de groupe ou une remise de projet. Open-Science construit le film à partir d'un disque gelé de la session et génère la narration en anglais localement. La création de films utilise toujours votre modèle configuré. Le résultat explique les travaux existants; il ne réexamine pas l'analyse et ne certifie pas ses conclusions.

## Préparer la session et la narration {/* #prepare-film */}

1. Utilisez l'application de bureau ou l'application web locale authentifiée et ouvrez la session et la branche que vous souhaitez présenter. Finissez d'abord la réponse actuelle. Une session vide ou une session en attente de réponse ne peut pas générer un film.
2. Vérifiez les entrées enregistrées, les résultats et les limitations. Retirer le matériel sensible de la source que vous avez l'intention de partager avant de commencer; examiner le film généré séparément avant de le distribuer.
3. Dans **Settings → Model**, confirmer un modèle principal compatible et des références de travail. Un abonnement Codex existant peut rester sélectionné avec l'exécution Codex.
4. Ouvrir **Local capabilities → Research narration → Install**. Attendez **Installed**. Ces ressources fournissent un langage anglais et sont réutilisées pour des films ultérieurs. Alternativement, la boîte de dialogue film offre **Install and generate** quand la narration est manquante.

Le moteur de parole fonctionne localement après l'installation, mais l'auteur de film basé sur le modèle utilise le fournisseur sélectionné. Gardez l'ordinateur en marche et suffisamment de stockage libre disponible pour les médias générés.

## Générer et regarder {/* #generate-film */}

1. Ouvrez **Session actions → Generate research film**. La même action est disponible sous **Autres actions**.
2. Choisissez **Film mode → Research explanation** pour la question, les méthodes et les résultats, **Operation replay** pour les actions de conversation, ou **Scene video** pour une scène 3D préparée. Lisez l'explication d'utilisation du modèle, résolvez les conditions préalables énumérées, puis sélectionnez **Start generation**. Préparez la scène d'abord pour [Vidéo de scène](#scene-video).
3. Suivez les étapes de l'écriture et de la génération des médias. Vous pouvez fermer le dialogue pendant que la génération continue, puis rouvrir **View generation progress**. **Cancel** arrête le film, pas la conversation source.
4. Lorsque **Research film ready** apparaît, vérifiez le titre et la durée, puis choisissez **Play research film**.
5. Regardez tout le film. Vérifiez les numéros, les unités, les explications, les visuels, la narration et les limites indiquées par rapport à la session source. Porter une attention particulière à la question de savoir si des exemples hypothétiques ou des résultats préliminaires sont encore décrits comme tels.

Comparez colonnes, filtres, ordre des lignes et valeurs tracées au tableau source. Pour une conversation chinoise, les sous-titres chinois apparaissent au-dessus de l’anglais. La voix lit uniquement l’anglais.

<Screenshot src="/img/open-science/v141/film-mode.webp" alt="Modes Research explanation, Operation replay et Scene video" width={1440} height={1000} windowBounds={[360, 140, 720, 411]} href="/docs/img/open-science/v141/film-mode.webp" linkLabel="Modes Research explanation, Operation replay et Scene video" />

Chaque branche de conversation conserve sa propre sortie de film. Ouvrez la branche prévue avant de générer ou de visionner un film; un film sur une branche n'est pas automatiquement le film pour une autre. L'auteur du film consomme des jetons de modèle même si la narration fonctionne localement.

<p className="example-label"><strong>Exemple travaillé</strong> Expliquez un exemple d'enseignement à cinq chiffres</p>

Démarrer une conversation avec Codex et envoyer :

```text
In English, explain a small hypothetical teaching example: observations
are 2, 4, 6, 8, 10. Compute their mean and median, then explain in no more
than 200 words why this five-number example does not support a claim
about a real population. Do not use tools or create files.
Keep the numerical result explicit.
```

La réponse complète donne une moyenne et médiane de **6** et explique l'absence d'une population définie ou d'un plan d'échantillonnage. Vérifiez ces points avant de sélectionner **Generate research film**. C'est un exemple d'enseignement, pas une étude empirique.

![Recherche-production de films à partir d'une conversation d'enseignement terminée](/img/open-science/v120/film-progress.webp)

![Film de recherche prêt avec narration et lecture en anglais](/img/open-science/v120/film-ready.webp)

Dans v1.2.1, passer à une autre session n'arrête pas la génération de films. Gardez l'application en cours d'exécution et retournez à la session source **View generation progress** ou **View research film** pour inspecter le résultat. L'annulation explicite du travail de film arrête toujours la génération.

## Exporter un film examiné {/* #export-film */}

 Ouvrez le lecteur généré dans l'aperçu. Sélectionnez **More actions → Download** pour enregistrer le lecteur portable HTML. Pour un fichier vidéo, sélectionnez **Export MP4**; si vous l'invitez, choisissez **Install and export**. Enregistrez dans la boîte de dialogue de bureau ou le flux de téléchargement du navigateur, puis vérifiez le fichier résultant.

Les menus de l’aperçu et de l’onglet préservent la même narration sans perte pour un même film.

Attendez que l'exportation finisse, puis rouvrez le fichier sauvegardé en dehors d'Open-Science. Vérifiez la lecture, le son, les légendes et la fin. L'annulation d'une boîte de dialogue de sauvegarde ne produit pas de fichier exporté. Conserver la session originale ou [`.science` programme de recherche](research-packages.md) lorsque les destinataires ont besoin d'inspecter les preuves sous-jacentes; un MP4 seul est une présentation.

![Lecteur de films de recherche et contrôle des exportations de MP4](/img/open-science/v120/film-player.webp)

##  Préparer un film de la scène 3D {/* #scene-video */}

1. Dans la branche prévue, demandez à la Agent d'utiliser la **3D Assets** pour préparer une scène prête à filmer à partir des résultats de recherche existants et de la publier en tant qu'artefact.
2. Finissez cette réponse, puis ouvrez **Generate research film → Film mode → Scene video**.
3. Si **This branch needs a film-ready 3D scene.** apparaît, retournez à la même branche et préparez ou corrigez la scène. Sélectionner ce mode seul ne crée pas la scène préalable.
4. Démarrer la génération lorsque les exigences sont satisfaites. Examiner le lecteur complet, la narration et la navigation de scène avant d'exporter.3D présentation n'ajoute aucune nouvelle preuve expérimentale. Vérifiez le nom, les éléments et les commandes de la scène. Si une figure peut être projetée en 3D, essayez cette commande avant le partage.

Si la scène manque, choisissez **Copy prompt → Go to conversation** dans une branche modifiable. Collez le texte et vérifiez la mention de compétence **/3D Assets** avant l’envoi. Le film suit la conversation visible depuis le premier message et reprend les dernières modifications de la scène.

<Screenshot src="/img/open-science/v144/scene-original.webp" alt="Copy prompt et Go to conversation dans Scene video" width={1440} height={1000} windowBounds={[360, 140, 720, 551]} href="/docs/img/open-science/v144/scene-original.webp" linkLabel="Copy prompt et Go to conversation dans Scene video" />

##  Générer et partager depuis un navigateur {/* #web-film */}

L'application web locale authentifiée prend en charge la génération et l'exportation de films. Lors de la première utilisation, le rendu a besoin d'un composant de navigateur d'environ **100 MB**, téléchargé et mis en cache sur l'ordinateur hôte. Gardez l'hôte en ligne pour ce téléchargement et en cours d'exécution pendant la génération/exportation.

Un navigateur jumelé peut générer et jouer un film sans prendre en charge la vue de session du bureau. Playback utilise un document isolé sans requêtes réseau externes, formulaires, pop-ups ou contrôle d'application. Exportez le lecteur portable HTML lorsque les destinataires ont besoin d'une copie autonome, et rouvrez cette copie avant de partager.

## Gérer un film de recherche dans le terminal {/* #film-cli */}

[Préparez la session et la narration](#prepare-film). Remplacez les identifiants du projet, de la session et de la branche. Gardez la même branche et le même mode pour chaque commande. Choisissez **research-explanation**, **operation-replay** ou **scene-video**.

```bash
open-science session film generate SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
open-science session film status SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
```

Répétez **status** jusqu’à la fin de la tâche. L’ancien film peut rester disponible pendant la génération. Pour interrompre la tâche, remplacez **status** par **cancel**. Utilisez le **result.filmId** de la version voulue comme **FILM_ID**.

```bash
open-science session film export SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --film-id FILM_ID --output ./film.mp4 --resolution 1080p --json
```

Pour le lecteur HTML, indiquez **./film.html** dans **--output** et omettez **--resolution**. Vérifiez **bytes** et **sha256** dans le compte rendu puis lisez le fichier. [SDK / MCP](../reference/api.md#film-api)

## Régénérer ou récupérer {/* #film-recovery */}

Alors qu'un film de recherche est généré, sa conversation reste en **Active** avec le statut du film visible. Si une boîte de dialogue film est bloquée par une autre génération de conversation, sélectionnez **Go to conversation** pour ouvrir ce propriétaire et inspecter les progrès avant de commencer une autre tâche.

Lorsqu'un film est interrompu et que le dialogue offre **Retry**, reprendre pour réutiliser des scènes validées, narration et timings. Les points de contrôle survivent à un redémarrage du processus. **Generate again** commence une nouvelle tentative à la place; l'utiliser lors de la modification du contenu prévu ou en rejetant délibérément la tentative précédente. Inspecter le progrès et le film terminé après chaque action.

- Si la génération vous demande de sélectionner un modèle ou de vérifier les identifiants, corrigez cette exigence dans **Settings → Model**, puis retournez à la session.
- Si le téléchargement de narration échoue, utilisez **Retry** et attendez **Installed** avant de générer à nouveau.
- Utilisez **View research film → Generate again** après avoir modifié la session ou lorsque le résultat nécessite une autre tentative. Confirmer la nouvelle génération; il peut prendre plusieurs minutes et utiliser à nouveau la capacité du modèle.
- Utilisez la boîte de dialogue de film **More actions → Delete research film** seulement lorsque vous voulez supprimer les fichiers de film locaux de cette branche. La confirmation explique que le contenu de la conversation et les copies enregistrées séparément sont conservés.

Voir [rejouer la session](session-replay.md) pour inspecter les étapes retenues et [reproductibilité](reproducibility.md) pour effectuer une vérification séparée.

## Narration distante pour les intégrations {/* #remote-narration */}

v1.3.5 ajoute un backend vocal HTTP distant facultatif à la [bibliothèque de films de recherche](https://github.com/aipoch/open-science/blob/v1.3.5/packages/research-film/README.md#remote-speech-backends). L’hôte peut transmettre des paramètres par requête au format audio-speech ou chat-completions ; le service doit renvoyer un audio WAV compatible. Omettre ces paramètres conserve la narration locale. Il s’agit d’une fonction de bibliothèque, pas d’un réglage d’images ni d’un nouveau sélecteur vocal de bureau. Le texte à lire est envoyé à l’adresse configurée et peut entraîner des frais.
