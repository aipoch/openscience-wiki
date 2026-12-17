---
title: "Bibliothèque de littérature et citations"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';
import ExampleDownload from '@site/src/components/ExampleDownload';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# Bibliothèque de littérature et citations {/* #literature-library-and-citations */}

Pour chercher vous-même, ouvrez **Add → Search databases and import** dans la bibliothèque complète et suivez l’[exemple PubMed](#pubmed-search). Pour demander une sélection à l’Agent, décrivez le sujet et les critères dans une conversation et consultez **Library → Inbox**, comme dans l’[atelier de lecture](../workflows/journal-club.md). **Search references** filtre les notices existantes.

La Bibliothèque est une bibliographie locale commune. Les projets et les collections sont reliés à ses documents; l'ajout du même papier à une autre collection ne nécessite pas d'autre copie. Ce guide utilise les trois vrais papiers PRISMA du [flux de travail de lecture de base](../workflows/core-reading-list.md). Ce flux de travail possède l'objectif de recherche et la liste de contrôle d'acceptation; cette page explique les contrôles et le cycle de vie des archives de la Bibliothèque.

Pour réutiliser une figure ou une table à partir d'un PDF joint, suivez [Extraction de PDF](previews.md#pdf-extraction). L'importation de métadonnées et l'extraction automatique de texte intégral n'extraient pas eux-mêmes des figures ou des tableaux.

## Choisissez la vue correcte {/* #choose-the-correct-view */}

Ouverture de **Library** à partir de Home entre dans la bibliographie complète. Dans un espace de travail projet, le **Library** de la barre latérale ouvre un aperçu compact sur la droite.

1. Choisissez **Boîte de réception**, **Projet actuel**, **All references**, ou un **Collection** ouvert, puis utilisez **Search references** pour trouver les enregistrements existants.
2. Sélectionnez **Résumé** pour lire un résumé et **Show more** pour l'agrandir. **Pas de PDF attaché** signifie que l'enregistrement n'a pas de PDF; un résumé n'est pas un texte complet.
3. Pour les collections intelligentes, les importations et la gestion des enregistrements, choisissez **Ouvrir dans Littérature** ou **Afficher dans Littérature** sur un enregistrement.

![Lire un résumé de projet actuel à côté de la conversation littérature-recherche](/img/open-science/v0333/library-preview.webp)

Dans la bibliothèque complète, **Retour au projet / Retour à la maison** retourne dans le contexte précédent. Son **Settings** ouvre des styles de citation.

| Voir | Contenu | Utilisez-le pour |
| --- | --- | --- |
| Boîte de réception | Candidats découverts par l'agent en attente de votre examen | Vérifier l'identité et les sources avant l'acceptation |
| Toutes les références | Enregistrements actifs acceptés | Rechercher, modifier et organiser votre bibliographie |
| Doublons | Groupes suspects d'identificateur/de métadonnées | Comparer avant fusion |
| Corbeille | Supprimé les enregistrements de référence | Restaurer ou supprimer délibérément définitivement |
| Projet | Références liées à ce projet | Garder la bibliographie pertinente à une question de recherche |
| Collection | Un groupe thématique, comprenant des collections imbriquées | Réutiliser un ensemble de lectures à travers les projets |

![Trois papiers acceptés dans la vraie collection PRISMA](/img/open-science/guides-walkthrough/51-library-collection.webp)

### Ajouter une référence à un projet de conversation {/* #add-reference-to-chat */}

Dans l'aperçu **Library** de l'espace de travail, sélectionnez **Add to chat** d'un enregistrement pour mettre sa référence dans le Compositeur actuel. Utilisez **Choisissez une autre conversation** à côté pour rechercher d'autres conversations par titre ou par numéro, ou commencer une nouvelle conversation. Vérifiez le projet de destination et la conversation, ajoutez votre question, puis envoyez-le vous-même. **Ajouter au chat n'envoie pas de message automatiquement.**

Pour plusieurs papiers, activez d'abord **Batch actions**, sélectionnez les enregistrements, vérifiez le nombre sélectionné et utilisez l'action lot **Add to chat**. **Clear selection** efface cette sélection; **Done** sort du mode batch. Ce mode opt-in appartient à l'aperçu de l'espace de travail compact; la bibliothèque complète conserve ses propres contrôles de sélection de table.

![Une référence papier existante ajoutée au projet de conversation, prête pour une question et un manuel d'envoi](/img/open-science/v0340/library-add-to-draft.webp)

**Détails de référence** ouvre les métadonnées et les pièces jointes; **Afficher dans Littérature** ouvre l'enregistrement complet de la bibliothèque. L'ajout d'une référence ne télécharge pas son texte complet. Un enregistrement marqué **Pas de PDF attaché** n'a encore que ses métadonnées disponibles, ses résumés et autres contenus existants.

### Examiner les candidats à côté de la conversation {/* #workspace-inbox */}

1. Ouvrez l'espace de travail **Library → Inbox** ou choisissez **Ouvrir la boîte de réception** sur la carte de référence sauvegardée de l'agent. La conversation reste ouverte à côté de la file d'attente.
2. Vérifiez **All projects** et **Examen en attente** : cette file d'attente contient des candidats en attente pour tous les projets. Utilisez **Search references** pour restreindre les candidats existants et inspectez chaque titre, DOI, source et destination proposée avant de l'accepter.
3. Choisissez **Accept** pour un candidat coché, ou **Dismiss** pour le supprimer de la file d'attente. **Undo** rétablit un candidat renvoyé à l'examen en attente; il n'annule pas une acceptation.
4. Pour plusieurs candidats, activez **Batch actions**, sélectionnez explicitement des lignes sur la page actuelle, vérifiez **Sélectionné**, puis choisissez **Accept**. La sélection est limitée à la page actuelle; modifier la requête ou la page la supprime. Utilisez **Clear selection** ou **Done** avant de choisir un jeu différent.
5. Confirmer les enregistrements acceptés en **Projet actuel** ou **All references**. L'acceptation enregistre les notices bibliographiques; il ne récupère pas les PDF manquants. Si vous avez besoin de la vue de gestion complète ou des enregistrements précédemment rejetés, choisissez **Ouvrir dans Littérature**.

<p className="example-label"><strong>Exemple pratique</strong> Examiner deux candidats PRISMA</p>

La conversation ci-dessous utilise Codex pour rechercher les instructions PRISMA 2020 et 2009 et enregistrer leurs métadonnées dans la boîte de réception. Après avoir vérifié leur DOI, licencier un candidat, puis utiliser **Undo** pour le restaurer; la file d'attente va de deux candidats à un et retour à deux.

![Deux candidats en attente à côté de la conversation avec Accepter et rejeter les actions](/img/open-science/v0341/inbox-review.webp)

Activez **Batch actions**, sélectionnez les deux enregistrements, cochez **Sélectionné : 2**, puis choisissez **Accept**.

![Deux candidats explicitement sélectionnés avec Sélectionné : 2](/img/open-science/v0341/inbox-batch.webp)

La boîte de réception affiche ensuite **Inbox is clear**. Passez à **Projet actuel** pour voir **Références 2**, tous deux marqués **Pas de PDF attaché**. L'année de publication de l'état PRISMA 2020 est **2021**.

![Les deux dossiers acceptés dans le projet, sans PDFs joints](/img/open-science/v0341/inbox-accepted.webp)

### Afficher les données du journal {/* #journal-attributes */}

**Library → Journals** importe des ensembles de données de journaux avec une source et une année et affiche des attributs correspondants dans les détails de référence et les tableaux. Suivez [Ensembles de données et attributs de référence](journal-datasets.md) pour les étapes complètes, échantillon CSV et captures d'écran.

## Partager des références avec son équipe {/* #team-literature */}

1. Sur ordinateur, [connectez-vous à Team](providers.md#lab-account). Dans la bibliothèque, ouvrez **Team → All team literature** pour créer ou modifier des références et les classer dans des collections imbriquées.
2. Sélectionnez les références personnelles puis **Share to team library**. Si les identifiants correspondent, utilisez **Fill missing fields** pour compléter les champs vides ou **Keep separate** pour deux articles distincts. Vérifiez les conflits avant **Overwrite with my changes**.

Toute l’équipe peut télécharger les documents. Le serveur reçoit les métadonnées, les liens nettoyés et les PDF, suppléments et résumés IA choisis. Vérifiez les annotations intégrées aux PDF originaux. État de lecture, évaluations, notes privées et annotations Open-Science restent en local.

Choisissez **Save to personal library** ou **Link to project**. Renvoyez les champs complétés à la notice correspondante avec **Sync local bibliographic details**. Restaurez les éléments depuis **Team trash**. Une suppression définitive touche toute l’équipe.

[Jeux de données de revues et styles de citation de l’équipe](journal-datasets.md#team-styles)

## Ajouter ou importer un enregistrement {/* #add-or-import-a-record */}

Sélectionnez **Add** et choisissez la source. Sélection d'un PDF ouvre son éditeur de métadonnées; sélection de plusieurs ouvre **Import PDFs**.

| Entrée | Entrée | Vérifier avant d'enregistrer |
| --- | --- | --- |
Ajouter des champs bibliographiques ou un identificateur tel que DOI ou PMID.
| Importer un PDF | Un ou plusieurs PDF locaux | les métadonnées extraites sur chaque papier; sélection multi-fichier utilise le flux de lot ci-dessous |
| Importer les références | BibTeX, RIS ou NBIB | Entrées valides/invalides, correspondances de destination et d'identificateur |
| Import from Zotero | Bibliothèque ou collection Zotero 10+ locale | Vérifier les correspondances, les collections et les PDF locaux ; voir [Import Zotero](#zotero-import) |
| Search databases and import | Mots-clés ou requête PubMed | [Recherche PubMed](#pubmed-search) |

### Rechercher dans PubMed et importer des références {/* #pubmed-search */}

<p className="example-label"><strong>Exemple pratique</strong> Créer une liste de lecture PRISMA</p>

1. Dans **Library**, utilisez **New collection** à côté de **Collections** pour créer **PRISMA reading list**. Ouvrez **All references → Add → Search databases and import**. Quelques mots-clés suffisent, même sans fichier.

   <Screenshot src="/img/open-science/v143/menu.webp" alt="Recherche dans le menu Add" width={1440} height={1000} windowBounds={[787, 46, 312, 360]} href="/docs/img/open-science/v143/menu.webp" linkLabel="Recherche dans le menu Add" />

2. Choisissez **PubMed**, saisissez la requête ci-dessous et cliquez sur **Search**. Ouvrez **Abstract** et comparez la déclaration de [Page et al. (2021)](https://pubmed.ncbi.nlm.nih.gov/33782057/) à son extension pour les revues vivantes par [Akl et al. (2024)](https://pubmed.ncbi.nlm.nih.gov/39562017/). Les résultats évoluent, vérifiez la revue et l’année.

   `PRISMA 2020 statement[Title] AND BMJ[Journal]`

3. Cochez les deux articles. La sélection reste active entre les pages. Dans **Import to**, choisissez **PRISMA reading list** et cliquez sur **Import 2 references**. Lorsque les deux notices indiquent **Already in this collection**, fermez la fenêtre et ouvrez la collection.

<Screenshot src="/img/open-science/v143/abstract.webp" alt="Deux articles du BMJ sélectionnés pour la collection PRISMA" width={1440} height={1000} windowBounds={[350, 50, 740, 900]} href="/docs/img/open-science/v143/abstract.webp" linkLabel="Deux articles du BMJ sélectionnés pour la collection PRISMA" />

Ici, **Attachment** est vide pour les deux notices. Utilisez séparément **Find full-text PDF**. Pour un article déjà en bibliothèque, choisissez **Add to this collection** si proposé. Restaurez d’abord les notices **In Trash** et vérifiez les conflits d’identifiants avant l’import.

<Screenshot src="/img/open-science/v143/collection.webp" alt="Deux références enregistrées sans pièces jointes" width={1440} height={1000} windowBounds={[248, 18, 1183, 342]} href="/docs/img/open-science/v143/collection.webp" linkLabel="Deux références enregistrées sans pièces jointes" />

<ToolOperationGroup>
<summary>Importer les PDF sélectionnés d'un dossier</summary>

### Importer les PDF sélectionnés d'un dossier {/* #import-a-folders-selected-pdfs */}

1. Sélectionnez les PDF pour l'ensemble de lecture. Attendre l'extraction des métadonnées; un DOI détecté peut être utilisé pour compléter les champs bibliographiques. Vérifiez le résultat par rapport au papier.
2. Vérifiez la destination affichée à côté de **Import to**; il vient de la vue Bibliothèque où vous avez commencé l'importation. Sous **When identifiers match**, choisissez une politique dans le tableau ci-dessous.
3. Utilisez chaque case à cocher ou **Select all** pour choisir ce lot. **Show more** révèle d'autres fichiers listés.
4. Sélectionnez **Import selected**. Lisez l'état d'avancement global et l'état de chaque dossier; un fichier échoué n'est pas une importation complète.
5. Pour s'arrêter, sélectionnez **Stop** et attendez que **Stopping…** se règle. Il reste des références déjà engagées; une opération en vol peut se terminer.
6. Après l'arrêt, sélectionnez les fichiers restants Ready et utilisez **Import selected**. Si la boîte de dialogue offre **Retry unfinished** après un échec, utilisez-la pour la sélection inachevée. Inspecter toute référence conservée avant de commencer une nouvelle importation, en particulier si son téléchargement PDF a été interrompu.
7. Utilisez **Done** ou **Close** lorsque la boîte de dialogue l'offre, puis ouvrez la destination et vérifiez ses enregistrements et PDF. **Cancel** abandonne la préparation avant importation.

| Politique d'identification-match | Résultat |
| --- | --- |
| Réutiliser la référence existante | Réutiliser l'enregistrement correspondant au lieu de créer une autre entrée de bibliographie |
| Conserver comme référence distincte | Tenir un dossier distinct pour une comparaison ultérieure et un double examen |
| Compléter les champs vides | Remplir les champs manquants tout en conservant les valeurs existantes ou conflictuelles |

Le lot peut afficher **Pending**, **Reading…**, **Ready**, **Importing…**, **Completed**, **Failed** ou **Skipped**. La sélection, l'état de préparation des métadonnées et l'achèvement des importations sont des états distincts. Si l'application signale **PDF upload cancelled. The reference was kept.**, vérifiez que les pièces jointes de l'enregistrement ont été conservées; annuler le téléchargement n'a pas supprimé l'entrée de bibliographie.

![Deux vrais PDF PRISMA prêts à l'importation](/img/open-science/v0.27.0/02-pdf-batch-ready.webp)

Avec **Reuse existing reference**, un PDF dont le titre extrait ou DOI ne correspond pas peut encore créer un enregistrement séparé. Après l'importation, ouvrez chaque papier et confirmez son titre et DOI. Corriger les erreurs avant [fusion des duplicata](#resolve-duplicates-and-recover-references). **Completed** confirme l'importation, pas l'identification précise.

![Résultats par lot et par dossier](/img/open-science/v0.27.0/03-pdf-batch-completed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Arrêter un lot sans perdre le travail terminé</summary>

### Arrêter un lot sans perdre le travail terminé {/* #stop-a-batch-without-losing-completed-work */}

Une requête **Stop** permet à l'élément actuel de terminer. Inspecter chaque ligne : les éléments **Completed** sont conservés et ne peuvent pas être sélectionnés à nouveau ; sélectionner les lignes restantes de **Ready** et utiliser **Import selected** pour continuer. Si les défaillances exposent **Retry unfinished**, corrigez la cause signalée avant de réessayer et vérifiez que les enregistrements complétés n'ont pas été dupliqués.

![L'importation de PDF stoppé conserve sa ligne terminée](/img/open-science/local-todo-batch/09-pdf-import-stopped.webp)

**The reference was kept. Retry to finish adding its PDF.** signifie que l'entrée de la bibliographie a été sauvegardée mais que sa pièce jointe n'est pas terminée. Vérifiez que le PDF d'origine est toujours disponible à l'emplacement sélectionné et s'ouvre normalement, puis sélectionnez **Retry unfinished**. Après réessayer, retourner à la collection de destination et ouvrir le PDF pour vérifier son contenu. Si le résultat n'a pas pu être confirmé, consultez votre bibliothèque avant de commencer une autre importation.


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Apportez une bibliographie d'un autre gestionnaire de référence</summary>

### Apportez une bibliographie d'un autre gestionnaire de référence {/* #bring-a-bibliography-from-another-reference-manager */}

<p className="example-label"><strong>Exemple pratique</strong> Importer des enregistrements PRISMA avec trois politiques de correspondance</p>

Ouvrez la collection de destination d'abord, puis choisissez **Import references** et un fichier `.bib`, `.ris` ou `.nbib`. L'aperçu indique le format détecté, la destination, les nouveaux comptages/existants/décrochés et les enregistrements correspondants. Expand **View details** pour inspecter les titres et les auteurs avant d'importer. Les importations bibliographiques ne sont pas téléchargées en PDF.

| Choix | Résultat vérifié avec l'instruction PRISMA |
| --- | --- |
| Conserver comme référence distincte | BibTeX a créé un seul enregistrement; Les duplicata contenaient alors un groupe correspondant-DOI |
| Réutiliser la référence existante | RIS réutilisé un enregistrement, avec zéro créé, sauté ou échoué |
| Compléter les champs vides | Les [Dossier PubMed NBIB](https://pubmed.ncbi.nlm.nih.gov/19621072/) PMID ajouté `19621072` et PMCID `PMC2707599`; le titre existant et cinq créateurs sont restés |

Cliquez sur **Import selected**, attendez **Import complete**, inspectez Created/Reused/Skipped/Failed, puis sélectionnez **Done**. Réouvrir l'enregistrement : un compte d'importation seul n'établit pas les métadonnées correctes. Remplir des champs vides peut ajouter des identifiants et un nom abrégé de journal sans remplacer le titre complet de la revue.

![Importation de BibTeX avec une politique explicite de duplication](/img/open-science/local-todo-batch/02-bibtex-import.webp)

![L'importation NBIB remplit les champs bibliographiques manquants](/img/open-science/local-todo-batch/05-nbib-fill-fields.webp)


</ToolOperationGroup>

## Ajouter des références à partir des identifiants ou des liens {/* #doi-link-import */}

**View examples** montre les formats de lien DOI, DOI, identifiant arXiv, PMID et PMCID. Suivez chaque ligne et utilisez **Retry** pour relancer uniquement celle-ci. Filtrez les conflits et les entrées invalides avant l’import. Identifiez la source. Sans résultat Crossref, vérifiez le DOI. Après un délai dépassé ou une limitation de débit, attendez et relancez seulement cette ligne.


1. **Library → All references → Add → Add from identifiers or links**
2. Saisissez un identifiant ou un lien par ligne. Les entrées prises en charge comprennent les liens DOI, doi.org, arXiv IDs ou les liens abstraits/PDF, PMID, PMCID et les liens officiels de l'article PubMed/PMC. Utiliser des préfixes explicites comme `PMID: 19621072` pour une carte d'identité PubMed. Les URL des éditeurs ordinaires ne sont pas acceptées par cette entrée.
3. Sélectionner **Find references**. Chaque lot permet jusqu'à **100 non-empty lines**, compté avant la déduplication. Diviser une liste plus longue en petits lots. La recherche normalise les identifiants et combine des entrées équivalentes.
4. Avec plusieurs entrées, inspecter les résultats et sélectionner **Review references**. Résoudre les recherches ratées ou les laisser dehors; ils n'ont pas été sauvés. Dans **Import references**, inspecter les dossiers sélectionnés et **When identifiers match**, puis sélectionner **Import selected**.
5. Pour une seule entrée, utiliser **Review reference details**, vérifiez ou modifiez les métadonnées, choisissez la politique dupliquée et sélectionnez **Save** à la place.
6. Lire **Import complete** et ses comptes Created/Reused/Skipped/Failed, puis rouvrir les références sauvegardées. **Reuse existing reference** conserver les métadonnées existantes; utiliser une autre politique offerte seulement après avoir comparé les dossiers. Récupérer les PDF séparément avec **Find full-text PDF** ou **Ajouter des fichiers**.

<p className="example-label"><strong>Exemple travaillé</strong> Importer deux déclarations PRISMA sans duplicata</p>

Coller ces trois lignes :

```text
10.1136/bmj.n71
https://doi.org/10.1136/bmj.n71
PMID: 19621072
```

<Screenshot src="/img/open-science/v108/batch-input.webp" alt="Entrées DOI et PubMed mélangées dans la boîte de dialogue d'importation par lots" width={1280} height={720} windowBounds={[320, 206, 640, 310]} href="/docs/img/open-science/v108/batch-input.webp" linkLabel="Entrées DOI et PubMed mélangées dans la boîte de dialogue d'importation par lots" />

Le lien DOI et DOI identifient le même document, de sorte que la recherche renvoie deux références : la déclaration PRISMA 2020 dans BMJ et la déclaration PRISMA 2009 dans PLoS Medicine. Vérifiez leurs titres et identifiants dans l'examen.

<Screenshot src="/img/open-science/v108/batch-review.webp" alt="Examiner deux références de PRISMA résolues et choisir comment traiter les dossiers existants" width={1280} height={720} windowBounds={[270, 16, 740, 688]} href="/docs/img/open-science/v108/batch-review.webp" linkLabel="Examiner deux références de PRISMA résolues et choisir comment traiter les dossiers existants" />

Dans cet exemple, les deux documents existaient déjà. Choix **Reuse existing reference** fini avec **0 Created, 2 Reused, 0 Skipped, 0 Failed**, laissant la bibliothèque sans copies supplémentaires. Une nouvelle bibliothèque créera plutôt les enregistrements sélectionnés.

<Screenshot src="/img/open-science/v108/batch-complete.webp" alt="L'importation terminée réutilise deux références existantes" width={1280} height={720} windowBounds={[270, 124, 740, 474]} href="/docs/img/open-science/v108/batch-complete.webp" linkLabel="L'importation terminée réutilise deux références existantes" />

Un lien arXiv en version résout les métadonnées actuelles, qui peuvent différer d'une ancienne révision PDF. Comparez le PDF que vous joignez. Pour un identifiant non résolu, corrigez l'entrée et réessayez, ou utilisez une importation de fichier bibliographique. La recherche de métadonnées à elle seule n'obtient pas le texte intégral.

## Générer un aperçu de l'étude {/* #study-overview */}

1. Configurer une version disponible **Main model** en **Settings → Model** et vérifiez la connexion du fournisseur. Ouvrez une référence avec un résumé ou un PDF lisible.
2. Dans ses détails, trouver **Paper overview** et sélectionner **Generate overview**. Gardez la référence ouverte pendant que la génération tourne.
3. Lire l'étiquette source avant d'utiliser le résultat: **Based on abstract**, **Based on full text** ou **Based on selected passages**. Les cinq sections couvrent **Research question**, **Study population**, **Research methods**, **Main findings** et **Study limitations**. Les informations absentes de la source sont marquées **Not reported in the available source**.
4. Vérifier les revendications importantes, les résultats numériques et les limites par rapport au papier original. Une vue d'ensemble abstraite n'établit pas que le document complet a été lu.
5. Rouvrir la référence pour revenir à son aperçu sauvegardé. Utilisation **Regenerate** après avoir modifié la source ou lorsqu'un nouveau aperçu est nécessaire. Les résultats utilisent le langage d'interface actuel; changer ce langage ou la source sous-jacente peut nécessiter une autre génération.

Si une source est demandée, ajoutez un résumé ou un PDF lisible. Dans le navigateur, une requête longue peut afficher un échec avant que l’aperçu soit enregistré. Patientez un peu, puis fermez et rouvrez la référence pour chercher le résultat avant de réessayer. Si aucun résultat n’apparaît, vérifiez le modèle principal et la connexion au fournisseur, puis relancez la génération. Un PDF enregistré mais illisible ne constitue pas une source de texte intégral exploitable.

<p className="example-label"><strong>Exemple pratique</strong> Lire le résumé d’un article sur un catalyseur à atomes isolés</p>

Ajoutez le DOI `10.1038/s41467-018-08136-3` avec **Add from identifiers or links**. Ouvrez **Non defect-stabilized thermally stable single-atom catalyst**, vérifiez **Abstract**, puis sélectionnez **Generate overview**. Cet exemple utilise Codex avec `gpt-6-astra`, sans PDF joint.

<Screenshot src="/img/open-science/v108/study-overview.webp" alt="Aperçu enregistré en anglais avec cinq rubriques, la source résumé et le modèle Codex" width={2082} height={1239} windowBounds={[661, 200, 760, 664]} href="/docs/img/open-science/v108/study-overview.webp" linkLabel="Aperçu enregistré en anglais avec cinq rubriques, la source résumé et le modèle Codex" />

Le résultat enregistré porte la mention **Based on abstract**. **Study limitations** affiche **Not reported in the available source** : le résumé fourni ne précise pas les limites, ce qui ne signifie pas que l’étude n’en a aucune. Fermez et rouvrez la référence pour consulter l’aperçu enregistré sans le générer à nouveau.


## Explorez une vue d'ensemble comme carte mentale {/* #overview-mind-map */}

1. Ouvrez **Paper overview** et vérifiez sa source : **Based on abstract**, **Based on full text** ou **Based on selected passages**.
2. Passez de **Text** à **Mind map** sans nouvelle requête au modèle. Les catégories sont **Research question**, **Study population**, **Research methods**, **Main findings** et **Study limitations**.
3. Sélectionnez un sujet ou une catégorie. Lisez la citation et son emplacement, puis vérifiez-les dans le résumé ou la page PDF d’origine. Une information absente n’est pas un résultat négatif. Dans un panneau étroit, l’explication apparaît sous le sujet choisi. Le nœud ciblé au clavier défile dans la vue.
4. Zoomez et choisissez **Export full overview as SVG**. Rouvrez le SVG complet et vérifiez son texte et ses sources.

Un ancien aperçu peut ne pas contenir de sujets propres à l’article. **Regenerate** crée un nouvel aperçu avec le modèle sélectionné ; changer de vue ou exporter l’aperçu sauvegardé ne le régénère pas.

La carte ci-dessous utilise le même article de Lang avec son PDF joint : **Based on selected passages**. Le thème sélectionné cite le résumé ; vérifiez séparément la source de chaque thème.

<Screenshot src="/img/open-science/v141/overview-mind-map.webp" alt="Carte de l’aperçu avec thème, citation et source" width={1440} height={1000} windowBounds={[340, 80, 760, 840]} href="/docs/img/open-science/v141/overview-mind-map.webp" linkLabel="Carte de l’aperçu avec thème, citation et source" />

## Générer plusieurs aperçus ensemble {/* #batch-overviews */}

1. Dans la bibliothèque, sélectionnez **une à cinq références** avec un texte intégral abstrait ou lisible. Configurer Main avant de commencer; la génération d'aperçu utilise ce modèle.
2. Sélectionner **More actions → Generate overviews** et suivre **Batch overviews**. Inspectez chaque rangée, pas seulement le nombre fini.
3. Sélectionner **Pause** au besoin. Autoriser les demandes en cours de règlement; le lot enregistré conserve le travail terminé.
4. Retour à **Batch overviews** et choisir **Continue remaining** après une interruption, ou **Retry failed overviews** après avoir résolu le problème signalé. Les résultats sont conservés.
5. Ouvrir **View details** pour une ligne sauvegardée, vérifiez son étiquette source et comparez les revendications importantes avec l'original. Un résumé terminé n'est pas une preuve de lecture en texte intégral.

Gardez la bibliothèque ouverte pendant que le lot avance. La fermeture de sa vue fait une pause dans l'horaire; le travail terminé reste disponible à votre retour. Si un élément manque de preuves utilisables, ajoutez le résumé ou un PDF lisible avant de réessayer. Une source modifiée peut nécessiter une nouvelle vue d'ensemble.

![Aperçus des lots complétés et aperçu d'une étude abstraite](/img/open-science/v120/batch-overviews.webp)

## Importation de Zotero {/* #zotero-import */}

Utilisez **Zotero 10 or later** sur le même ordinateur que le service Open-Science. Dans Zotero, ouvrez **Settings → Advanced** et activez **Allow other applications on this computer to communicate with Zotero**. Gardez Zotero ouvert. Un compte Zotero ou une clé d'API cloud n'est pas requis pour cette importation locale; une fenêtre Zotero sur un autre périphérique de navigateur n'est pas la source.

### Prévisualiser et choisir les enregistrements {/* #zotero-preview */}

1. Ouvrir **Library → All references → Add → Import from Zotero**.
2. Choisir **All references** ou une collection. La sélection d'une collection parentale comprend ses descendants. Utilisation **Search collections** pour réduire la liste.
3. Gardez **Copy local PDF attachments** sélectionné pour copier des fichiers déjà disponibles sur cet ordinateur. Ouvrez d'abord les PDF dans Zotero s'ils sont stockés uniquement dans le cloud. Effacer l'option pour une importation de métadonnées seulement.
4. Sélectionner **Preview Zotero library**. Examiner les titres, les auteurs, les dates et les identifiants. **New reference** et **Reuse existing** identifier le traitement proposé; élargir **Needs review** ou **Identifier conflict** lignes avant de les sélectionner.
5. Pour un enregistrement assorti, utiliser **When identifiers match** choisir s'il faut le réutiliser, remplir les champs vides ou conserver une référence séparée. Réutiliser conserve les métadonnées existantes. Ne fusionnez pas différents papiers seulement parce qu'un champ correspond.
6. Vérifiez le nombre sélectionné et choisissez **Import N references**. Pour les grandes bibliothèques, utilisez des collections pour conserver chaque importation à 1 000 références au maximum. Une collection sélectionnée vide peut être importée avec **Import collections**.

<p className="example-label"><strong>Exemple pratique</strong> Importer deux références PRISMA et leurs PDF locaux</p>

L'aperçu ci-dessous contient un nouvel enregistrement et un enregistrement existant nécessitant une comparaison des métadonnées. Tous deux ont été sélectionnés après avoir examiné la correspondance; le dossier existant a été réutilisé.

![Zotero preview with two selected PRISMA references and local PDF attachments](/img/open-science/v106/zotero-preview.webp)

### Vérifiez la bibliothèque importée {/* #zotero-result */}

Attendez **Import complete**, inspecter la référence, PDF et le décompte des collections, puis sélectionner **Done**. Ouvrez la collection importée et ses pièces jointes. Comparez le titre de chaque PDF, DOI et publication avec le dossier : importez des copies de l'association de fichiers de Zotero, donc une version de publication différente ou un PDF incorrectement associé a encore besoin de votre examen.

![Zotero import complete with two references, two PDFs and one collection](/img/open-science/v106/zotero-complete.webp)

Les métadonnées, les étiquettes, la nidification des collections et les liens sources sont reportés. Les notes et annotations de Zotero ne sont pas importées, et les modifications ultérieures ne se synchronisent pas à Zotero. Pour apporter des ajouts ultérieurs, prévisualiser une autre importation et examiner les correspondances de référence existantes.

Si un PDF ne peut pas être copié, les références sauvegardées restent. Restaurer le fichier manquant dans Zotero et utiliser **Retry PDFs**. Si Zotero change après l'aperçu, rafraîchir l'aperçu avant d'importer. Une erreur de connexion nécessite de vérifier la version de Zotero, l'état en cours d'exécution et le réglage de la communication locale; les importations répétées ne réparent pas cette connexion.

## Examen des éléments de preuve de la boîte de réception {/* #review-inbox-evidence */}

<p className="example-label"><strong>Exemple pratique</strong> Examiner trois candidats PRISMA</p>

Ouvrez le titre du candidat ou **View details**. Inspecter son fournisseur, son lien source et DOI/autres identifiants, puis comparer l'année, l'ordre des auteurs et la publication avec l'éditeur. **Accept** la fait entrer dans la bibliothèque; **Dismiss** le supprime de la file d'attente d'examen. Vérifiez la sélection de la ligne avant les actions de lot.

![Trois vrais candidats PRISMA en attente d'examen](/img/open-science/prisma-walkthrough/04-inbox-three-papers.webp)

Dans cet exemple, les trois candidats ont été acceptés individuellement, et la boîte de réception est devenue claire. Une correspondance de fournisseur est un enregistrement de départ, pas une validation bibliographique complète. L'année de publication de l'état 2020 est **2021**. Les deux documents 2009 ont des DOI et des listes d'auteurs distinctes.

## Vérifier et corriger les métadonnées {/* #inspect-and-correct-metadata */}

À partir de v0.33.3, la finalisation des métadonnées Crossref importe également un résumé lorsque la source en fournit une. Inspectez **Résumé** par rapport à l'enregistrement original après l'achèvement. Cela ne génère pas un résumé manquant ou récupérer le texte complet.

Ouvrez une référence, puis **More actions → Edit metadata**. Passez en revue les valeurs actuelles avant d'utiliser **Complete metadata**, qui effectue une recherche plutôt qu'une modification purement locale.

Si l'enregistrement est rejeté parce que les identifiants sont en conflit, rouvrez la référence actuelle et comparez son ID DOI, PMID, arXiv et d'autres identifiants avec la publication originale. Ne pas combiner des identifiants de différentes œuvres ou supprimer un identifiant simplement pour forcer un sauvegarde. Corriger l'enregistrement prévu, enregistrer à nouveau et rouvrir pour confirmer le changement. Si un autre client l'a édité pendant que vous travailliez, comparez-vous au dernier état enregistré avant de réessayer.

![Réouverture du champ organisme-auteur sauvegardé](/img/open-science/v0.27.0/04-organization-author.webp)

| Champ/contrôle | Entrée et effet |
| --- | --- |
| Type de référence | Sélectionnez le type bibliographique: article, revue, préimpression, livre, jeu de données et autres types pris en charge |
| Titre | Requis; conserver le titre publié |
| Année / Publication | Année de publication et journal/conteneur; une année inscrite au titre peut différer |
| Paramètres avancés | Volume, numéro, pages, éditeur, lieu et édition |
| Ajouter créateur / supprimer créateur | Ajouter ou supprimer une ligne de créateur dans le brouillon |
| Rôle du contributeur | Choisissez Auteur, éditeur ou traducteur pour correspondre à la source |
| Type de nom → Personne | Entrez le prénom et le nom de famille |
| Type de nom → Organisation | Entrez le nom complet de l'organisation; ne le divisez pas en noms de personnes inventés |
| Ajouter un identifiant | Type et valeur: DOI, PMID, PMCID, ARXIV, ISBN, ISSN ou autre |
| Préféré pour DOI / ISSN, etc. | Choisir l'identificateur préféré dans ce type; le choix n'est pas un seul drapeau mondial pour tous les types |
| Supprimer l’identifiant | Supprimer la ligne d'identificateur du projet |
| URL / Résumé | Adresse source et résumé bibliographique |
| Enregistrer | Persiste les modifications valides |
| Annuler / Fermer | Éliminer le projet |

<p className="example-label"><strong>Exemple pratique</strong> Préserver le groupe PRISMA en tant qu'auteur de l'organisation</p>

Pour ajouter **Le groupe PRISMA**, sélectionnez **Add creator → Creator role: Author → Name type: Organization**, entrez le nom complet et **Save**. Rouvrir le dossier et vérifier que l'organisation suit ses quatre auteurs personnels. Comparer la citation générée avec la [Liste des auteurs de l'éditeur](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000097).

![La référence APA préserve l'auteur de l'organisation](/img/open-science/v0.27.0/05-organization-citation.webp)

v0.30.2 corrige l'analyse du nom d'auteur PubMed, y compris les noms de famille, les initiales et les suffixes. Lorsque vous importez ou remplissez des métadonnées, inspectez les champs du créateur et produisez des citations en fonction de la source liée. Ne présumez pas que l'installation de la mise à jour réécrit les métadonnées déjà stockées dans votre bibliothèque.

## Collections intelligentes {/* #smart-collections */}

Activer **Smart collection** dans **New collection** pour filtrer les enregistrements de la bibliothèque contre des règles explicites. Sélectionnez **Scope** (toutes les références, un projet ou une collection), ajoutez le **Inclusion criteria** requis et le **Exclusion criteria** optionnel, puis choisissez les options de preuve et de mise à jour. Contrairement à une description de collection ordinaire, les descriptions de collection intelligente fournissent un contexte pour l'évaluation des modèles.

Configurez d'abord **Settings → Model → Classification models → Smart collections**; Cette fonctionnalité n'a pas de modèle par défaut. **Included**, **Needs review**, **Excluded** et **Not evaluated** distinguent les enregistrements appariés, incertains, rejetés et non évalués. Ouvrez **Evaluation details** et examinez la source réelle avant de choisir **Include** ou **Exclude**. Les décisions manuelles survivent aux mises à jour jusqu'à ce que vous rétablissiez la décision modèle.

**Trial run (up to 20 references)** enregistre les résultats. **Live rule preview** évalue un brouillon sans les sauvegarder. **Update automatically** s'applique aux enregistrements nouveaux ou modifiés dans la portée sélectionnée; il est opt-in et peut engager des coûts de classification. Il ne découvre pas de nouveaux documents en dehors de la Bibliothèque. Suivez [le flux de travail illustré de la sélection](../workflows/screen-literature.md) de la recherche à l'exportation examinée.

Au cours d'une course, ouvrez **Screening process** pour inspecter la progression et utilisez **Pause / Analyse des résidus** pour faire une pause ou continuer. Les modifications apportées aux règles, aux documents ou aux progrès enregistrés peuvent rendre une opération antérieure non récupérable. **Retour aux résultats** retourne à la liste des décisions. Les marqueurs de champ **Project** et **Collection** distinguent les types de sources et les liens vers la source; ils ne sont pas des permissions de partage multi-utilisateurs.

### Fin d'une opération de dépistage dont vous n'avez plus besoin {/* #abandon-screening */}

Lorsque **Abandonner l’exécution** est offert à côté d'une évaluation interrompue ou interrompue, sélectionnez-la et lisez la confirmation. Confirmer conserve les résultats complétés mais empêche que cette course ne reprenne; il ne supprime pas les papiers ou vide la collection. Utilisez **Pause / Analyse des résidus** lorsque vous n'avez besoin que d'une pause temporaire.

Si les mises à jour automatiques restent activées, des enregistrements nouveaux ou modifiés ultérieurement peuvent encore déclencher une nouvelle évaluation. L'abandon d'une exécution n'éteint pas **Update automatically**. Voir [Mode automatique](approval-modes.md#library-auto) pour le comportement d'approbation de la bibliothèque.

## Organiser les dossiers acceptés {/* #organize-the-accepted-records */}

Créez une collection ordinaire avec **New collection** et **Smart collection**, remplissez **Name** et **Description** en option, puis **Create collection**. La description est le texte organisationnel, et non le contexte de l'agent. Annuler/Fermer rejette l'ébauche. Sélectionnez les enregistrements dans toutes les références et utilisez **Add to collection** ou **Add to project**. La sélection s'efface après l'opération; sélectionner si vous ajoutez une autre destination.

Dans une vue détaillée, les cases à cocher projet et collection montrent les liens. **Manage Tags** ajoute des balises organisationnelles. La note d'un à cinq étoiles de la table est votre annotation, pas un score de qualité de preuve automatique. **Clear selection** laisse les enregistrements inchangés.

| Contrôle de table | Portée |
| --- | --- |
| Rechercher des références | Champs bibliographiques incluant le titre, les créateurs, la publication, les identifiants, les résumés et les notes |
| Trier les références | Choisissez l'ordre affiché |
| Filtres | Affiner par type, année, étiquette et conditions de texte intégral disponibles |
| Personnaliser | Choisir/commander les colonnes affichées |
| Références par page | Lignes 25, 50 ou 100 |
| Cochez la case de la ligne / Tout sélectionner | Définir les objectifs pour les actions globales disponibles |
| Exporter | Exporter certains documents bibliographiques; il ne paquete pas automatiquement tous les PDF |

Le nombre total de bibliothèques est indépendant du résultat actuel de recherche/filtre. Lire la vue affichée et la sélection compte avant une action par lots; un résultat filtré plus petit ne signifie pas que les enregistrements ont été supprimés.

Effacer la recherche et les filtres avant de conclure un enregistrement a disparu. Les liens de projet/collecte ne créent pas de versions de métadonnées indépendantes pour chaque destination.

## Ajouter et lire le texte intégral {/* #add-and-read-full-text */}

**Find full-text PDF** vérifie les fournisseurs publics applicables: Europe PMC/PMC, OpenAlex, Unpaywall et arXiv. Les identifiants disponibles et les contacts/crédences configurés déterminent l'applicabilité. Inspectez la source, l'étiquette de la version et l'URL avant **Add attachment**. Si l’éditeur refuse le téléchargement, Open-Science peut chercher le même article sur les miroirs officiels en libre accès. Vérifiez la version du PDF.

<p className="example-label"><strong>Exemple pratique</strong> Joindre l'éditeur PDF à l'enregistrement PRISMA 2020</p>

Si **Add attachment** échoue après qu'une source ait été trouvée, téléchargez le PDF accessible au public de l'éditeur et utilisez **Add PDF** sur le même enregistrement. Ouvrez le PDF joint et comparez son titre et le DOI avec l'enregistrement de l'éditeur. Dans cet exemple, **Aperçu prisma-2020-statement.pdf** montre le papier correspondant PRISMA 2020 : **Pages 806.1 KB et 15**.

![Succès de l'éditeur PDF](/img/open-science/prisma-walkthrough/10-publisher-pdf-preview.webp)

Un résultat source n'est pas une pièce jointe enregistrée. Un PDF ci-joint n'est pas une preuve de lecture de l'agent. **Read with agent** fournit le contexte pour une demande ultérieure. Une référence Compositeur `@` peut sélectionner un enregistrement exact, une bibliothèque de projet ou une collection : une collection accorde une portée de récupération, pas l'inclusion automatique du texte complet de chaque papier. Les commandes de lecture PDF sont en [Aperçus](previews.md).

Si aucune copie publique n'est trouvée, conservez les métadonnées vérifiées et utilisez un PDF local légitimement disponible, le cas échéant. Les tâches de recherche/téléchargement de l'arrière-plan peuvent exposer les contrôles de pause-après-courant, de reprise, de révision et d'annulation; l'annulation ne signifie pas que les éléments antérieurs complétés sont annulés.

<ToolOperationGroup>
<summary>Récupérer le texte complet en lots et le reprendre plus tard</summary>

### Récupérer le texte complet en lots et le reprendre plus tard {/* #retrieve-full-text-in-batches-and-resume-later */}

1. Sélectionnez les enregistrements prévus dans la bibliothèque et ouvrez la sélection **More actions → Find full-text PDF**.
2. Après le début de la recherche, choisissez **Pause** au besoin. L'élément actuel se termine avant que la tâche ne s'arrête.
3. Vérifiez **Vérification** et **Pending**, puis sélectionnez **Continue search**. Après avoir fermé le panneau, retourner à la même tâche par **Background tasks → Open**.
4. Examinez chaque source et avertissement du candidat avant de sélectionner les éléments et cliquez sur **Add selected**.
5. Le téléchargement prend également en charge la pause et **Continue download**. Inspectez le **Ajouté / échoué / sauté** final et rouvrez toute pièce jointe ajoutée avec succès.
6. Pour rejeter une tâche non désirée, utilisez **Remove task** dans **Background tasks**. Après la suppression, confirmez que la tâche a disparu et que ses références et pièces jointes sont toujours ouvertes. La suppression de la tâche ne les supprime pas.

![Recherche interrompue après l'élément actuel, en conservant les dossiers en attente](/img/open-science/priority-completion/14-literature-batch-paused.webp)

Une recherche en pause conserve ses dossiers vérifiés et en attente. Après avoir poursuivi ou rouvert la tâche, inspecter les comptes finals et chaque résultat de chaque article. La découverte du candidat et la pièce jointe PDF réussie sont des résultats distincts.

![Réouverture de la recherche en cinq dossiers effectuée à partir des tâches de fond](/img/open-science/priority-completion/15-literature-batch-resumed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Une source existe mais la PDF ne peut pas être ajoutée</summary>

### Une source existe mais la PDF ne peut pas être ajoutée {/* #a-source-exists-but-the-pdf-cannot-be-added */}

Pour **PDF could not be added**, vérifiez les exigences de connexion source, la validité du lien, la limite de taille affichée et la configuration actuelle proxy/DNS. Évitez de créer des références en double comme mécanisme de réessayer.

Si le téléchargement du texte intégral signale une erreur de validation d’adresse, consultez le [dépannage du proxy](troubleshooting.md#full-text-proxy). Les proxys configurés utilisant Fake-IP DNS sont pris en charge depuis v1.0.7 ; ne désactivez pas les contrôles d’adresse. Pour ajouter une copie obtenue légalement, utilisez **Add files**, puis vérifiez le titre, le DOI et le nombre de pages.


</ToolOperationGroup>

## Format et copie des citations {/* #format-and-copy-citations */}

Ouvrez **More actions → Citation**. Sélectionnez **Citation style**, inspectez la référence et le formulaire dans le texte, puis choisissez **Copy reference**, **Copy in-text citation**, **Copy BibTeX** ou **Copy RIS** au besoin. Vérifiez les noms, l'année, la ponctuation et DOI par rapport à la source avant de les réutiliser. La représentation correspondante ne répare pas un dossier incomplet.

**Manage citation styles…** ouvre la gestion de style. L'ensemble comprend APA, MLA, Chicago auteur-date, Vancouver, IEEE, Nature, AMA et Harvard. **Preview** montre un échantillon de style, **Browse styles** ouvre le catalogue de style externe, et **Import CSL** importe un fichier de style local. L'importation de PLOS CSL et son application sont vérifiées ci-dessous. Copier et exporter sont des opérations distinctes; Vérifiez les deux en déplaçant une bibliographie.

<ToolOperationGroup>
<summary>Vérifiez une vraie citation après avoir importé un style journal</summary>

### Vérifiez une vraie citation après avoir importé un style journal {/* #check-a-real-citation-after-importing-a-journal-style */}

<p className="example-label"><strong>Exemple pratique</strong> Appliquer le style de citation PLOS à un enregistrement PRISMA</p>

Dans **Library → Settings → Import CSL**, choisissez le fichier `plos.csl` indépendant dans le [CSL styles dépôt](https://github.com/citation-style-language/styles/blob/master/plos.csl). Dans cet exemple, **Imported styles** a augmenté de zéro à un et a montré **Bibliothèque publique des sciences**. Retourner au panneau **Citation** de l'enregistrement PRISMA réel et sélectionner ce style sous **Citation style**. Vérifiez la référence numérotée et la citation en texte de `[1]`. L'aperçu de la gestion de style utilise un exemple d'article; Inspectez votre dossier avant de copier une citation.

![Style PLOS importé appliqué à l'enregistrement réel PRISMA](/img/open-science/v0.27.0/06-imported-csl-citation.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Copier un document de citation ou d'exportation réutilisable</summary>

### Copier un document de citation ou d'exportation réutilisable {/* #copy-a-citation-or-export-reusable-records */}

<p className="example-label"><strong>Exemple pratique</strong> Copier et retourner les notices de citation PRISMA</p>

Les quatre boutons Citation copie écrivent des représentations différentes au presse-papiers. Coller dans l'éditeur prévu et inspecter le résultat avant de quitter le panneau.

| Bouton | Résultat vérifié pour PRISMA 2009 |
| --- | --- |
| Copier la référence | La référence APA a retenu les quatre auteurs personnels, le groupe PRISMA, l'année et le DOI |
| Copier la citation dans le texte | `(Moher et al., 2009)` |
| Copier le BibTeX | Une `@article` entrée avec l'auteur de l'organisation enfermé dans des accessoires |
| Copier le RIS | A `TY  - JOUR` enregistrement avec les champs auteur, titre, année et DOI |

![Contrôles de copie de citation pour l'enregistrement réel PRISMA](/img/open-science/local-todo-batch/01-citation-copy.webp)

Pour un fichier, fermez Citation, sélectionnez les lignes de table requises et choisissez **Export → BibTeX** ou **RIS**. Choisissez l'emplacement dans la boîte de dialogue de sauvegarde du système et attendez **Saved**. Ces fichiers contiennent des notices bibliographiques, et non un ensemble de pièces jointes PDF. Réimportez le fichier enregistré dans une collection de test avec **Reuse existing reference** et vérifiez son nombre de correspondances. Les deux fichiers PRISMA exportés ont été réimportés et réutilisés le DOI existant sans créer un autre enregistrement.

BibTeX magasins année et mois ici, donc son voyage aller-retour retourné `2009-7`; RIS conservé `2009-07-21`. Vérifiez la précision de la date lors de la fusion. Les champs d'auteurs SIF ordinaires ne peuvent pas conserver un type d'organisation distinct dans un autre gestionnaire; Inspecter l'éditeur de création importé quand cette distinction est importante.


</ToolOperationGroup>

## Exportation de métadonnées bibliographiques vers le CSV {/* #bibliography-csv */}

Utilisez CSV pour examiner ou partager une liste de références dans un tableur. Elle n'exporte que des champs bibliographiques: les pièces jointes, les décisions de présélection et les notes personnelles sont exclues. Utilisez BibTeX ou RIS lorsque vous avez besoin d'un fichier d'échange de citation-gestionnaire.

1. Ouvrir **Library**, puis le projet ou la collecte prévu. Sélectionnez les références requises. La sélection de pages croisées peut inclure plus que la page visible; vérifier le nombre sélectionné et exclure les enregistrements indésirables.
2. Sélectionner **More actions → Export → CSV**. Pour l'ensemble d'un projet ou d'une collection, utilisez son action d'exportation et choisissez **CSV**.
3. Enregistrer le fichier dans la boîte de dialogue de sauvegarde du bureau ou le flux de téléchargement du navigateur. Attendez que l'exportation finisse; une sauvegarde annulée ne produit pas de fichier.
4. Ouvrez le CSV comme UTF-8 dans un tableur. Comparez le nombre de lignes avec les titres de sélection et de vérification, les auteurs et les identificateurs de bibliothèque. Un champ vide signifie des métadonnées manquantes, et non une absence vérifiée.

Les 16 noms de colonnes restent en anglais dans toutes les langues d'interface:

```text
item_id, title, authors, year, item_type, publication, volume, issue,
pages, doi, pmid, pmcid, arxiv_id, url, abstract, language
```

![Exportation CSV offerte aux côtés de BibTeX et RIS en bibliothèque](/img/open-science/v121/library-csv.webp)

## Résoudre les doublons et récupérer les références {/* #resolve-duplicates-and-recover-references */}

<p className="example-label"><strong>Exemple pratique</strong> Fusionner et restaurer un enregistrement PRISMA avec ses pièces jointes</p>

<ToolOperationGroup>
<summary>Conservez un enregistrement et ses pièces jointes</summary>

### Conservez un enregistrement et ses pièces jointes {/* #keep-one-record-and-its-attachments */}

1. Ouvrez **Duplicates → Review duplicates**. La vue scanne les enregistrements actifs de la Bibliothèque, pas seulement la collection actuelle.
2. Sous **Keep reference**, choisissez l'enregistrement avec l'identité vérifiée. Comparer DOI, créateurs, nombres de pièces jointes et date ajoutée. **Show all fields** révèle des champs cachés par la vue axée sur les conflits.
3. Pour chaque champ en conflit, sélectionnez sa source. Dans la comparaison PRISMA BibTeX, choisissez la date de publication complète de `2009-07-21` sur `2009-7`. Les champs vides peuvent être remplis à partir de l'autre enregistrement.
4. Lire **After merging** et son annexe, collection et projet compte. C'est seulement alors que sélectionner **Merge references**; **Cancel** laisse les enregistrements séparés.
5. Réouvrir le survivant et vérifier les métadonnées, les liens et le contenu de PDF. L'enregistrement fusionné apparaît dans la corbeille sous le nom de **Merged duplicate**.

![Comparer les dates de publication du survivant et du conflit](/img/open-science/local-todo-batch/03-merge-bibtex.webp)

Un PDF avec un nom de fichier extrait à la place de son titre ne peut pas entrer dans un groupe de duplicata. Corriger son titre et DOI en utilisant l'enregistrement de l'éditeur, puis passer en revue le groupe correspondant. Après fusion, confirmez les ouvertures de PDF conservées et les associations de collecte/projet sont toujours présentes.

![L'enregistrement fusionné conserve ses liens PDF et organisationnels](/img/open-science/local-todo-batch/06-merged-attachment-links.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Restaurer une référence accidentellement retirée</summary>

### Restaurer une référence accidentellement retirée {/* #restore-an-accidentally-removed-reference */}

Utilisez la ligne **More actions → Move to Trash**. Il disparaît des vues actives de la Bibliothèque, du projet et de la collection. Dans **Trash**, recherchez par titre ou identifiant, ouvrez son menu ligne et choisissez **Restore**. Restaurer avant d'éditer, de prévisualiser ou d'exporter : ces contrôles sont désactivés dans la corbeille. Rouvrir le projet original et les collections pour vérifier les liens restaurés. Dans cet exemple, la restauration de l'enregistrement PRISMA a conservé son PDF et les trois liens.

![Restaurer une référence à partir de son menu ligne Corbeille](/img/open-science/local-todo-batch/07-trash-restore.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Supprimer définitivement un duplicata non désiré</summary>

### Supprimer définitivement un duplicata non désiré {/* #permanently-remove-an-unwanted-duplicate */}

Dans la corbeille, choisissez **More actions → Delete permanently** et lisez la confirmation. **Cancel** conserve la ligne. La confirmation supprime les références et métadonnées sélectionnées; Les fichiers joints non partagés sont nettoyés après. Les sorties historiques sont conservées et les index de recherche expirent séparément, donc ce n'est pas une effacement sécurisé. Exporter tout ce qui est nécessaire avant de supprimer.

Après la suppression, vérifiez que l'enregistrement sélectionné a laissé la corbeille et que la référence conservée s'ouvre toujours avec ses pièces jointes. La suppression d'un lien de collection, le déplacement d'un enregistrement vers la corbeille et la suppression permanente de celui-ci ont des champs d'application différents.

![Lire la portée précise de la suppression permanente](/img/open-science/local-todo-batch/08-reference-delete-scope.webp)


</ToolOperationGroup>

## Modifications apportées aux pièces jointes et modifications simultanées {/* #attachment-changes-and-concurrent-edits */}

Avant de supprimer une pièce jointe, lisez sa confirmation de suppression et vérifiez que le fichier/version est ciblé. Utilisez l'historique des versions disponibles pour inspecter les versions de pièces jointes antérieures. La suppression d'un PDF, le déplacement de sa référence à la corbeille et la suppression permanente d'une référence ont des champs d'application différents; Les preuves de conversation conservées peuvent restreindre le nettoyage.

Si un autre client modifie une collection pendant que votre éditeur est ouvert, une sauvegarde statique peut être rejetée. Réouvrez la dernière collection, comparez ses valeurs sauvegardées avec votre changement prévu et réessayez contre cet état. Une erreur de rafraîchissement ou de nettoyage après l'enregistrement ne signifie pas automatiquement que l'enregistrement a échoué : inspectez l'enregistrement courant avant de répéter l'action.


Sources: [importation par lots](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteraturePdfBatchImportDialog.tsx), [Éditeur de métadonnées](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteratureMetadataEditor.tsx), [historique/suppression de l'attachement](https://github.com/aipoch/open-science/commit/f4a82d4a), [éditions simultanées](https://github.com/aipoch/open-science/commit/dbb9560a).

## Gardez les notes de lecture PDF {/* #keep-pdf-reading-notes */}

Ouvrez la pièce jointe PDF d'une référence et utilisez **Notes & Annotations** pour les annotations, les questions de page et les notes de document. La même version de fichier de bibliothèque partage ces notes entre les projets et les sessions. Trouvez une note sous **Library** dans la recherche globale, puis choisissez **Show annotation source** pour revenir à PDF. Voir [Annotations et notes de document PDF](pdf-notes.md) pour les étapes et les exportations.

## Sélectionnez une page chargée pour une action par lots {/* #loaded-page-selection */}

Utilisez la case à cocher sélectionner dans la bibliothèque ou la boîte de réception pour sélectionner les enregistrements déjà chargés dans cette vue. Vérifiez le nombre sélectionné et les lignes visibles avant de choisir une action par lots. Sélectionner cette case remplace la sélection par les lignes chargées; l'effacement de la sélection.

Lorsqu'il existe des enregistrements de bibliothèque supplémentaires, une action séparée de **Select all matching references** peut étendre la sélection au-delà de la page chargée. Inspectez ses filtres complets et actifs avant de l'utiliser. La case à cocher seule ne le fait pas. Utilisez **Clear selection** pour recommencer. La sélection des dossiers n'accepte pas les candidats de la boîte de réception ou les fichiers d'exportation tant que vous n'avez pas choisi cette action.

<p className="example-label"><strong>Exemple pratique</strong> Vérifier trois références PRISMA</p>

1. Dans **All references**, ouvrez <ExampleDownload path="/examples/prisma/reading.ris">reading.ris</ExampleDownload> via **Add → Import references**. Vérifiez les trois références et les identifiants avant de choisir **Import selected**. Sautez l’import si elles sont déjà présentes.
2. Cliquez sur la première ligne puis Maj-clic sur la dernière ligne ou case. Ctrl ou ⌘ inverse une ligne. Faites un clic droit, vérifiez le nombre et choisissez **Copy** pour les titres, DOI ou références formatées, ou **Export**. Échap ferme le menu puis annule la sélection.

   <Screenshot src="/img/open-science/v145/select.webp" alt="Menu contextuel de trois références" width={1440} height={1000} windowBounds={[254, 8, 1172, 581]} href="/docs/img/open-science/v145/select.webp" linkLabel="Menu contextuel de trois références" />

3. Faites un clic droit sur les trois références et choisissez **Find full-text PDF**. Comparez au total les éléments à vérifier, terminés, ignorés, en attente et en échec. Ici trois sources restent à vérifier. Une source indisponible n’empêche pas d’en examiner une autre. Ouvrez les PDF après ajout. **Retry** reprend les échecs admissibles, **Search again** relance la recherche.

   <Screenshot src="/img/open-science/v145/batch.webp" alt="Trois PDF à vérifier" width={1440} height={1000} windowBounds={[303, 168, 834, 664]} href="/docs/img/open-science/v145/batch.webp" linkLabel="Trois PDF à vérifier" />

## Résumez un lot de collecte intelligente échoué {/* #smart-collection-retry */}

Lorsque l'évaluation de la collection intelligente s'arrête sur un lot échoué, inspectez son erreur et les progrès restants avant d'utiliser la réessayer proposée. À partir de v0.37.0, réessayer reprend le lot échoué tout en préservant le travail d'évaluation terminé. Maintenir la portée et les critères inchangés pour cette nouvelle tentative, puis passer en revue Inclus, Examen des besoins et résultats exclus. Ne créez pas de collection de duplicata pour récupérer une évaluation interrompue.

## Explorer le graphique de citation {/* #citation-discovery */}

1. Ouvrez un papier en **Library**. Sous **Recherche de citations**, choisissez **Références** ou **Cité par**, puis passez de **Liste** à **Citation graph**. Vérifiez le titre et les identifiants du papier original.
2. Choisissez la source : **Europe PMC**, **OpenCitations · Index v2** ou **OpenCitations · SKG-IF**. La valeur par défaut est Europe PMC; La couverture et les relations disponibles diffèrent selon les sources.
3. Utilisez **All**, **Références** ou **Cité par** pour filtrer le graphique. Les flèches pointent du papier citant au papier qu'il cite. Sélectionnez un noeud ou une ligne dans **Liste des publications** pour inspecter ses détails.
4. Choisissez **Set as center** pour explorer un article connexe. **Back** retrace votre exploration; **Original paper** retourne à l'enregistrement de départ. Changer le centre graphique ne remplace pas l'enregistrement de la Bibliothèque.
5. Utilisez **Ajouter à la boîte de réception** pour un candidat que vous voulez conserver, puis examinez-le dans la boîte de réception avant de l'accepter. Cela permet d'enregistrer un dossier de candidat, et non son texte intégral.

Le graphique représente les résultats chargés, et non un recensement complet des citations. Utilisez la source affichée et les avis de couverture lors de l'interprétation d'un graphique vide ou partiel. Si une recherche n'est pas disponible, réessayez plus tard ou sélectionnez une autre source appropriée. Un lien de citation n'établit pas qu'un document appuie la revendication de l'autre.

![Explorer le graphique de citation](/img/open-science/v1.3.1/citation-graph.webp)

## Importer des fichiers et des documents supplémentaires {/* #supplementary-materials */}

Déposer les fichiers PDF ou les fichiers de bibliographie pris en charge dans la bibliothèque et examiner les résultats d'importation. Pour les fichiers supportant un papier, ouvrez ses détails et choisissez **Find supplementary materials**. Vérifiez la source, la relation avec le papier, le nom du fichier et la licence avant de télécharger. Recherches découvertes Figshare, DataCite et Europe PMC; un lien source ou une recherche vide ne prouve pas que chaque supplément a été trouvé.

Suivez les progrès de téléchargement de chaque pièce jointe. Pour une archive, sélectionnez les fichiers à extraire. Ouvrez la pièce jointe résultante en utilisant son prévisualisation de type fichier ; les fichiers Word peuvent également être prévisualisés. Gardez l'article principal et les pièces jointes supplémentaires distinctes, et réessayer les téléchargements échoués seulement après avoir vérifié ce qui est déjà présent.

## Vérifier les rétractations et les corrections {/* #publication-checks */}

1. Ouvrez une référence avec un DOI valide. Choisir **More actions → Retractions and corrections**Alors **Check now**. Utilisation **Check again** pour actualiser un résultat enregistré, ou **Retry** après une erreur.
2. La vérification envoie ce DOI à Crossref. Lisez le type, la source, la date et le lien DOI de chaque avis, puis consultez l’avis avant de décider comment utiliser l’article.
3. Lire **Last checked** à côté du résultat enregistré. Réouvrir le panneau montre l'observation antérieure, pas une nouvelle requête.

**No related notices found** signifie que la requête n’a renvoyé aucun avis, sans garantir que l’article n’est pas concerné. La couverture de Crossref est incomplète. Ces vérifications ne modifient ni les métadonnées ni les décisions de sélection. En cas d’échec, consultez la date du dernier résultat réussi et réessayez plus tard.

![Résultat Crossref enregistré et date Last checked](/img/open-science/v105/publication-check.webp)

## Suivre vos progrès de lecture {/* #reading-status */}

Le statut de lecture est votre propre annotation. Ouvrir un PDF, le joindre ou demander à l'agent de le lire ne marque pas le papier tel qu'il est lu.

1. Dans la bibliothèque, utiliser **Customize** pour montrer le **Status** colonne si elle est cachée. Sélectionnez le statut d'une ligne, ou ouvrez les détails de la référence **Reading status** Le contrôle.
2. Choisir **Unread**, **Reading** ou **Read**. Les enregistrements sans statut sauvegardé commencent comme **Unread**.
3. Pour plusieurs papiers, sélectionnez les lignes prévues et choisissez **Set reading status** dans les actions en vrac. Vérifier le nombre sélectionné; utiliser [sélection de correspondances](#loaded-page-selection) seulement lorsque vous avez l'intention d'inclure des enregistrements au-delà de la page chargée.
4. Utilisation **Filters → Reading status** trouver des papiers au même stade. Si un enregistrement modifié quitte la vue filtrée actuelle, effacez le filtre pour le retrouver.

Le statut s'applique à la référence, y compris ses vues sur le projet et la collection. Il est distinct des décisions de sélection de collecte intelligente et de la qualité des preuves. Si l'enregistrement échoue, conservez le statut existant et réessayez après avoir vérifié l'enregistrement actuel.

![Filtrer la bibliothèque par Reading status](/img/open-science/v105/reading-filter.webp)

## Retrouver un article grâce à une note personnelle {/* #personal-note-search */}

1. Dans le tableau de la Library, ouvrez **Customize** et affichez la colonne **Notes**.
2. Saisissez un court rappel dans la cellule **Notes** de l’article, puis appuyez sur **Enter** ou quittez le champ pour l’enregistrer.
3. Saisissez une expression de cette note dans **Search references**. Sélectionnez **All references** pour chercher hors de la collection actuelle et retirez les autres filtres si nécessaire.

<p className="example-label"><strong>Exemple pratique</strong> Retrouver un article pour la prochaine réunion du laboratoire</p>

La note **Discuss at next lab meeting.** permet de retrouver l’article PRISMA 2020 avec **lab meeting**, même si ces mots ne figurent pas dans son titre. Effacez la recherche pour revenir à la liste complète.

![Recherche d’un article PRISMA à partir d’une note personnelle enregistrée](/img/open-science/v106/personal-note-search.webp)

Cette recherche porte sur les notes personnelles enregistrées dans la Library. Elle ne cherche pas sur le Web, n’importe pas les notes Zotero et ne remplace pas la [recherche dans les annotations PDF](pdf-notes.md).
