---
title: "Traduire un PDF complet"
last_update:
  date: '2026-12-03'
---

# Traduire un PDF complet {/* #translate-a-full-pdf */}

Lisez un article dans une autre langue tout en conservant l'original pour comparaison. **Full-text translation** prépare le texte du document, enregistre les paragraphes traduits au fur et à mesure que le travail progresse, et conserve les traductions sauvegardées avec le PDF géré. Il ne remplace pas le PDF original ni ne vérifie les conclusions du papier.

## Traduire uniquement le passage sélectionné {/* #translate-selection */}

1. Dans le PDF, sélectionnez un court passage puis **Translate selection** dans la barre de sélection. L’ouverture du contrôle lance immédiatement une requête avec le modèle et la langue cible actuels.
2. Lisez le résultat dans la fenêtre flottante. Modifier **Target language** ou **Model** envoie une nouvelle requête. Les modèles Agent et API disponibles sont présentés séparément.
3. Comparez les termes, négations, nombres et unités avec la source. Si **Translation failed** apparaît, vérifiez la connexion et utilisez **Retry**. Fermez la fenêtre après lecture.

Le texte sélectionné est envoyé au modèle choisi. Cette opération ne crée ni traduction intégrale enregistrée ni PDF traduit exporté ; utilisez pour cela le parcours ci-dessous. Dans v1.3.5, un PDF de littérature d’une page constituée uniquement d’une image peut fournir une couche OCR. Comparez le texte reconnu à l’image avant de le traduire.

## Préparer le papier et le modèle {/* #prepare-translation */}

1. Obtenez le PDF complet et ouvrez-le à partir de [Bibliothèque](library.md), Lecture, Boîte de réception, une pièce jointe téléchargée ou un fichier sauvegardé. Une référence avec seulement des métadonnées ou un résumé n'est pas un texte complet PDF.
2. agrandir l'aperçu si nécessaire, puis choisir **Full-text translation** dans la barre d'outils PDF.
3. Choisissez **Prepare full text**. Attendez **Full text prepared** avant de commencer une traduction. Inspectez les pages originales si le texte est manquant ou si le PDF est scanné; la préparation ne garantit pas que chaque étiquette ou table de figure a été extraite.
4. Choisissez **Target language**, puis **Translation method** et **Model**. Utilisez un modèle offert comme disponible par le récupérateur.

| Méthode | Que configurer |
| --- | --- |
| **Agent** | un modèle d'agent disponible, ou **Main model** lorsqu'ils sont soutenus. Dans v0.37.1, les modèles d'abonnement Codex ne peuvent pas exécuter cette opération de traduction PDF. Sélectionnez un modèle de traduction compatible sans remplacer le modèle Main de la conversation. |
| **Direct API** | Un modèle API configuré et disponible. L'inscription à l'abonnement ne peut pas être utilisée comme titre de compétence direct API. Voir [configuration du fournisseur](providers.md). |
| **Local model**, lorsqu'il est offert | Installez le modèle à travers les commandes affichées et attendez qu'il soit prêt. La traduction locale exécute un paragraphe à la fois. |

Pour Agent et Direct API, le texte du document et le glossaire sont envoyés au modèle sélectionné. Vérifiez le service choisi avant de traduire du matériel restreint. La capture d'écran montre les commandes de préparation et de modèle; l'abonnement Codex sélectionné rend **Translate document** indisponible.

![Texte complet préparé, avec contrôle de la langue de traduction, des méthodes et des modèles](/img/open-science/v0360/translation-settings.webp)

