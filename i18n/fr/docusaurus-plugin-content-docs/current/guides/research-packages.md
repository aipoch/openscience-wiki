---
title: "Paquets de recherche .science"
description: "Exporter une séance avec ses dossiers et ses preuves, puis importer et inspecter le dossier de recherche dans un autre projet."
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ExampleDownload from '@site/src/components/ExampleDownload';

# Paquets de recherche .science {/* #science-research-packages */}

Un paquet **.science** transmet les branches, fichiers et preuves en lecture seule. Créez une copie modifiable avec **Fork** sur ordinateur, dans le web local ou par [CLI/MCP](#cli-package-transfer).

## Choisissez ce que vous devez partager {/* #choose-what-to-share */}

| Ce dont le bénéficiaire a besoin | Exportation vers l'utilisation |
| --- | --- |
| Lire ou modifier le texte de la conversation | [Conversation PDF ou Markdown](sessions.md). |
| Utiliser les fichiers d'origine sélectionnés | [Téléchargements de fichiers ou un artefact ZIP](files.md). |
| Inspecter ensemble les branches, les dossiers et les preuves de la conversation | A `.science` le paquet de recherche. |

Un paquet peut contenir du matériel de recherche téléchargé, du texte de conversation et des résultats générés. Examinez son contenu avant de partager. C'est une copie indépendante: supprimer le travail local ne supprime pas les paquets déjà envoyés à d'autres.

Les conversations Side Chat, [lecture de signets](bookmarks.md) privé et leurs notes sont exclues du paquet. Mettre l'information dont le destinataire a besoin dans un rapport enregistré ou la conversation avant d'exporter.

## Vérifier la version du destinataire {/* #package-compatibility */}

Les paquets exportés par **v0.33.0** incluent les métadonnées **RO-Crate 1.1** dans `ro-crate-metadata.json`. Il décrit l'instantané final exporté et les fichiers immuables sélectionnés, y compris les noms de fichiers, les types de médias et leurs relations. Re-exporter reconstitue ces références pour le nouvel instantané.

Utilisez **v0.33.0 ou un lecteur compatible ultérieur** pour ouvrir ces nouvelles exportations : ils déclarent la capacité requise de `ro-crate`. Mettre à jour une ancienne application de réception avant d'importer; le renommage ou la suppression des métadonnées n'est pas une correction de compatibilité. Les anciens paquets existants restent lisibles sans migration.

Si vous joignez des fichiers, conseillez au destinataire la version v1.4.4 ou une version compatible. Le paquet de l’[exemple de liste de lecture](#package-files) nécessite `attachment` et `ro-crate`.

Pour les dossiers de ressources, utilisez v1.4.4 des deux côtés. Le lecteur doit prendre en charge `attachment-resources-v1`. **Files** accepte 1 000 fichiers ordinaires au maximum. Les limites de taille et de ressources restent en vigueur.

Ces métadonnées se déplacent à l'intérieur du paquet `.science`. Il ne redirige pas les calculs, n'accorde pas d'accréditation ou ne remplace pas le [contrôle de reproductibilité sur une version d'artefact](reproducibility.md).

## Exportation d'un dossier de recherche {/* #export-the-session */}

Avant d’exporter une session ou de publier un cas Team, vérifiez les fichiers et les recherches web. Les requêtes, liens, extraits des fournisseurs et textes des pages consultées peuvent accompagner la session. Suspendez le partage si ces données sont confidentielles.

1. Terminer ou arrêter le travail pendant la session. Ouvrez son menu et choisissez **Export → Export Session package**.
2. Examiner la portée de l'exportation et les limites de contenu ou de taille omises.
3. Confirmez l'exportation et enregistrez le fichier `.science` dans le dossier prévu.
4. Suivez les progrès jusqu'à ce qu'ils soient terminés, puis utilisez **Show in folder** pour localiser le fichier.

| Option d'exportation | Comment choisir |
| --- | --- |
| Export essentiel | conserver les métadonnées essentielles en matière d'enregistrement et de documentation; omettre la documentation facultative PDF. |
| Export complet | Inclure la documentation disponible PDF et le contenu supplémentaire affiché dans l'aperçu. |
| Personnaliser le contenu | Choisir des documents individuels PDF, des fichiers optionnels et des versions; les éléments de preuve nécessaires demeurent inclus. |

Les métadonnées bibliographiques sont toujours incluses. Si une documentation PDF est nécessaire, **Essential export** n'est pas disponible; utiliser **Full export** ou **Customize contents** et conserver le fichier requis. L'exportateur ne récupère pas les textes complets manquants. Vérifiez les PDF et la taille indiqués avant de confirmer; **Full export** ne supprime pas chaque taille ou limite de contenu.

<p className="example-label"><strong>Exemple pratique</strong> Remise d'un échantillon de session de QC</p>

Cet exemple dans Open-Science v0.31.1 exporte une session qui résume le [Tableau QC de l'échantillon GSE60450](../reference/example-data.md), l'importe dans un autre projet sur le même Mac, et continue à partir d'une Fork utilisant **Codex subscription**. Commencez par la session complète contenant `gse60450-qc-summary.csv`; le tableau d’entrée seul ne constitue pas le paquet de recherche.

Choisissez **Essential export**, vérifiez le contenu et la taille estimée, puis **Export**. L'aperçu de cette session a estimé **805.6 KiB**. Attendez **Package operation completed** avant d'importer le fichier sauvegardé; La taille de votre session sera différente.

![Options d'exportation réelles de la session du CQ et taille estimée](/img/open-science/v0311/package-export.webp)

### Ajouter des fichiers complémentaires {/* #package-files */}

1. Dans la fenêtre d’export, ouvrez **Attachments → Files**. Choisissez **Upload files** ou **Upload folder** dans le menu. Séparez les entrées des résultats avec **New category** et **Move to category**. Vérifiez les fichiers ignorés.
2. Dans **introduction.md**, précisez l’ordre de lecture en Markdown. Tapez **@** pour lier un fichier et vérifiez avec **Preview**. Attendez l’enregistrement des pièces jointes avant de choisir la destination.
3. Après l’import, filtrez les fichiers du projet par **Science package attachments**. Consultez un fichier en lecture seule ou copiez-le dans une conversation. Les fichiers suivent aussi les forks et les nouveaux exports.

<p className="example-label"><strong>Exemple pratique</strong> Transmettre l’ordre de lecture PRISMA</p>

Pour les [deux articles PubMed](library.md#pubmed-search), placez **reading-order.md** dans **Reading notes**. Avec **introduction.md**, le paquet affiche deux fichiers.

<Screenshot src="/img/open-science/v143/package.webp" alt="Présentation et fichier de la catégorie Reading notes avant export" width={1440} height={1000} windowBounds={[220, 100, 1000, 295]} href="/docs/img/open-science/v143/package.webp" linkLabel="Présentation et fichier de la catégorie Reading notes avant export" />

<Screenshot src="/img/open-science/v143/readonly.webp" alt="Pièces jointes importées et aperçu de introduction.md" width={1440} height={1000} windowBounds={[267, 49, 1168, 295]} href="/docs/img/open-science/v143/readonly.webp" linkLabel="Pièces jointes importées et aperçu de introduction.md" />

### Ajouter une introduction HTML {/* #html-introduction */}

Pour le HTML, utilisez v1.4.5 ou une version compatible. Vous pouvez charger un fichier HTML local et insérer des liens ou images des pièces jointes avec **@**.

<p className="example-label"><strong>Exemple pratique</strong> Guider la lecture de la liste PRISMA</p>

1. Téléchargez <ExampleDownload path="/examples/prisma/core-reading-list.md">core-reading-list.md</ExampleDownload>. Lancez l’export du paquet d’une session terminée et ajoutez le fichier via **Attachments → Files → Upload files**.
2. Choisissez **html** à côté du nom de la présentation. Collez ce code, tapez **@** sur une nouvelle ligne et sélectionnez **core-reading-list.md**.

   ```html
   <h1>PRISMA handoff</h1>
   <p>Read the 2020 statement first. Compare its checklist with the 2009 version.</p>
   ```

   <Screenshot src="/img/open-science/v145/menu.webp" alt="Insérer un lien avec @ en HTML" width={1440} height={1000} windowBounds={[221, 100, 998, 338]} href="/docs/img/open-science/v145/menu.webp" linkLabel="Insérer un lien avec @ en HTML" />

3. Vérifiez le lien dans **Preview**. Après l’enregistrement, cliquez sur **Choose save location…**. Seul le format choisi est exporté. Le HTML (UTF-8, 8 Mio maximum) s’ouvre dans un bac à sable. Mettez à jour les versions incompatibles.
4. Dans la session importée, suivez le lien de la présentation. La liste s’ouvre au centre et **Session package guide** la surligne à droite. Un fichier déjà ouvert est activé sur place. Vérifiez l’état des ressources avant installation.

   <Screenshot src="/img/open-science/v145/guide.webp" alt="Présentation importée et guide du paquet" width={1440} height={1000} windowBounds={[245, 8, 1189, 309]} href="/docs/img/open-science/v145/guide.webp" linkLabel="Présentation importée et guide du paquet" />

   <Screenshot src="/img/open-science/v145/reading.webp" alt="Liste PRISMA ouverte au centre" width={1440} height={1000} windowBounds={[245, 8, 1189, 458]} href="/docs/img/open-science/v145/reading.webp" linkLabel="Liste PRISMA ouverte au centre" />

Glissez les catégories pour les réordonner ou créer jusqu’à quatre niveaux. **Flatten all files** aplatit la liste. Revérifiez les liens après déplacement. Le texte dans **?** contient les chemins des pièces jointes. Relisez-le avant envoi.

**Fork** conserve les recherches web, sources, extraits et textes récupérés. L’agent reçoit les noms des pièces jointes à chaque tour.

### Partager un dossier de compétence, de connecteur ou de spécialiste {/* #resource-folders */}

<p className="example-label"><strong>Exemple pratique</strong> Partager une grille de lecture avec sa compétence</p>

Décompressez <ExampleDownload path="/examples/research-workflows/reading-check.zip">reading-check.zip</ExampleDownload> dans un dossier **reading-check** en conservant le sous-dossier **templates**.

1. Dans la fenêtre d’export, ouvrez **Attachments → Skills**. Dans la flèche près de **Upload local file**, choisissez **Upload folder**. Pour un spécialiste, utilisez **Specialists**.

   <Screenshot src="/img/open-science/v144/folder.webp" alt="Upload folder dans Skills" width={1440} height={1000} windowBounds={[795, 210, 380, 155]} href="/docs/img/open-science/v144/folder.webp" linkLabel="Upload folder dans Skills" />

2. Sélectionnez le dossier **reading-check** contenant **SKILL.md** et **templates/checklist.md**. Attendez **Folder packaged as reading-check.zip.** et terminez l’export en gardant la case cochée.

   <Screenshot src="/img/open-science/v144/attached.webp" alt="Dossier sélectionné enregistré sous reading-check.zip" width={1440} height={1000} windowBounds={[795, 210, 380, 211]} href="/docs/img/open-science/v144/attached.webp" linkLabel="Dossier sélectionné enregistré sous reading-check.zip" />

3. Après [l’import de la conversation](#import-and-inspect-a-package), ouvrez **Session package guide → Skills → reading-check**. Dépliez **templates** et comparez la grille à **SKILL.md**. Ouvrir le ZIP affiche seulement son contenu.

   <Screenshot src="/img/open-science/v144/archive.webp" alt="SKILL.md et grille dans templates après import" width={1440} height={1000} windowBounds={[258, 44, 1177, 252]} href="/docs/img/open-science/v144/archive.webp" linkLabel="SKILL.md et grille dans templates après import" />

Dans l’aperçu de bureau, comparez le contenu via **Import details**. Pour **Not imported**, vérifiez la source avant **Import**. Pour **Different version installed**, vérifiez vos modifications locales. **This Skill has been imported** indique que la compétence est déjà présente.

Dans **Connectors**, choisissez un dossier contenant un seul modèle JSON à la racine. Vérifiez la définition du serveur avant son installation par **Trust and import**. L’export masque les identifiants par des valeurs de substitution. Ressaisissez-les après import.

## Importation dans un projet {/* #import-and-inspect-a-package */}

Dans **New conversation**, choisissez **Import previous research** ou déposez ou collez un seul fichier `.science`. Si la destination est libre, choisissez un projet existant ou **New project** dans **Destination project**. Vérifiez le résumé et confirmez avec **Import**. Vous pouvez fermer le panneau de progression puis le rouvrir sans interrompre l’import.

![Importer des recherches antérieures sur la page de conversation vide](/img/open-science/v0341/package-entry.webp)

1. Ouvrez le menu de destination Projet et choisissez **Import Session package…**, ou déposez un fichier `.science` dans ce projet. Ouverture d'un fichier associé vous demande directement de choisir le projet de destination.
2. Consultez l'aperçu du colis, la destination et le contenu inclus ou omis, puis confirmez l'importation.
3. Attendez l'achèvement et choisissez **Open imported Session**.
4. Inspectez les branches de conversation et ouvrez les fichiers nécessaires au transfert. Vérifiez que vous pouvez trouver les entrées et les résultats pertinents à votre prochaine tâche.

Pour cet exemple, sélectionnez le projet de destination **Public Genomics Examples**. L'aperçu d'importation liste **Branche 1, messages 3 et fichiers 13**. Il indique également que les titres de compte, les autorisations et les identités de continuation des fournisseurs sont exclus. Vérifiez ces détails avant de sélectionner **Import**.

![Aperçu du paquet QC avant importation dans le projet de destination](/img/open-science/v0311/package-import-preview.webp)

Ouvrez la session importée et son résumé CSV. L'avis **Imported research history** confirme que cette copie est en lecture seule et ne peut pas exécuter de code ou poursuivre une conversation directement.

![Importé QC record avec son résumé hérité et Fork pour continuer bouton](/img/open-science/v0311/package-import-readonly.webp)

## Discutez d'une étape importée sans changer le dossier {/* #linked-discussions */}

Utilisation **Ask about this research** ou d'un replay **Ask about this step** commencer une discussion liée au parent importé. Inspectez la preuve ci-jointe et envoyez votre question avec un modèle disponible. La discussion sur l'enfant conserve l'identité du parent pendant que le dossier importé reste en lecture seule.

Les places latérales importées sessions sous **Imported research** et montre leurs discussions connexes. L'archivage du parent conserve la relation. Supprimer le parent laisse ses discussions d'enfants comme des conversations ordinaires; ne comptez pas sur eux comme un remplacement d'un paquet source complet conservé.

Pour une nouvelle analyse, choisissez le **Fork to continue** d'action. **View replay**, **Ask about this research** et **Affichage des fichiers** demeure disponible pour l'inspection du dossier reçu. Une discussion liée n'est pas une Fourche et ne réexécute pas son Carnet.

## Utiliser le dossier de recherche reçu {/* #use-the-received-research-record */}

1. Sélectionnez **Fork to continue** dans la session importée, ou **Fork** dans son menu de session. Attendez **Fork completed** et ouvrez la nouvelle session. Le code ne s'exécute pas automatiquement.
2. Inspectez le résumé hérité, choisissez un modèle disponible et confirmez que l'exécution Python est prête. Cet exemple a utilisé **Codex subscription / gpt-5.6-sol**. Les lettres de créances et les permissions importées ne donnent pas d'autorisation sur l'installation qui les reçoit.
3. Envoyez l'invite suivante. Si une approbation Python apparaît, inspecter le calcul demandé et l'approuver pour continuer.

```text
Use Python in Session Notebook with the standard library only.
Read the inherited gse60450-qc-summary.csv. Do not modify inherited files.
Compute total_raw_counts_sum divided by sample_count using decimal.Decimal
with precision 28. Save research-package-continuation.csv with metric,value
rows in this order: sample_count, total_raw_counts_sum,
mean_raw_counts_per_sample. Save research-package-continuation.md with the
input filename, calculation and result. Do not use the network or delegate.
Keep everything in English and return links to both new files.
```

4. Ouvrez les deux nouveaux fichiers. Cette opération a retourné des échantillons de **12**, un nombre brut total de **269027617** et une moyenne de **22418968.08333333333333333333**. La moyenne récapitule le tableau de Qc fourni; il n'est pas une expression normalisée ou un résultat d'expression différentielle.

![Fork complété et les nouveaux fichiers de calcul créés en utilisant Codex](/img/open-science/v0311/package-continued.webp)

<ExampleDownload path="/examples/v0311/gse60450-qc-summary.csv">Résumé hérité</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.csv">Nouveau calcul</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.md">Notes de calcul</ExampleDownload>

Les deux nouveaux fichiers sont enregistrés dans le Fork ; les fichiers récapitulatifs de la session source et de la session importée restent inchangés. Voir [Créer un Fork d’une session existante](sessions.md#fork-session). L’utilisation importée est exclue des totaux d’activité locaux.

Un dossier de vérification reçu décrit les vérifications fournies par l'expéditeur. Cela ne signifie pas que cet ordinateur a réexécuté les vérifications. Lire la version du fichier, les critères de comparaison et le résultat; voir [Reproductibilité](reproducibility.md) pour savoir comment ces contrôles fonctionnent.

## Régler la vitesse de transfert et suivre les progrès de fond {/* #transfer-settings */}

Avant d'exporter, choisissez **Customize contents → Transfer settings**. Au cours d'une exportation ou d'une importation, étendez **Détails du transfert**. Définissez **Limite d’activité du disque** à **Auto** pour un réglage automatique ou choisissez une limite fixe. Des limites plus basses réduisent l'activité du disque et prennent plus de temps. Lis et écrit partagent cette limite; ce n'est pas une vitesse de téléchargement sur Internet.

Choisissez **Run in background** pour continuer l'opération avec la boîte de dialogue cachée. Rouvrir les détails de l'entrée de l'arrière-plan de progression dans la fenêtre pour inspecter le fichier actuel, l'avancement et l'activité disque. Attendez l'achèvement avant de vérifier le fichier exporté ou d'ouvrir la session importée.

![Limite d'activité des disques dans les paramètres de transfert de paquets de recherche](/img/open-science/v0333/package-transfer.webp)

## Lorsque le contenu sensible des drapeaux d'exportation {/* #sensitive-export */}

Si l'exportation s'arrête à la vérification du contenu sensible, étendez **Preuve de contenu sensible** et inspectez les fichiers marqués. Enlevez les identifiants ou les documents privés de la source, puis commencez une nouvelle exportation quand ils ne devraient pas être partagés.

Si le matériel signalétique fait intentionnellement partie d'un transfert autorisé, l'exportation ratée offre **Je comprends le risque et souhaite exporter quand même**, suivie de **Exporter quand même**. Cela inclut le contenu marqué **sans reformulation**; Ce n'est pas un filtre de confidentialité. La reconnaissance appartient à cette tentative d'exportation et doit être sélectionnée à nouveau après un échec. Examiner le paquet résultant avant de le partager. Pour le dépannage des preuves, utilisez [Exporter les diagnostics](troubleshooting.md#session-diagnostics).

## Annuler ou réessayer un transfert {/* #cancel-or-retry-a-transfer */}

**Run in background** cache la fenêtre de progression pendant que le transfert se poursuit. Utiliser **Cancel** pour arrêter; cacher la fenêtre n'annule pas l'opération.

Si le nettoyage est incomplet, utilisez **Retry cleanup** avant d'essayer à nouveau. Après un échec, **Try again** récupère le même fichier et la même destination. Choisissez un autre paquet séparément si c'est votre intention. Vérifiez l'opération existante avant de commencer une deuxième importation, puis inspectez la session importée et les fichiers quand elle se termine.

## Rejouer un dossier de recherche reçu {/* #replay-import */}

Une fois l'importation terminée, choisissez **View replay** pour inspecter les étapes enregistrées ou **Discuss** pour demander à leur sujet dans une conversation en écriture. La source importée reste en lecture seule. Une référence de discussion ne recrée pas son temps d'exécution original; Utilisez **Fork to continue** pour une copie de travail. Voir [Rejouer la session](session-replay.md).

## Importer dans un nouveau projet {/* #new-project-import-recovery */}

Si une version ancienne échoue en adoptant un paquet dans le catalogue d'un nouveau projet, mettez à jour v0.37.0 ou plus tard, vérifiez si la destination existe déjà, et utilisez l'action de récupération de la boîte de dialogue d'importation avant de commencer une autre importation. Vérifiez la session et les fichiers résultants. La correction ne rend pas les sessions importées enregistrables : utilisez **Fork** pour poursuivre l'analyse.

## Importer un paquet depuis un site Web {/* #browser-import */}

Utilisez une application de bureau installée sur le **même ordinateur** comme le navigateur. Le site Web doit offrir le transfert de paquets Open-Science; un lien de téléchargement ordinaire à lui seul ne le fournit pas.

1. Sur une page de paquet de confiance, sélectionnez son importation/action ouverte Open-Science. Permettre au navigateur d'ouvrir l'application de bureau. Si vous demandez un accès au réseau local, n'accordez-le qu'au site que vous comptez utiliser.
2. Gardez la page ouverte pendant que l'application affiche **Receiving package…** et **Validating package…**. Un message de réception du site Web ne confirme que la livraison à l'application.
3. Dans l'application, examinez le paquet, sélectionnez le projet de destination et confirmez l'importation. Attendez l'achèvement, puis ouvrez la session importée.
4. Inspectez ses dossiers et ses preuves. Le dossier de recherche reste en lecture seule; utilisation **Fork to continue** pour de nouvelles recherches. Modifier son titre ne rend pas la recherche importée inscriptible.

Si le retrait n'est pas disponible ou bloqué, téléchargez le `.science` fichier et utiliser le contrôle d'importation existant. Vous pouvez également la déposer sur la maison du projet. Une goutte de dossier normale dans le Compositeur n'importe pas un paquet. Si une importation signale une défaillance partielle, vérifiez la destination d'une session existante avant de réessayer; ne créez pas un autre projet simplement pour répéter le même transfert.

Pour les auteurs du site, [navigateur-importation SDK guide](https://github.com/aipoch/open-science/blob/v1.0.2/packages/open-science/BROWSER_IMPORT.md) nécessite HTTPS (ou une source de développement loopback), un handoff de bureau de même ordinateur et un paquet non vide pas plus de 2 GiB. Le reçu local ne remplace jamais la confirmation d'importation finale de l'utilisateur.

## Utiliser les paquets de l'application Web CLI ou locale {/* #local-package-transfer */}

De v1.0.5, l'authentifié **local Web** utilise les commandes du navigateur pour envoyer et télécharger les `.science` les colis. Les sessions Web distantes ne gagnent pas cette capacité. Les [mise à disposition du site Web vers le bureau](#browser-import) reste un flux séparé.

### Importer, télécharger et créer une copie sur le web local {/* #web-package-transfer */}

1. Ouvrez l’espace de travail local prévu et attendez que la session source soit inactive. Dans son menu, choisissez **Export → Export Session package**, sélectionnez le contenu, puis **Choose save location…** pour préparer le paquet.
2. Attendez que le paquet finisse sa préparation. Sélectionner **Download** à côté du nom du paquet rempli, puis enregistrez-le dans le navigateur. Un paquet de backend préparé n'est pas encore un téléchargement de navigateur enregistré; vérifiez le téléchargement `.science` fichier avant de le partager.
3. Dans une nouvelle conversation, choisissez **Import previous research** et le fichier `.science`. Vérifiez la destination et les éventuelles demandes. Après **Session imported**, contrôlez le nom du projet et cliquez sur **Open imported Session**.
4. Dans le web local, vérifiez l’historique et choisissez **Fork to continue**. Après **Fork completed**, vérifiez le nouveau numéro de session et le modèle avant de continuer. Le propriétaire reste le même et la source reste en lecture seule. La [CLI](#cli-package-transfer) locale est aussi disponible.

![Paquet préparé et bouton Download du navigateur](/img/open-science/v105/package-download.webp)

Si le envoi, le téléchargement ou l'importation échoue, inspecter le résultat affiché et la destination avant de réessayer. Ne traitez pas un fichier reçu ou un téléchargement réussi comme une importation terminée.

<p className="example-label"><strong>Exemple pratique</strong> Vérifier les valeurs dans la copie</p>

Dans l’[exemple de correction](composer.md#send-now), la demande initiale finit par 12 et la réponse utilise 30. Dans la copie, comparez dans un tableau les séries 2, 4, 6, 8, 12 et 2, 4, 6, 8, 30 pour retrouver la moyenne de 10.

<Screenshot src="/img/open-science/v142/imported.webp" alt="Fork to continue sous la session importée" width={1440} height={1000} windowBounds={[270, 876, 579, 114]} href="/docs/img/open-science/v142/imported.webp" linkLabel="Fork to continue sous la session importée" />

<Screenshot src="/img/open-science/v142/fork-checked.webp" alt="Comparaison des moyennes 6,4 et 10 dans la copie" width={1440} height={1000} windowBounds={[406, 131, 862, 291]} href="/docs/img/open-science/v142/fork-checked.webp" linkLabel="Comparaison des moyennes 6,4 et 10 dans la copie" />

### Utiliser le CLI {/* #cli-package-transfer */}

Démarrez le profil local voulu. Les appels d’outils utilisent un chemin source absolu ; le navigateur distant ne reçoit aucun accès d’importation au système de fichiers.

1. Appelez **check_session_import** avec `sourcePath` et, au besoin, `expectedProfile`. Vérifiez `automaticImportReady` et le profil retourné. Ce contrôle vérifie les capacités, le service et l’accès au fichier, **pas le contenu de l’archive**.
2. Après autorisation de l’importation et de sa destination, utilisez **import_session** ou la commande ci-dessous. L’importation automatique exige `automatic.profile` correspondant au contrôle. Conservez les identifiants retournés.
3. Inspectez l’historique importé **en lecture seule** avec **get_session**, **list_artifacts** ou l’application. Vérifiez les fichiers et les omissions.
4. Après accord pour continuer, créez un Fork. Utilisez les nouveaux identifiants dans `session` ; les identifiants source et `forkOrigin` peuvent désigner l’historique initial.

```bash
open-science session import /absolute/path/received.science --new-project "Restored session" --non-interactive --json
open-science session fork IMPORTED_SESSION_ID --project PROJECT_ID --json
```

Après un délai dépassé, consultez **get_package_operation** avec l’`operationId` ou les informations de corrélation d’origine, puis inspectez la destination avant de recommencer. Une réponse perdue n’exclut pas un enregistrement réussi.

Le paquet n’autorise ni installation, connexion, exécution de code, Fork, exportation ni téléversement. Aucun fournisseur, modèle, clé API ou compte OAuth n’est transféré. Configurez votre propre connexion pour continuer.

Pour exporter une session inactive, indiquez un fichier `.science` :

```bash
open-science session export SESSION_ID --project PROJECT_ID --output ./session.science --json
```

Le délai par défaut est d’une heure ; **--timeout-ms** permet de l’allonger. Vérifiez le chemin et le fichier produits.

Consultez le [contrat CLI v1.4.5](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md) pour les paramètres des outils.

## Trouver un cas de recherche dans Partage du marché {/* #use-case-gallery */}

1. Ouvrir **Centre de ressources** de la maison ou de l'espace de travail de conversation, puis ouvrir sa bibliothèque de recherche-case. Home fournit également **Use Case Gallery → Browse all examples**. Anciennes versions appelées navigateur de cas **Partage du marché**.
2. Choisissez une catégorie et entrez un mot-clé dans le champ de recherche. Effacer le mot-clé ou revenir à toutes les catégories lorsque la liste des résultats est trop étroite.
3. Ouvrir un cas pour lire sa description et inspecter l'action du paquet disponible. Examiner le sujet, les intrants et les extrants prévus avant de le télécharger ou de l'importer.
4. Utilisez l'action de paquet proposée dans les détails du cas. Suivre les progrès de la préparation, du téléchargement et de la vérification; utiliser **Cancel** pour arrêter un transfert indésirable. Les octets téléchargés ne sont pas encore un projet importé.
5. Examiner la destination d'importation et confirmer. Ouvrir le dossier de recherche résultant, inspecter ses fichiers et utiliser **Fork to continue** dans l'application de bureau quand vous voulez exécuter votre propre analyse.

![Keyword search and category filters in the research-case marketplace](/img/open-science/v107/marketplace-search.webp)

**Back to Project** ou **Back to Home** Retourne dans ton espace de travail. Le retour sur le marché conserve son état de navigation, y compris les filtres et la position de défilement. Les cas de recherche sont différents de [Marché des compétences](../skills/marketplace.md): a `.science` un programme comporte une session de recherche enregistrée; une compétence fournit des instructions réutilisables.

Si un colis attend une destination, **Continue** rouvre la boîte de dialogue d'importation. Vérifiez tout transfert existant avant de commencer un autre. Télécharger vérification vérifie le transfert, pas les conclusions scientifiques du cas, et ne fournit pas ses modèles d'identification.

## Exporter une longue histoire avec des calculs répétés {/* #compact-evidence */}

Notebook and Compute réutilise le même contenu de preuves dans le dossier de recherche tout en conservant des digests vérifiés et des références. Cela réduit les octets répétés lorsqu'une longue session utilise les mêmes fichiers plusieurs fois; la première exportation peut également préparer des preuves à partir de documents plus anciens.

Exporter dans le flux normal du paquet Session et attendre l'achèvement. Importer le résultat dans un projet séparé et inspecter les pistes et les fichiers conservés. Une archive plus petite ne prouve pas que chaque fichier requis est présent, et l'importation réussie n'est pas un rediffusion de calcul. Utilisation [contrôle de reproductibilité](reproducibility.md) quand vous devez tester l'exécution à nouveau.


## Vérifier une importation interrompue {/* #import-recovery */}

Si une importation est annulée, ne la traitez pas comme terminée. Si un timeout laisse le résultat non confirmé, recherchez le projet de destination et la session importée avant de commencer une autre importation. Ouvrez toute session résultante et inspectez ses fichiers. Pour un paquet manquant ou invalide, sélectionnez le fichier `.science` intact et conservez l'identificateur d'erreur ou de corrélation affiché lors de la demande d'aide. Ne pas importer le même paquet à plusieurs reprises sans vérifier si une tentative précédente a déjà créé la session.

## Partager et importer des cas Team {/* #organization-cases */}

[Connectez-vous à Team](providers.md#lab-account). Vérifiez votre organisation. Dans le **Cas d’utilisation** de la page d'accueil, choisissez **Team**. Recherche par nom de cas ou son code de partage de huit caractères. Ouvrez le dossier, inspectez son auteur, le résumé du paquet, les fichiers inclus et les omissions, puis choisissez **Importer** et examinez le projet de destination. Attendez que l'importation se termine avant d'ouvrir le dossier reçu; utilisez **Fork to continue** pour une nouvelle analyse.

Pour partager votre propre session, ouvrez sa boîte de dialogue d'exportation recherche-paquet et examinez le contenu sélectionné. Choisissez **Export and upload**, entrez **Case name** et **Description**, puis **Confirm and upload**. Cela envoie le paquet sélectionné directement au serveur Team configuré pour votre organisation. Attendez **Session package uploaded** avant de copier son **Share code**. Vérifiez le paquet pour le matériel que vous ne devriez pas partager avant de confirmer; se connecter seul ne télécharge pas une session.

## Récupérer un téléchargement de cas de page d'accueil {/* #case-download-recovery */}

Lire l'échec spécifique avant de réessayer **Use Cases → Import**. Un manifeste manquant ou un paquet non disponible nécessite un paquet source valide; téléchargements répétés ne créent pas un. Pour une erreur de timeout, de réseau ou de serveur, vérifiez la connexion et réessayez plus tard. Une défaillance de vérification nécessite un nouveau colis officiel. Pour les erreurs de stockage ou de stockage, vérifiez l'espace libre et l'accès à la destination affichée.

Après une importation interrompue, consultez la liste des projets avant d'importer à nouveau. Ouvrez la session reçue et ses fichiers après l'achèvement. Pour un échec d'exportation, attendez que Notebook lit ou autre travail nommé pour régler, puis réessayer l'exportation; un dossier partiel n'est pas un dossier de recherche complet.

Depuis v1.3.5, les fichiers de travail temporaires des paquets se trouvent sous la racine de données configurée. Vérifiez l’espace libre sur ce volume et sur la destination avant un transfert volumineux ; l’espace du disque système seul peut ne pas suffire.

 Alors qu'un autre cas est importé, le bouton lit **Importing another case** et l'importation originale conserve son indicateur de progression. Retournez à cette importation et inspecter son résultat avant de commencer un autre.
