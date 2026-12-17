---
title: "Conversations et demandes en attente"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Conversations et demandes en attente {/* #conversations-and-queued-requests */}

Le Compositeur envoie des instructions et des références d'entrée à la session en cours et vous permet de préparer des suivis pendant l'exécution. **Queue · Non enregistré** signifie qu'une requête en attente n'est pas encore une instruction de transcription enregistrée.

## Commencez par une idée de recherche {/* #research-starters */}

Les tâches **Find literature**, **Deep paper reading**, **Statistical analysis** et **Scientific plotting** proposent des modèles de demande.

1. Ouvrez **New** dans le projet voulu. Conservez votre brouillon avant de choisir une tâche : un clic remplace le brouillon actuel.
2. Survolez une tâche pour lire sa demande complète. En quittant la tâche, le brouillon réapparaît. Le survol n’envoie rien.
3. Cliquez pour insérer le modèle, puis remplissez les champs surlignés. **Tab / Shift+Tab** passe d’un champ à l’autre ; le reste du texte est aussi modifiable.
4. Joignez les vraies données ou publications et attendez la fin du transfert. Adaptez la question, les méthodes et les fichiers attendus.
5. Vérifiez le modèle, la demande et les pièces jointes avant l’envoi. Contrôlez les sources et résultats reçus.

**Import previous research** importe séparément un paquet `.science`. Une tâche rapide ne fournit ni données ni preuves.

<Screenshot src="/img/open-science/v141/quick-task.webp" alt="Requête Find literature avec sujet et période modifiables" width={1440} height={1000} windowBounds={[460, 360, 770, 365]} href="/docs/img/open-science/v141/quick-task.webp" linkLabel="Requête Find literature avec sujet et période modifiables" />

## Préparer une demande avec un résultat vérifiable {/* #prepare-a-request-with-a-checkable-outcome */}

Sélectionnez **New** dans le projet prévu et entrez une requête dans **Ask anything**. Nommez l'entrée, la sortie souhaitée et toutes les contraintes de méthode. Pour un exemple de démarrage complet, suivez [Votre premier projet](first-project.md).

| Entrée | Décision | Vérifier avant d'envoyer |
| --- | --- | --- |
| + → Joindre les fichiers | Choisissez un fichier local et attendez le téléchargement | présence prévue de puces; aucun transfert n'est toujours actif |
| puce de pièce jointe | Aperçu de l'entrée par étape | Nom et contenu correspondent aux données prévues |
| Supprimer la pièce jointe | Supprimer son projet de référence | Ne supprime pas le fichier local original |
| + → Vos fichiers | Sélectionnez un fichier de projet existant | Correct artefact/version, pas seulement un nom similaire |
| `@` | Sélectionnez un fichier/un article ou une référence bibliographique disponible | Choisissez une suggestion réelle pour lier la référence |
| `/` | Sélectionnez un Skill disponible | La méthode est pertinente et les conditions préalables sont disponibles |
| `#` | Renvoie une transcription de session pour ce tour | Ne promet pas d'inclure tous les fichiers/groupes de cette session |
| + → Enregistrer en tant que compétence | [Transformer une branche terminée en Skill réutilisable](../skills/create.md) | Finir l'activité courante; Inspecter l'infobulle s'il n'est pas disponible et vérifier le paquet enregistré |
| + → Contexte | Inspecter l'utilisation actuelle du contexte | De nouvelles sessions non envoyées peuvent avoir une entrée désactivée |
| + → Revue | Demander un examen lorsqu'il y a un travail admissible | Un résultat et un chemin d'examen compatible sont requis |

Les longues colles en texte clair au-dessus des caractères 10,000 ou des lignes 300 deviennent des pièces jointes gérées. **Show in text field** restaure ce texte à l'éditeur lorsqu'il est offert. Au début d'un Compositeur vide, Up/Down navigue l'historique de l'invite; inspecter les pièces jointes restaurées avant de les remettre.

## Sélectionnez comment le travail commence {/* #select-how-work-begins */}