Le papier photographié est Lang et al., [Catalyseur monoatome thermiquement stable non stabilisé par défaut](https://doi.org/10.1038/s41467-018-08136-3), sous licence [CC PAR 4.0](https://creativecommons.org/licenses/by/4.0/).

## Traduire et reprendre {/* #translate-resume */}

1. Ouvrez **Translation glossary** lorsqu'un terme technique a besoin d'un libellé cohérent. Ajouter un **Source term** et son **Preferred translation** avec **Add term**. Réviser ces termes avant de commencer.
2. Laissez **Advanced → Concurrent translations** à la première sortie par défaut. Plus de demandes simultanées peuvent rencontrer des limites pour les fournisseurs.
3. Choisissez **Translate document**. Surveillez le nombre de paragraphes traduits; un décompte partiel n'est pas un document rempli.
4. Pour interrompre, choisissez **Cancel**. Les paragraphes complétés sont conservés. Utilisez **Continue translation** pour reprendre le travail enregistré, ou **Retry** quand une erreur offre cette action. Lisez l'erreur d'un paragraphe avant d'utiliser **Skip and continue**, ce qui laisse un vide à examiner.
5. Réouvrez le même PDF géré et choisissez son édition en **Saved translations**. Vérifiez **Saved translation parameters** pour confirmer la langue et le modèle. Pour les changer, choisissez **New translation**, plutôt que de mélanger différents paramètres dans une réessayer.

Copies vérifiées de la même PDF partager les éditions sauvegardées dans Littérature, Lecture, Boîte de réception et Espace de travail. La correspondance d'un nom de fichier ou de DOI à lui seul n'établit pas un contenu identique. Ce partage local ne synchronise pas les traductions vers un autre ordinateur.

## Comparer et exporter {/* #compare-export */}

Utilisez **Original**, **Translation** et **Compare** pour inspecter la source et les pages traduites lorsque disponibles. Vérifiez les termes techniques, les négations, les quantités, les unités et les références de chiffres par rapport à l'original. Examiner **Translation issues** et tous les passages qui conservent le texte original; un compte de paragraphe traduit ne garantit pas que chaque passage corresponde à la page rendue.

Choisissez **Export translated PDF**, enregistrez une copie séparée, puis rouvrez-la dans un lecteur PDF. Vérifiez le nombre de pages et plusieurs pages de texte et de figure. Le contenu non traduit reste dans sa langue originale; certains passages conservent le texte original dans le PDF tandis que leurs traductions restent lisibles dans la barre latérale. Gardez l'original disponible pour les citations et l'interprétation scientifique.

| Si vous voyez | Étape suivante |
| --- | --- |
| **Préparez le texte intégral avant de traduire.** | Compléter la préparation et vérifier si les paragraphes admissibles ont été trouvés. |
| **Ce modèle par abonnement ne prend pas en charge la traduction de PDF. Sélectionnez un autre modèle.** | Choisir un modèle de traduction pris en charge; modifier le langage cible ne résoudra pas la compatibilité du modèle. |
| Limite de taux du fournisseur ou indisponibilité temporaire | Attendez, puis réessayez avec les mêmes paramètres enregistrés. Évitez de commencer les éditions dupliquées pour la même interruption. |
| Les progrès ne peuvent pas être sauvés | Réouvrez le PDF pour charger le dernier résultat enregistré avant de continuer. |

Utilisez [Annotations et notes de document PDF](pdf-notes.md) pour enregistrer les questions de lecture. La traduction et l'annotation sont des outils distincts.

## Réessayer la mise en page sans traduire à nouveau {/* #layout-recovery */}

Si le texte traduit est sauvegardé mais que la mise en page de PDF échoue, utilisez la mise en page proposée et exportez à nouveau avant de démarrer **New translation**. La récupération de la mise en page peut réutiliser les traductions sauvegardées sans autre demande de modèle; créer une nouvelle édition ou traduire du texte manquant peut encore faire des requêtes.

 Comparer l'ordre de lecture, les tables, les légendes et le code avec l'original. Dans v1.4.1, un lien non remplaçable, un signet ou une destination est omis comme cible de clic au lieu de remplacer une page traduite entière par la prose originale. Vérifier à la fois le texte traduit et la navigation résiduelle dans le fichier exporté; un lien manquant ne signifie pas que sa traduction environnante est manquante.

## Vérifier la présentation scientifique {/* #scientific-layout */}

Avant d'utiliser une traduction exportée, comparez une figure multi-panneau et une table avec l'original. Conservez les légendes avec leurs panneaux, vérifiez les en-têtes groupés et les étiquettes des rangées, et vérifiez les formules, les superscripts, les symboles et les unités. v0.37.1 améliore ces relations de source et accepte les différences valides de noms de glyphes encastrés pendant la régénération, mais l'original reste la preuve d'une citation ou d'une revendication scientifique. Si une ancienne exportation de contenu perdu, mettre à jour l'application et exporter à nouveau à partir de la traduction enregistrée; conserver l'original et comparer le nouveau fichier.

Dans v1.0.0, **New translation** prépare un nouveau texte source avant de lancer la nouvelle édition. Utilisez-le lorsque vous avez intentionnellement besoin d'une nouvelle extraction ou de différents paramètres de traduction; une réessayer ordinaire conserve les paramètres de l'édition existante. Attendez la préparation de la source et revoyez l'ordre de lecture, les formules et le contenu groupé avant d'exporter. Commencer une nouvelle édition peut faire de nouvelles demandes de modèles.

## Choisissez une mise en page en premier contenu {/* #content-first */}

Avant le début **New translation**, élargir **Advanced** et permettre **Content first** si vous préférez une mise en page de lecture à une colonne. Il est désactivé par défaut et sauvegardé avec cette édition de traduction; ses paramètres sont verrouillés lors de la traduction. Pour modifier la mise en page, créez une nouvelle édition plutôt que de traiter Retry comme un changement de paramètres.

Cette mise en page retransmet le texte du corps traduit et les légendes tout en préservant les images originales, les tableaux, les formules et la bibliographie. Comparer la cartographie source-sortie, puis rouvrir le PDF exporté et inspecter les figures et les légendes. Les numéros de page de sortie peuvent différer de l'original : citer et vérifier les revendications par rapport au PDF source.

### Quand une page ne peut pas être rendue {/* #partial-page-recovery */}

La traduction fixe dans v1.2.0 conserve les pages rendues avec succès quand une autre page échoue. Révision **Translation issues**, identifiez la page touchée et comparez-la à l'original. Garder tout texte non traduit visible en tant que tel; ne pas décrire un PDF partiellement rendu comme une traduction complète. Essayez de nouveau le travail affecté lorsque le lecteur l'offre, puis rouvrez le fichier exporté et vérifiez à nouveau cette page. Une page saine conservée ne vérifie pas sa terminologie ou son interprétation scientifique.

## Revérifier les anciennes exportations de services fixes {/* #native-boundaries */}

v1.3.2 et v1.3.3 améliorent la reconstruction du texte natif autour des ruptures de lignes, des limites des colonnes, des légendes et des formules inline. Ils gardent également le texte traduit de la mention native déplacée, des étiquettes de forme et des graphiques adjacents. Pour une exportation problématique plus ancienne, conservez la traduction originale PDF et sauvegardée, mettez à jour l'application, puis exportez et comparez à nouveau les pages touchées. Si la source extraite elle-même est incomplète, utiliser **New translation** pour la préparation fraîche; cela peut faire de nouvelles demandes de modèle.

Vérifiez l'ordre de lecture des colonnes, des paires de figures/captions, des symboles mathématiques et des références cliquables. Une mise en page réparée ne valide pas la traduction ou l'allégation scientifique sous-jacente.

v1.3.5 améliore la segmentation scientifique et la restitution de la mise en page native, et sépare la vérification de l’aperçu de la génération. Revérifiez les colonnes, légendes et formules précédemment touchées dans le PDF exporté. Une traduction terminée doit toujours être comparée à l’original.
