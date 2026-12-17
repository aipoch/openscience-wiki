---
title: "Configuration pour la première fois"
last_update:
  date: '2026-12-17'
---


# Configuration pour la première fois {/* #first-time-setup */}

Depuis v1.4.0 : **accueil → connexion du fournisseur → confirmation**. Le dossier de données, l’Agent et le Notebook restent facultatifs dans **Advanced options** et peuvent être configurés plus tard.

## Accueil et connexion {/* #welcome */}

1. Attendez la fin de l’animation **Welcome to Open-Science.**, puis choisissez **Next**.
2. Dans **Bring the AI you already use.**, choisissez un fournisseur. Pour Codex, utilisez **Import existing Codex sign-in** ou **Sign in with Open-Science**. Survolez la carte ou donnez-lui le focus pour afficher ses actions. Attendez toute préparation du runtime.
3. Pour une API, choisissez **Have an API key?** et saisissez la clé dans son champ. **Advanced mode** donne accès aux autres fournisseurs. Ne montrez pas les identifiants dans une capture.
4. Une fois la connexion réussie, vérifiez le fournisseur dans **You’re ready to explore.**, puis choisissez **Start exploring**. Vérifiez le modèle principal avant votre [première demande](first-project.md).

Pour un abonnement régional, ouvrez la carte **CodeBuddy** et consultez [Connecter CodeBuddy à la première ouverture](providers.md#codebuddy-welcome).

![Connexion du fournisseur](/img/open-science/v1.4.0/onboarding-connect.webp)

En cas d’échec, corrigez l’erreur affichée et réessayez. Un fournisseur enregistré ou un Agent actif ne prouve pas que l’inférence fonctionne. [Authentification](providers.md).

## Options avancées {/* #1-environment */}

**Advanced options** ouvre **Data location → Agent runtime → Model provider → Notebook runtime**. Les vérifications de l’environnement restent nécessaires, sans constituer la première page du parcours normal. Corrigez le problème de stockage, de coffre système ou de runtime indiqué, puis relancez la vérification. Elle ne teste pas la connexion du modèle.

## Emplacement des données {/* #2-data-location */}

Avec **Browse…**, choisissez un dossier parent stable et vérifiez le chemin géré complet. Les artefacts, Notebooks et environnements y sont stockés ; paramètres et historique restent dans le dossier de configuration. **Continue** conserve le chemin actuel. Un changement demande **Restart to set up your data?** : **Restart** l’applique et reprend la configuration, **Keep default** abandonne le changement. Ne déplacez pas les dossiers internes manuellement. [Stockage](storage.md).

### Adopter un dossier de données existant {/* #adopt-an-existing-data-folder */}

Un dossier reconnu peut être repris sur place, sans déplacer ses fichiers. Vérifiez le chemin avant le redémarrage puis ouvrez des fichiers représentatifs. Les paramètres, la base de conversations et les identifiants d’une autre installation ne sont pas importés.

### Récupérer lorsque l'emplacement ne peut pas être sauvegardé {/* #recover-when-the-location-cannot-be-saved */}

Pour **EACCES: permission denied**, vérifiez le chemin indiqué : le dossier de configuration doit aussi être accessible en écriture. Rétablissez l’accès, réessayez ou choisissez **Use default location instead**. Vérifiez le chemin effectif avant un nouveau déplacement.

## Environnement d'exécution de l'agent {/* #3-agent-runtime */}

L’**Open-Science Agent** intégré est fourni par défaut. Vérifiez **Active** et les contrôles requis, puis **Continue**. **Re-detect** relance les contrôles après correction. Les Agents externes Codex, Claude Agent, OpenCode, CodeBuddy et Pi sont des choix facultatifs ; attendez leur installation ou détection. **Active** ne valide pas la connexion du modèle. [Agents](frameworks.md).

![Agent intégré dans les options avancées](/img/open-science/v1.4.0/onboarding-agent.webp)

## Fournisseur de modèles {/* #4-model-provider */}

Dans **Model provider**, choisissez un fournisseur, renseignez les champs requis et utilisez **Test & continue** ou l’action de connexion proposée. Une connexion existante peut proposer **Continue**. Corrigez les erreurs avant de poursuivre. **Codex subscription** fonctionne avec l’Agent intégré sans imposer le choix de l’Agent Codex séparé.

## Environnement d'exécution Notebook {/* #5-notebook-runtime */}

**Notebook runtime (optional)** permet de préparer Python/R ou de reporter la préparation du Python géré à la première utilisation. Une installation en cours doit finir ou être annulée avant de quitter. **Finish** ouvre la confirmation ; **Start exploring** entre dans l’espace de travail. Préparez les [runtimes](runtimes.md) nécessaires avant d’exécuter du code.

## Liste de contrôle de configuration finale {/* #final-setup-checklist */}

Vérifiez fournisseur, modèle principal, Agent prêt et dossier de données. Pour du code, vérifiez aussi le runtime Notebook. Envoyez une petite demande et inspectez sa sortie réelle ; terminer la configuration ne valide pas un workflow scientifique.

## Changer la configuration plus tard {/* #change-the-setup-later */}

Modifiez ces choix dans **Settings → Model**, **Agent**, **Runtimes** et **Storage**, sans recommencer l’accueil.

## Référence des sources {/* #source-reference */}

[Code de la configuration v1.4.0](https://github.com/aipoch/open-science/blob/v1.4.0/src/renderer/src/pages/onboarding/OnboardingWizard.tsx).

## Vérifier le modèle après Skip {/* #skip-provider */}

**Skip to access free Kilo models.** enregistre Kilo Gateway gratuit et termine la configuration sans tester l’inférence. En cas d’échec, réessayez ou ouvrez **Advanced options**. Avant une demande, vérifiez **Settings → Model → Main model** et sélectionnez votre connexion, par exemple Codex subscription. [Kilo Gateway](providers.md#kilo).