Le sélecteur de modèle choisit parmi les modèles configurés. Ses options de raisonnement dépendent du modèle/cadre. Les modifications s'appliquent aux demandes subséquentes, pas à un tour déjà lancé. **Agent controls** expose le mode d'autorisation, le choix d'auto-révision, le choix de Specialist et la délégation; Chacun d'eux a un effet distinct.

| Contrôle de l'envoi | Utilisation | Résultat/boundaire |
| --- | --- | --- |
| Envoyer un message | Séance intermédiaire, demande prête | Enregistre un message utilisateur et démarre l'exécution |
| Plus d'options d'envoi → Planifier d'abord | Examiner les étapes avant l'exécution | Répondre au plan avant le début des travaux approuvés |
| Discussion parallèle | Discutez dans un onglet indépendant avec des outils restreints | De nouveaux projets héritent du modèle de conversation et de l'effort de raisonnement; Vérifiez la sélection Side Chat avant d'envoyer. Voir [Side Chat](delegation.md) |
| Branche | Poursuite indépendante, le cas échéant | Vérifier l'historique/fichiers hérités; voir [Sessions](sessions.md) |
| Ajouter un message à la file d'attente | Préparer un suivi en cours d'exécution | En attente de la demande reste Non sauvegardé jusqu'à la livraison |
| Annuler l'exécution | Arrêter l'exécution en cours | Attendre l'annulation; les résultats déjà enregistrés ne sont pas automatiquement annulés |

## Dicter un brouillon hors ligne {/* #dictation */}

1. Sous macOS ou Windows x64, placez le curseur dans le brouillon ou le champ du modèle. Cliquez sur **Voice input** à côté de **Send**. Au premier usage, téléchargez le moteur et le modèle de base pour le mandarin, l’anglais, le cantonais, le japonais et le coréen. Installez le modèle commun au français et à l’espagnol dans **Settings → Model → Local capabilities**.
2. Autorisez le microphone et choisissez **Start dictation** si nécessaire. Parlez dès que **Recording…** apparaît. La transcription se fait sur cet ordinateur. Vérifiez l’aperçu, puis choisissez **Stop dictation** pour garder le texte ou **Esc** pour l’abandonner. Aucune de ces actions n’envoie le message.
3. Si vous changez de conversation, revenez au champ initial. Le texte se place à la position d’origine du curseur. Si le brouillon a changé, relisez-le avant de choisir **Insert dictation**. Vérifiez les noms et les chiffres avant l’envoi.

### Dicter dans l’application web locale {/* #web-dictation */}

1. Connectez-vous à l’application web sur l’ordinateur qui exécute Open-Science. Choisissez **Voice input** près de **Send**. Si **Enable offline dictation** ou **Update available** apparaît, ouvrez **Open Settings** pour vérifier **Model → Local capabilities**. Le micro web ne lance pas le téléchargement.

   <Screenshot src="/img/open-science/v144/voice.webp" alt="Open Settings avant l’installation du modèle vocal" width={1440} height={1000} windowBounds={[452, 500, 782, 304]} href="/docs/img/open-science/v144/voice.webp" linkLabel="Open Settings avant l’installation du modèle vocal" />

2. Sur Mac ou PC Windows compatible, cherchez **Offline voice input → Install**. Le moteur vocal est inaccessible depuis un autre appareil. Le bureau Linux n’affiche pas de micro.

   <Screenshot src="/img/open-science/v144/speech.webp" alt="Saisie vocale hors ligne dans Local capabilities" width={1440} height={1000} windowBounds={[445, 602, 744, 231]} href="/docs/img/open-science/v144/speech.webp" linkLabel="Saisie vocale hors ligne dans Local capabilities" />

3. Une fois le modèle prêt, sélectionnez de nouveau **Voice input** et autorisez le micro dans les paramètres du site. L’audio reste sur cet ordinateur. **Stop dictation** ou un changement de conversation insère le texte dans le brouillon initial. **Cancel** ou **Esc** annule l’enregistrement. Relisez avant **Send**.

## Raffiner un projet de question {/* #optimize-question */}

Dans un projet, rédiger un projet **Ask anything**, puis sélectionner **Optimize question** à côté des contrôles de l'agent. Un modèle configuré et disponible est requis. L'action utilise le modèle de tâche **Settings → Model → Conversation models → Prompt optimization**; **Same as main model** suit Main.

1. Gardez la question de recherche, les apports réels et les contraintes importantes dans le projet. Cliquez sur **Optimize question** pour commencer; taper seul n'invoque pas l'optimisation.
2. Attendez le repêchage. Utilisation **Cancel optimization** pour arrêter. Si vous modifiez le brouillon pendant que la requête est en cours d'exécution, son résultat tardif n'est pas appliqué sur vos modifications.
3. Lire le résultat avant d'envoyer. Vérifier les numéros, les identifiants, la portée et toute nouvelle exigence suggérée. Le texte réécrit remplace le projet; il n'a pas été envoyé comme message de conversation.
4. Sélectionner **Undo optimization** pour restaurer l'ébauche originale, ou modifier le résultat vous-même. L'édition manuelle met fin à l'occasion d'annulation en une seule étape. Les pièces jointes en texte collé supprimées peuvent être restaurées comme du texte en ligne plutôt que comme des liens manquants.
5. Sélectionner **Send message** seulement lorsque la question est prête. Si l'optimisation échoue, conservez l'ébauche originale, vérifiez le modèle sélectionné et essayez à nouveau le cas échéant.

<p className="example-label"><strong>Exemple travaillé</strong> Gardez une question d'enseignement dans ses preuves</p>

Avec la sélection de Codex, cette ébauche a été affinée tout en conservant les cinq valeurs et la portée hypothétique :

```text
Explain the mean and median of 2, 4, 6, 8, 10 for a hypothetical
teaching example. Why can we not generalize to a population?
Keep it concise.
```

Le projet révisé demande explicitement des limites sans avoir inventé les participants, les mesures ou les citations. **Undo optimization** restaure la question originale. L'exemple [Modèle de projet](projects.md#optimization-template) fournit ces contraintes; l'optimisation ne vérifie pas la réponse éventuelle.

![Une question anglaise raffinée dans le Compositeur avec l'optimisation Undo disponible](/img/open-science/v121/optimized-question.webp)

## Envoyer des commentaires précis {/* #send-precise-feedback */}

<p className="example-label"><strong>Exemple</strong> Demander des contrôles d'entrée et de sortie dans un plan</p>

Si le plan omet une vérification de l'intégrité de la source ou de la sortie, demandez-le avant d'approuver. Adaptez les exigences de sortie ci-dessous à votre tâche :

```text
Add an explicit before/after SHA-256 check and reopen all three saved
outputs. Use compact sample labels in the plot, and include their exact
original column-name mapping in the CSV/report.
```

Cette demande a été soumise par **Respond to Plan → Send Plan feedback**, puis approuvée par le plan révisé. Ce n'était pas une démonstration de la livraison en file d'attente. Voir [Planification](planning.md) pour les commandes et les captures d'écran réelles.

Pour une tâche en cours d'exécution, utilisez la file d'attente lorsque vous devez modifier l'instruction suivante. Indiquer les changements et les besoins. Une mise à jour de message n'autorise pas elle-même l'installation d'un nouveau paquet demandé ou un accès plus large aux fichiers.

## Gérer la file d'attente d'une tâche courante {/* #manage-a-running-tasks-queue */}

1. Entrez le suivi dans Demandez n'importe quoi pendant que l'exécution est active.
2. Sélectionnez **Add message to queue**, puis élargissez son compte pour lire le texte en attente.
3. Utilisez **Edit queued message** pour le ramener dans le Compositeur. Préserver/supprimer un avant-projet existant si l'application le demande.
4. **Remove queued message** supprime l'article en attente, pas une instruction déjà livrée.
5. Faites glisser la poignée de réordre. Pour réorganiser le clavier, focalisez-le, appuyez sur **Espace** pour récupérer l'élément, **En haut/en bas** pour le déplacer, puis **Espace** pour le déposer.
6. **Send now** demande la livraison par le biais du chemin de suivi supporté par le cadre.
7. Vérifiez que la réponse tient compte de la correction.

Lire **Sending…**, **Stopping…** ou **Message en attente envoyé après la fin de l'exécution en cours**. Certains États-cadres reportent l'exécution. **Non enregistré** signifie que le texte n'est pas encore un message de transcription durable; préserver le texte en attente avant de fermer/recharger. Un avertissement de branche signifie que la file d'attente appartient à un autre chemin de message. Résoudre une erreur d'envoi sur l'élément existant avant d'ajouter des duplicatas.

### Corriger la consigne avant le prochain appel d’outil {/* #send-now */}

Pendant l’exécution de l’Agent intégré, choisissez **Send now** dans la file. La correction passe avant les appels d’outils en attente, sans annuler les actions effectuées. Après confirmation du modèle, elle apparaît comme un message distinct. Un échec confirmé la reporte au tour suivant. En cas de doute, copiez le texte et vérifiez la conversation avant de le supprimer ou de le renvoyer.

<p className="example-label"><strong>Exemple pratique</strong> Corriger la dernière observation</p>

Demandez la moyenne et la médiane de 2, 4, 6, 8, 12. Pendant le calcul, mettez en file la correction de 12 en 30 et cliquez sur **Send now**. La moyenne passe de 6,4 à 10 et la médiane reste à 6. Joignez les données corrigées au résultat.

<Screenshot src="/img/open-science/v142/queued.webp" alt="Correction en attente et bouton Send now" width={1440} height={1000} windowBounds={[389, 793, 891, 195]} href="/docs/img/open-science/v142/queued.webp" linkLabel="Correction en attente et bouton Send now" />

<Screenshot src="/img/open-science/v142/ack.webp" alt="Correction affichée en cours de tâche" width={1440} height={1000} windowBounds={[400, 84, 862, 228]} href="/docs/img/open-science/v142/ack.webp" linkLabel="Correction affichée en cours de tâche" />

### Récupérer un brouillon ou relancer un tour {/* #retry-turn */}

Si l’enregistrement est lent, le message reste en attente. Attendez la confirmation pour éviter un doublon. **Stop** retire un complément encore en préparation. Après **Message not sent**, vérifiez le texte et les pièces jointes récupérés. En cas de **Message delivery unconfirmed**, consultez d’abord la conversation pour éviter un doublon.

Si le dernier tour a échoué, corrigez la cause et vérifiez les actions et fichiers déjà produits. **Retry** reprend le même message et le même tour en conservant résultats, erreur, brouillon et pièces jointes. Pour modifier la demande, [créez une révision](sessions.md).

L’aperçu, **Retry** et le renvoi après modification conservent la version jointe au départ. Joignez la nouvelle version à un nouveau message.

### Modifier et réorganiser les suivis pendant la rédaction d'un rapport {/* #edit-and-reorder-follow-ups-while-a-report-is-being-written */}

Pour réviser plusieurs messages en file d'attente, modifier la requête prévue, ajuster sa commande, puis supprimer toute demande dont vous n'avez plus besoin :

1. Sélectionnez **Edit queued message** à côté de l'élément prévu. Il se déplace dans le Compositeur et quitte temporairement la file d'attente.
2. Révisez le texte et sélectionnez **Add message to queue**. Vérifier à nouveau sa position; une requête éditée peut revenir à la fin.
3. Pour déplacer la requête plus tôt, focalisez sa poignée **Recommander le message en attente**, appuyez sur **Espace**, utilisez les touches fléchées, puis appuyez à nouveau sur **Espace**.
4. Utilisez **Remove queued message** à côté d'un rappel ou d'une instruction dont vous n'avez plus besoin.
5. Après la livraison, vérifiez la transcription enregistrée pour le texte final et la commande. Les demandes retirées ne doivent pas apparaître comme instructions livrées.

![Les deux autres demandes après édition et réorganisation](/img/open-science/local-todo-batch/14-queue-reordered.webp)

Vérifiez que les réponses livrées suivent le contenu et l'ordre édités. Les éléments marqués **Non enregistré** n'ont pas entré la transcription enregistrée; copier le texte non envoyé important avant de fermer ou de redémarrer.

**Exit queued editing** termine le mode d'édition de la file d'attente et laisse le texte dans le Compositeur. L'édition supprime l'élément original de la file d'attente, de sorte que la sortie ne le remet pas en arrière. Pour le conserver, vérifiez le brouillon et ajoutez-le à nouveau à la file d'attente; pour le jeter, effacer le projet.

### Préserver les pièces jointes lors de l'édition {/* #preserve-attachments-when-editing */}

Lorsqu'une requête en file d'attente comprend un fichier, confirmez que sa puce est toujours présente à chaque fois que vous rouvrez l'éditeur. Changez les instructions, puis sélectionnez **Add message to queue**. Après la livraison, comparez le fichier affiché dans le message utilisateur sauvegardé avec l'entrée prévue. Demandez une somme de contrôle lorsque l'identité exacte du fichier est importante.

![La demande de pièce jointe éditée livrée avec son dossier et son somme de contrôle](/img/open-science/sept11-completion/queue-result.webp)

### Une pièce jointe en attente devient indisponible {/* #a-queued-attachment-becomes-unavailable */}

Si un message en file d'attente édité s'arrête avec **Le fichier géré ou sa session est supprimé.**, inspecter ses puces de pièce jointe et le fichier original dans les fichiers. Préserver le texte de la requête, réattacher le fichier actuel dans un nouveau message ordinaire, et réessayer. Éviter d'envoyer à plusieurs reprises la même référence de fixation. Gardez l'erreur et l'identité du fichier pour un rapport de diagnostic si la nouvelle pièce jointe échoue également.

## Lire l'activité et terminer {/* #read-activity-and-completion */}

Étendre une carte d'outils pour inspecter ses arguments, son code et sa sortie. Après l'achèvement, ouvrez chaque résultat demandé. Si une étape a échoué, utilisez sa première erreur pour choisir l'action de récupération dans [Dépannage](troubleshooting.md).

**Show more** élargit une longue demande d'utilisateur. **Copy message** et code Copier les contrôles copient leur contenu respectif. **Scroll to end** revient au dernier événement; le chemin de roulement de bureau saute parmi les invites dans une longue conversation. Modifier un message utilisateur antérieur crée une révision; Utilisez [Sessions](sessions.md) pour comprendre le chemin sélectionné.

| Problème | Prochaine vérification |
| --- | --- |
| Envoyer désactivé | Texte vide, téléchargement incomplet ou état de session non disponible |
| Queue édit refusé | L'ébauche du compositeur existant doit être conservée/effacée |
| L'analyse initiale se poursuit | Confirmer la mise à jour par rapport à l'état différé |
| Tâche en attente après approbation du plan | Une autorisation d'outil séparée peut encore être en attente |
| Modèle dit Terminé mais un outil a échoué | Inspecter la première défaillance et les objets sauvés réels avant d'accepter |

## Copier, télécharger ou agrandir un tableau de réponses {/* #copy-download-or-enlarge-an-answer-table */}

Déplacez ou concentrez la table de réponse pour révéler **Copier le tableau** (Markdown, CSV ou TSV), **Télécharger le tableau** (CSV ou Markdown) et **Affichage en plein écran**. Choisissez le format requis, confirmez la destination et rouvrez le fichier pour vérifier les lignes et les en-têtes. Ces actions exportent une réponse existante; ils ne réexécutent pas un Connector ou ne créent pas une version d'artefact gérée.

![La table de métadonnées retournée dans sa vue en plein écran](/img/open-science/guides-walkthrough/60-response-table.webp)

Pour les travaux à long terme, utilisez [Tâches en arrière-plan](notebook.md#background-tasks-and-result-delivery) pour ouvrir ou annuler la course spécifique. Un suivi en attente est une instruction en attente; un travail de base est déjà admis. La fermeture de la liste des tâches n'arrête pas l'exécution.

Sources: [contrôle de la file d'attente](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/ComposerMessageQueue.tsx), [contrôleur de livraison](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/workspace-message-queue-controller.ts).

## Déposez les fichiers dans une conversation {/* #conversation-drop */}

Déposez des fichiers dans la conversation pour les joindre sans envoyer le message. Pour [importer un paquet](research-packages.md#import-and-inspect-a-package), déposez ou collez un seul fichier `.science`, sans autres pièces jointes.

Après le chargement, vérifiez l’ordre des fichiers. Le modèle reçoit des références ordonnées aux versions jointes. Si vous modifiez l’original, joignez la nouvelle version et précisez laquelle utiliser. Les images compatibles vont directement au modèle de vision. Si un avis signale une image illisible, les autres fichiers restent utilisables. Remplacez l’image avant de la faire analyser.

## Mentionnez un fichier en le faisant glisser {/* #drag-file-mention */}

Faites glisser une carte de fichier de **Files**, ou l'en-tête de fichier de l'artefact ouvert, dans le Compositeur. Confirmez que l'ébauche contient une mention pour le fichier prévu, ajoutez votre question, puis envoyez. La chute insère le contexte dans le projet; il ne commence pas une demande. Dans une nouvelle conversation, le panneau Fichiers peut également fournir une mention. Vérifiez le projet et le fichier sélectionnés avant d'envoyer.

## Répondre à une question de clarification {/* #clarification-questions */}

Lisez l'étiquette sur chaque question : **Single select** permet une option; **Multi select** permet plusieurs. Sélectionnez les choix qui répondent à cette question. Les listes d'options plus longues défilent à l'intérieur de la carte. Après la soumission, élargir une réponse antérieure pour inspecter la liste complète des questions, des réponses et des options.

Utilisez **Tapez votre propre réponse** pour une réponse différente, **Laissez l'agent décider** pour déléguer ce choix, ou **Skip** pour le laisser sans réponse. Une réponse dactylographiée remplace la sélection de l'option. Utilisez **Suivant** et **Back** pour examiner un ensemble de questions, puis **Finish** pour le soumettre. En sélectionnant simplement une option, vous enregistrez un brouillon; il ne termine pas la réponse. Attendez que la carte soit résolue et que la tâche se poursuive avant d'envoyer la même réponse à nouveau.

Ces cartes clarifient la demande de recherche. Ils n'accordent pas de permis d'utilisation d'outils ni n'approuvent un plan distinct.

## Préserver un projet tout en résolvant un bloc {/* #draft-recovery */}

Si un message en file d'attente signale une erreur, lisez-le et utilisez l'action d'annulation proposée avant d'éditer ou de renvoyer. Un avertissement d'abandon/rechargement peut signifier qu'il reste un avant-projet non envoyé; retourner à l'avant-projet ou le rejeter délibérément. Déposer un dossier vous demande maintenant de sélectionner les fichiers à l'intérieur : ouvrez le dossier, sélectionnez les fichiers prévus et attendez leurs puces de fixation.

Pour un modèle expiré ou un titre de connexion, suivez l'action de récupération indiquée pour ce service, puis retournez à la conversation originale et vérifiez son état. N'envoyez pas à nouveau la même demande alors que sa réponse antérieure pourrait encore être en cours. Artéfact `@` Les mentions sont également disponibles dans les conversations web distantes ; sélectionnez le fichier/version souhaité avant d'envoyer.

## Passer une question de clarification {/* #skip-question */}

Utilisation **Skip** pour laisser la question actuelle sans réponse, ou son menu **Skip all** pour les questions restantes. **Let the agent decide** c'est une réponse différente. Vérifiez l'historique des réponses enregistrées et si la conversation reprend avant de soumettre une autre réponse après une erreur.

## Récupérer une requête à partir de son avis d'erreur {/* #request-recovery */}

Lisez l'avis à côté du Compositeur et utilisez son action de récupération. Les défaillances du fournisseur appellent à la vérification du compte ou du modèle sélectionné; les défaillances d'environnement appellent à la vérification de l'exécution nommée; les défaillances d'entrée appellent à l'examen du projet ou de la pièce jointe. La session et les échecs internes ont leurs propres actions de récupération. Préservez l'ébauche et vérifiez le virage actuel avant de l'envoyer à nouveau.

Si une tâche de fond est encore terminée, un suivi peut rester en attente. Vérifiez son état visible plutôt que d'appuyer à plusieurs reprises sur Envoyer. Après récupération, confirmer la nouvelle demande et son résultat à la session prévue.
