---
title: "CLI et sortie structurée"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# CLI et sortie structurée {/* #cli-and-structured-output */}

Utilisez `open-science` pour inspecter l'état de l'application, exécuter les tâches, gérer les connecteurs et les identifiants, et exploiter le service local. Commencez avec le lanceur installé et confirmez à quelle instance locale il se connecte.

<PlatformGuide />

**Mise à jour de l'application supprimée:** v1.0.0 n'accepte plus `open-science update`, y compris son formulaire `--json`. Utilisez les contrôles de mise à jour du bureau ou le gestionnaire d'installation/de paquet d'origine. Les codes de sortie 5 et 6 ne font pas partie de la table CLI actuelle. Voir [Directives de mise à niveau](../guides/installation.md#version-compatibility).

## Mise en place depuis un terminal {/* #terminal-setup */}

Installez le lanceur de bureau, utilisez une archive autonome v1.4.5 ou suivez le [npm étapes d'installation](../guides/installation.md#npm-cli). Les archives autonomes regroupent le nœud, le moteur et l'interface utilisateur Web; les étapes d'extraction ci-dessous s'appliquent à ces archives.

1. Choisissez macOS ou Linux arm64/x64, ou Windows x64, correspondant à l'hôte.
2. Extraire l'archive complète dans un emplacement enregistrable. Conserver le lanceur, `backend` et `node-runtime` ensemble; copier seulement le lanceur va casser le démarrage.
3. À partir de ce répertoire, exécutez `./open-science --help` sur macOS/Linux, ou `./open-science.cmd --help` dans PowerShell. Après avoir ajouté ce répertoire à PATH, ouvrez un nouveau terminal et utilisez `open-science` comme ci-dessous.
4. Démarrez le moteur local et vérifiez l'état de préparation. Commencer seul ne configure pas un modèle.

```bash
open-science init
open-science start --no-open
open-science runtime list --json
open-science doctor --json
```

`init` crée le répertoire de configuration sans démarrer l'application. `--profile` alias `--config-root` pour un profil CLI portable. Utiliser le même répertoire de configuration absolue pour les commandes init, start et suivantes; un profil séparé a sa propre configuration. `runtime list` montre la disponibilité, la version et la source externe du framework détectés sans exposer les chemins exécutables.

Optionnel : pour utiliser le temps d'exécution Codex séparé :

```bash
open-science runtime install codex --json
open-science codex login
open-science doctor --json
```

Suivez le flux de connexion. Ces commandes optionnelles préparent ou réparent le temps d'exécution de Codex géré et enregistrent son abonnement; ils n'importent pas les fichiers de connexion externes Codex. L'Agent intégré reste la valeur par défaut de l'installation propre et n'exige pas ce temps d'exécution externe. Pour utiliser un abonnement Codex avec l'Agent intégré, conservez-le sélectionné et configurez l'abonnement dans **Settings → Model**. La configuration existante en conflit est signalée plutôt que remplacée silencieusement.

Si vous utilisez plutôt une clé OpenAI API, utilisez `provider add --type official --vendor openai --model MODEL_ID --api-key-env OPENAI_API_KEY --json`, avec un ID de modèle supporté et la clé déjà fournie par votre environnement de gestion secrète. Pour OpenAlex, utilisez `connector configure literature --openalex-key-env OPENALEX_API_KEY --json`. Préfixez les deux commandes avec `open-science`. Ne jamais mettre la clé elle-même dans les arguments de commande. Une vérification des titres de compétence réussie ne permet pas d'établir qu'une recherche est terminée ou que le quota demeure.

Lire **Prêt**, l'action individuelle **contrôles** et suggère des actions **suivant** de `doctor`. Un rapport peut sortir avec succès alors que `ready` est faux; Si le moteur est absent, le docteur le signale et quitte 3. Complétez la condition préalable rapportée, vérifiez à nouveau, puis [exécuter une tâche](#run-input-and-control-flags) dans le projet prévu.

Pour l'installation de Homebrew ou Linux `.deb`/`.rpm`, suivez le [instructions pour le colis](../guides/installation.md#standalone-cli). Les paquets de distribution Linux fournissent `open-science-cli`; remplacer cette commande dans les exemples de cette page pour éviter de sélectionner un lanceur de bureau différent.

## Points d'entrée {/* #entry-points */}

| Entrée | Besoins | Commande |
| --- | --- | --- |
| Lanceur d'application installé | **Settings → General → Command line tool → Install command** | `open-science --help` |
| Paiement à la source | Dépendances de l'application et du dépôt construits | `node packages/open-science/cli.mjs --help` |
| archive autonome CLI | Correspondance entre le système d'exploitation et l'architecture; préserver le répertoire complet extrait | `./open-science --help` ou `./open-science.cmd --help` |
| npm client / SDK | Node.js 22.13+ et un moteur compatible avec l'exécution; vérifier les exigences du colis avant l'installation | identificateur de l'emballage `@aipoch/open-science` |

Le lanceur installé utilise l'exécution groupée de l'application. Si son répertoire est absent de PATH, suivez les instructions affichées par le panneau Général et ouvrez un nouveau terminal. Ne pas renommer l'exécutable pour correspondre à la marque d'affichage.

<PlatformContent platform="windows">

Après **Install command**, ouvrez une nouvelle fenêtre PowerShell et lancez :

```powershell
Get-Command open-science | Select-Object Name, Source
open-science --help
open-science status --json
```

Vérifiez que **Source** pointe vers le lanceur affiché en général, généralement un `open-science.cmd` sous votre profil utilisateur. La sortie d'aide réussie confirme les lancements. Si l'état renvoie `{"running":false}`, le CLI n'a pas signalé de moteur courant; Cela ne signifie pas que la fenêtre du bureau est fermée. Vérifiez l'instance prévue en utilisant [Mode serveur](server.md) avant de soumettre des tâches ou de télécharger des fichiers.

</PlatformContent>

## Terminer une petite tâche en ligne de commande {/* #complete-a-small-command-line-task */}

<p className="example-label"><strong>Exemple</strong> Enregistrer une note depuis la ligne de commande</p>

1. Installez la commande en utilisant l'entrée ci-dessus. Maintenez un moteur avec un modèle de travail, soit à travers le bureau ou `start --no-open`.
2. Lancez `open-science status --json`, puis `open-science project list --json`. Vérifiez l'instance prévue et copiez un ID de projet retourné.
3. Enregistrer `task.md` avec: **Enregistrer project-note.md contenant une brève note de connexion-vérification. Ne lisez pas d'autres fichiers ou n'utilisez pas le réseau.**
4. Exécutez les commandes sous [Lancer les drapeaux d'entrée et de contrôle](#run-input-and-control-flags). Remplacer chaque détenteur de place seulement après avoir obtenu son ID du résultat précédent.
5. Si l'exécution s'arrête pour obtenir la permission, répondez dans le bureau correspondant ou la conversation authentifiée du navigateur. `--wait` peut se terminer pendant que la tâche se poursuit; inspecter `run status RUN_ID --json` avant de soumettre à nouveau.
6. Sélectionnez l'identifiant d'artefact Markdown retourné, téléchargez-le dans un nouveau nom de fichier local, et ouvrez-le. Une course terminée sans l'artefact demandé nécessite un suivi au cours de cette session. Si l'artefact existe mais que le téléchargement échoue, suivez [récupération de téléchargement d'artefact](./api.md#a-completed-task-whose-file-will-not-download).

Pour les premières tâches du plan, utilisez `--return-on-attention`, inspectez le plan retourné et répondez par l'application ou les commandes du plan ci-dessous. Pour les intégrations JSON, distinguer l'exécution, l'achèvement, l'échec et l'annulation au lieu de traiter chaque réponse HTTP réussie comme une tâche terminée.

## Familles de commandement {/* #command-families */}

| Commande | Arguments / drapeaux | Effet |
| --- | --- | --- |
| `project list` | `--json` | Lire les projets disponibles |
| `project create` | Nom, facultatif `--description`, l'un des `--agent-context` / `--agent-context-file` | Créer un projet |
| `project update` | ID ou nom exact, champs métadonnées/contextes fournis | Modifier uniquement les champs fournis; `--clear-agent-context` clarifie explicitement le contexte |
| `project session-defaults show` | ID du projet ou nom exact | Lecture par défaut pour les nouvelles sessions |
| `project session-defaults update` | Possibilités de projet et de session | Mise à jour par défaut avec protection de l'édition concurrente |
| `run` | `--project`, entrée rapide, optionnelle `--session`, `--wait` | Début ou poursuite du travail |
| `run status` / `run cancel` | Exécuter l'ID | Inspecter ou annuler explicitement une course |
| `session status` | ID de la session | Lire l'état de la session |
| `session config show` | ID de la session | Lecture persistante/efficace configuration et révision |
| `session config update` | Numéro d'identification de session `--revision`, options fournies | Changer les virages futurs lorsque la session peut accepter la mise à jour |
| `settings agent-routing show/update` | Options de routage du cadre et de l'examinateur/sous-agent | Lire ou mettre à jour atomiquement le routage mondial |
| `plan show/approve/reject/revise` | ID de la session; décision nécessite la version exacte artefact et la révision | Lire ou répondre au plan actif |
| `artifacts list` | ID de la session | Lire les artefacts enregistrés |
| `artifacts download` | Identification des artéfacts, `--output` | Enregistrer une copie externe |

Utilisez les identifiants de projet dans les scripts. Le CLI peut résoudre un nom de projet exact unique; Les noms en double sont ambigus. Le routage SDK/HTTP nécessite des identifiants directement. Le contexte du projet accepte jusqu'à 16,000 caractères, et les résultats list/create/update exposent `hasAgentContext` plutôt que l'organisme de contexte privé.

Si `artifacts download` échoue avec HTTP 500, mettez à jour une application plus ancienne et réessayez le même ID d'artefact retourné. Le [Télécharger les étapes de récupération](api.md#a-completed-task-whose-file-will-not-download) distingue une tâche terminée d'un transfert de fichier échoué; n'effectuez pas de nouveau la tâche de recherche uniquement pour obtenir ses résultats existants.

## Gérer les connecteurs et les identifiants {/* #manage-connectors-and-credentials */}

Ces commandes utilisent le moteur de fonctionnement et les paramètres sauvegardés. Confirmez l'instance prévue avant d'éditer. Les écritures personnalisées Connector et les lettres de créance nécessitent une connexion locale authentifiée; pour un serveur, exécutez le CLI sur ce serveur, y compris via SSH.

| Commande | Entrée / résultat |
| --- | --- |
| liste de connecteurs open-science --json | Paramètres sécurisés vues des connecteurs disponibles |
| connecteur open-science afficher CONNECTOR_ID --json | Configuration/état pour un ID retourné |
| connecteur de science ouverte activer CONNECTOR_ID | Définit sa préférence activée |
| connecteur open-science désactiver CONNECTOR_ID | Effacer sa préférence activée |
| connecteur open-science ajouter --json | Lire une nouvelle définition personnalisée de MCP à partir de JSON stdin |
| mise à jour du connecteur open-science CONNECTOR_ID --json | Lire la mise à jour de configuration de JSON stdin |
| connecteur open-science supprimer CONNECTOR_ID | Supprimer une définition personnalisée de MCP |
| test du connecteur à science ouverte CONNECTOR_ID --json | Découvrez les outils à travers une connexion séparée, puis fermez-le |
| liste des titres de compétence en sciences ouvertes --json | Lire les métadonnées de justificatifs sans secrets bruts |
| certificat scientifique ouvert ajouter --json | Lire un nouveau titre de compétence de JSON stdin |
| mise à jour des titres de compétence en science ouverte CREDENTIAL_ID --json | Mettre à jour l'affichageNom et/ou secret de JSON stdin |

<p className="example-label"><strong>Exemple</strong> Soumettre une configuration locale Connector</p>

Soumettez votre fichier de configuration local préparé avec :

~~~bash
open-science connector add --json < connector.json
~~~

| Champ de configuration | Besoins |
| --- | --- |
| nom / affichage nom | Requis pour un nouveau Connector personnalisé; nom/ID rester stable lors des mises à jour |
| Politique des transports | stdio, streamable_http ou sse; également nécessaires pour la mise à jour |
| commande / args | Arguments exécutables locaux et optionnels pour stdio |
| url | Point d'arrivée pour HTTP/SSE |
| envCredentialIds / headerCredentialIds | Noms d'environnement/en-tête de bind pour enregistrer les identifiants de justificatifs |
| oauthCredentialId | Reliure un titre OAuth partagé existant |
| Reliures des titres de compétence délivrés | Préserver les valeurs sauvegardées à la mise à jour; un objet de liaison environnement/en-tête vide efface cette carte |

Seules les définitions personnalisées de MCP peuvent être ajoutées, modifiées ou supprimées. **Enabled** est une préférence de sélection, et non une preuve de connectivité ou une révocation globale de l'accès Specialist.

**essai** n'active pas le Connector ni n'exécute ses outils d'affaires. Il renvoie le succès, outil optionnel et un message; la découverte est limitée à dix secondes et la panne sort non zéro. Les diagnostics en direct de Connector groupés ne sont pas pris en charge. Tester peut rafraîchir les jetons OAuth existants, mais n'effectue pas la première connexion du navigateur.

Crédential écrit accepter les secrets par l'intermédiaire de JSON stdin. Gardez-les hors de la commande arguments et l'historique de shell. Une entrée de jeton utilise displayName, type: jeton et secret; api_key est également pris en charge. Reliure le fichier createdCredential.id retourné au Connector. Les anciens backends sans ces paramètres retournent une erreur plutôt que de revenir aux modifications de fichiers de paramètres directs.

## Lancer les drapeaux d'entrée et de contrôle {/* #run-input-and-control-flags */}

```bash
open-science project list --json
open-science run --project PROJECT_ID --prompt-file ./task.md --wait --json
open-science artifacts list SESSION_ID --json
open-science artifacts download ARTIFACT_ID --output ./result.csv --json
```

Remplacer les détenteurs de place capitalisés par des ID retournés. L'exemple ne nomme pas un Skill inventé ou un fournisseur qui doit exister sur votre installation.

| Drapeau | Contrat |
| --- | --- |
| `--prompt` / `--prompt-file` | Texte en ligne ou fichier UTF-8; stdin peut fournir une prompte en cas d'omission |
| `--session` | Poursuivre la session spécifiée |
| `--cwd` | répertoire de travail externe; CLI résout un chemin relatif, le serveur canonique et le valide |
| `--approval-profile` | `ask`, `auto`, `full`; par défaut `ask` |
| `--provider` + `--model` / `--provider-default-model` | Sélectionnez un fournisseur configuré et un modèle par défaut explicite ou appartenant au fournisseur |
| `--reasoning-effort` | Listes d'aide CLI `default`, `low`, `medium`, `high`, `xhigh`, `max`; Les choix du modèle d'assurance-chômage peuvent différer |
| `--skill` | ID Skill installé répétable; n'installe pas de Skill manquant |
| `--plan-first` | Exiger une réponse du plan avant l'exécution |
| `--auto-review` / `--no-auto-review` | Définir la session examen automatique |
| `--memory` / `--no-memory` | Définir la mémoire de session; mutuellement exclusifs |
| `--specialist` | Reliure une nouvelle session par UUID ou nom de profil stable; présentation le nom de l'affichage n'est pas un identifiant de routage |
| `--delegation allow/deny` | Contrôler l'admission de nouveaux travaux délégués; nier n'annule pas les enfants existants |
| `--compute-host` | IDs d'hôte configurés répétables; sélectionne les cibles d'exécution, ne configure pas SSH |
| `--enable-compute-host` / `--clear-compute-hosts` | Contrôles d'accès/de défaut de nouvelle session; les modifications d'accès de session existantes utilisent la mise à jour de configuration |

Un `cwd` externe reste propriété de l'appelant. La réutilisation de `--session` avec `--cwd` nécessite le même répertoire canonique; la demande de run ne déplace pas la session. L'abandon d'une option hôte préserve la sélection existante; utiliser l'opération de compensation explicite lorsque cela est prévu.

## En attente, attention et annulation {/* #waiting-attention-and-cancellation */}

| Option/état | Résultat |
| --- | --- |
| Sans `--wait` | Retour après l'admission à la course; conservation `id` et `sessionId` à voter plus tard |
| `--wait` | Attendez l'état d'exécution du terminal |
| `--wait --return-on-attention` | Retourner également lorsque l'approbation du plan structuré est nécessaire; les invites de permission ne sont pas la même condition d'attention |
| `--timeout-ms` | Arrêter l'attente du client après la date limite; l'exécution du serveur continue |
| `--cancel-on-timeout` | annuler explicitement après un délai; la commande signale toujours le délai |
| `run cancel RUN_ID` | Attendre l'annulation/la finalisation; préserver les artefacts déjà finalisés |

Pour l'approbation du plan, d'abord lire `plan show`, puis fournir `--artifact-version` et `--revision`. Une décision concernant un plan en suspens ne doit pas s'appliquer à un plan plus récent. Les mises à jour de configuration de session nécessitent également la révision retournée par `session config show`; Les mises à jour stale retournent `session_revision_conflict`. Le travail actif root-agent, subagent ou Notebook peut bloquer une mise à jour avec `session_busy`.

## Codes de sortie et de sortie structurés {/* #structured-output-and-exit-codes */}

`--json` émet un résultat. `--jsonl` est disponible avec les événements de flux `run --wait`, et se termine par un résultat d'exécution. Ne combinez pas les deux. Les erreurs sont structurées sur stderr sur demande; analysez le `error.code`, pas seulement le code de sortie du processus.

La réponse ci-après a été reproduite localement :

```json
{"error":{"code":"invalid_cli_usage","message":"Use only one of --json or --jsonl."},"exitCode":2}
```

| Code de sortie | Signification |
| ---: | --- |
| 0 | Le commandement a réussi; inspecter l'état d'exécution/d'attention retourné, le cas échéant |
| 1 | Défaillance générale/course, délai d'exécution, conflit ou état de fonctionnement sans service de fonctionnement |
| 2 | Utilisation non valide de CLI |
| 3 | démon local non disponible |
| 4 | Projet/exécution/session/artefact/Specialist non trouvé |

JSONL peut inclure `run.progress` et `stream.resync-required`. Si le replay n'est pas disponible après la reconnection, relisez l'état d'exécution faisant autorité; ne présumez pas que le flux d'événements est une histoire permanente. Les commandes du cycle de vie ont des restrictions de drapeau distinctes décrites dans [Service sans tête](./server.md).

[Mise en œuvre de CLI](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/cli.mjs), [guide de commande en amont](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

Référence technique: [Contrat CLI](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

## Courses sans surveillance {/* #unattended-runs */}

Ajouter `--permission-prompts none` à `run` pour diminuer les interactions humaines non résolues au lieu d'attendre indéfiniment. Le profil d'approbation sélectionné et les subventions mémorisées continuent de s'appliquer; Les demandes de permission restantes sont refusées, les questions des utilisateurs sont refusées et les plans exigeant un examen humain sont rejetés. Cela n'approuve pas toutes les actions.

```bash
open-science run --project "Sequence and PDF Research" \
  --prompt "Summarize the existing public-data result. Do not request user input." \
  --approval-profile ask --permission-prompts none --wait --jsonl
```

L'option ne s'applique qu'à cette invocation et n'est pas sauvegardée comme préférence de session. Il ne peut pas être combiné avec `--plan-first`. Inspectez le statut final et l'erreur : éviter une attente humaine ne garantit pas l'achèvement de la tâche. Le client vérifie la capacité de l'hôte `permission-prompts-none`; Mettre à jour le client et l'application correspondants si un hôte plus ancien retourne `unsupported_capability`.

## Pistes de lanceurs Windows {/* #windows-launcher-paths */}

Depuis v1.3.5, l’installateur Windows installe aussi le lanceur `open-science`, même en mode silencieux. Dans une nouvelle fenêtre PowerShell, exécutez `Get-Command open-science`, puis `open-science --help`. Si la commande manque ou pointe vers une ancienne installation, utilisez **Settings → General → Command line tool → Install command** et les indications PATH affichées. Vérifiez séparément le backend et le modèle avant de soumettre du travail.

## Inspecter le CLI installé sans commencer un service {/* #local-information */}

```bash
open-science version --json
open-science help run
open-science paths --json
open-science paths --profile /ABSOLUTE/PATH/TO/PROFILE --json
```

Ces commandes fonctionnent sans backend courant. `version` rapporte l'installation invoquée, et non la version d'un service connecté. `paths` Rapports `cliPath`, `nodePath`, `startupConfigRoot` et `discoveryConfigRoots`; elle n'identifie pas un service actif ni le répertoire de données de recherche. Un profil explicite sélectionne l'emplacement de démarrage/découverte sans le créer. Les chemins peuvent révéler des noms d'utilisateur locaux, alors examinez la sortie avant de la partager.

## Connectez un client externe MCP {/* #external-mcp */}

Configurer trois entrées **stdio** locales contre le même profil : **core** pour la configuration et la livraison, **research** pour les projets, les sessions, les runs et les décisions, et **literature** pour les opérations de bibliothèque. Dans v1.4.1, l'initialisation enregistre le profil sans démarrer de backend. Remplacer les chemins exécutables et de profil dans chaque entrée :

```json
{
  "mcpServers": {
    "open-science-core": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "core",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-research": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "research",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-literature": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "literature",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    }
  }
}
```

 Après initialisation, appel**get_service_status**. Si le profil prévu n'a pas de service en cours d'exécution et que vous voulez le démarrer, appelez**start_service** explicitement. Un service nouvellement lancé utilise par défaut un port attribué par OS; un service existant conserve son port. Le guide d'agent local et le catalogue des capacités restent disponibles pendant que le moteur est arrêté.MCPclient n'arrête pas un service que vous avez explicitement commencé; arrêtez-le délibérément après la fin du travail.

Laissez le client découvrir les outils. Consultez **list_capabilities**, **describe_capability** et **get_agent_guide** ou `openscience://agent/guide` avant un parcours. Utilisez les ID de ressources retournés plutôt que des noms supposés. Les commandes CLI équivalentes sont :

```bash
open-science tools list --json
open-science tools list setup --check-service --profile /absolute/path/to/profile --json
open-science tools describe doctor --json
open-science tools call get_agent_guide --json
```

`tools list` et `tools describe` consultent le catalogue ; `--check-service` sonde le service existant sans le démarrer. `tools call` accepte un objet JSON sur l’entrée standard et peut effectuer une écriture si la capacité l’autorise. Avant de réessayer, consultez le reçu initial et l’état du Run. Annuler la requête du client n’annule pas un Run accepté : utilisez **cancel_run**. Ces connexions sont des services stdio locaux, pas des URL MCP distantes.

Le client agit en vertu des autorisations existantes du profil. Il peut créer des projets persistants, modifier la configuration et commencer à travailler qui écrit des fichiers ou supporte des coûts de modèle. Les approbations peuvent encore nécessiter une action en Open-Science. Inspectez l'état actuel après un délai avant de répéter une écriture. Fermer le client ou annuler sa demande n'annule pas la recherche acceptée : utilisez **cancel_run** explicitement. Voir le [outil officiel MCP et référence de permission](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md#external-agents-through-mcp).

Pour les commandes de paquets, suivez [Importation et exportation de CLI](../guides/research-packages.md#local-package-transfer).

### Ouvrir une page dans le navigateur intégré de l’hôte {/* #builtin-browser */}

Dans Codex Desktop ou Doubao Work, utilisez `open_in_builtin_browser` de Core MCP. Les exemples ouvrent l’accueil, les modèles, les environnements Notebook et une session du projet. Envoyez un objet par appel et remplacez les deux ID du dernier exemple.

- `{}`
- `{"section":"model"}`
- `{"section":"notebook"}`
- `{"projectId":"<id>","sessionId":"<id>"}`

`host_open_required` attend l’ouverture par l’hôte. Le lien à usage unique donne accès à cette instance locale et expire en 60 secondes. Transmettez-le directement sans journaliser, précharger ni partager. Vérifiez l’onglet. Sans navigateur intégré, utilisez `open_setup` ou `open_session` dans le navigateur système.

### Films de recherche {/* #session-film */}

[Gérer un film de recherche dans le terminal](../guides/research-films.md#film-cli) · [SDK / MCP](api.md#film-api)

### Récupération du paquet CLI {/* #mcp-installation-recovery */}

Si MCP sort avec `Cannot find package '@modelcontextprotocol/sdk'`, ou si le CLI signale `Missing @aipoch/open-science-<platform>`, réparez le client et son paquet plateforme. Installez la version courante correspondante avec des dépendances optionnelles incluses :

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
```

Pour `startup_unconfirmed`, inspectez `open-science status --config-root /absolute/path/to/profile --json`, puis exécutez `open-science start --no-open --config-root /absolute/path/to/profile` pour lire l'erreur de démarrage réelle. Si le port est déjà occupé, vérifiez quel profil le possède avant d'arrêter quoi que ce soit. Réessayer **list_projects** après avoir résolu la cause signalée. La découverte d'outils à elle seule ne confirme pas un moteur de travail.

## Gardez un service en marche pour l'automatisation {/* #persistent-service */}

Utilisation `open-science start --no-open --json` sur le profil voulu avant de quitter le bureau si le travail CLI, navigateur ou SDK doit continuer. Depuis v1.0.6, cela active une seule exécution persistante ; les appels répétés ne la cumulent pas. La commande simple `stop` désactive cette exécution persistante, mais le service continue tant qu’une App est connectée. Consultez les [Résultats du cycle de vie](server.md#lifecycle-commands) avant de traiter une commande stop réussie comme un service stop.

## Travailler avec la bibliothèque de littérature {/* #literature-library */}

Utilisez le CLI contre le même profil d'exécution que l'application de bureau. `literature search` recherche des références déjà dans cette bibliothèque; il ne s'agit pas d'une requête en ligne sur papier-découverte.

```bash
open-science literature search "single-atom catalyst" --limit 20 --json
open-science literature show <item-id> --json
open-science literature styles
open-science literature format <item-id> --style apa --locale en-US
open-science literature lookup 10.1038/s41467-018-08136-3 --json
```

`lookup` contacte les sources de métadonnées; il n'importe pas un enregistrement ou ne télécharge pas son PDF. Utilisation `literature add <identifier>` pour enregistrer une référence résolue. Pour les fichiers bibliographiques, prévisualiser avant de commettre :

```bash
open-science literature import ./references.bib --json
open-science literature import ./references.bib --commit --duplicates reuse --json
open-science literature link <item-id> --project "My project"
open-science literature status read <item-id>
```

Sans **--engagement**, `import` Seulement des aperçus. Les fichiers pris en charge comprennent BibTeX, RIS et NBIB. Les politiques en double `reuse`, `separate` et `fill-missing`. `link` associe une référence existante à un projet; il ne copie pas son PDF. Si une importation enregistre des références mais que la liaison de projet échoue, utilisez les ID retournés pour réessayer la liaison au lieu d'importer à nouveau.

Utilisation `literature collection create`, `collection add` et `collection remove` pour organiser les dossiers. `literature trash` déplace les références à la corbeille; `literature restore` les récupère. Vérifiez les identifiants sélectionnés avant d'écrire. Les outils de bibliothèque de lecture/écriture sont également exposés à travers [MCP](#external-mcp); leurs permissions et schémas d'entrée s'appliquent toujours.

## Agent par défaut dans une installation propre {/* #default-agent */}

v1.3.3 démarre une installation CLI propre avec l'agent Open-Science intégré. Initialiser le profil, démarrer le service et inspecter **Settings → Agent** dans son espace de travail web local; un agent externe SDK est facultatif. Connectez un modèle avant d'exécuter une tâche. Les choix d'exécution configurés existants restent séparés de cette installation propre par défaut. [Choix des agents](../guides/frameworks.md#default-runtime).
## Tracez un Agent Run intégré {/* #otel-traces */}

Configurez le [Récepteur OTLP et détails de capture](diagnostics.md#agent-tracing) du moteur, puis optez explicitement pour un Run:

```bash
open-science run --project <project-id> --prompt-file ./task.md --otel-traces --wait
```

`--otel-traces` fonctionne aussi avec `--session <session-id>`. Il active le traçage pour ce Run même si le réglage du projet est désactivé, sans modifier les préférences enregistrées du projet ou de la session. Sans ce paramètre, le réglage du projet au moment du lancement s’applique.

L’hôte doit prendre en charge `run-otel-traces`, utiliser l’Agent intégré et disposer d’une configuration d’exportation valide. Un framework externe ou une configuration de réception absente fait échouer la préparation du Run. Après le lancement, un échec d’envoi est signalé dans les diagnostics de transfert, tandis que le Run peut continuer. Vérifiez la réception séparément du résultat du Run.

## Inspecter la surface de contrôle locale élargie {/* #local-controls */}

 Utilisez **list_capabilities**, puis **describe_capability** pour les arguments exacts de votre version installée. v1.4.1 couvre l'historique de l'ouverture et de la branche de session, les fichiers de projet et les téléchargements en version, Notebook exécute et les pages de sortie délimitées, la configuration du fournisseur et la gestion SSH-host.

Pour un handoff `.science`, suivez [importation → inspecter → fourche autorisée](../guides/research-packages.md#cli-package-transfer). Pour un changement d'installation, lancez le [ mise à niveau avant le vol](server.md#guarded-upgrade) avant d'arrêter quoi que ce soit. Les mots de passe SSH appartiennent à l'invite locale cachée offerte par le handoff d'identification, pas dans le chat, les arguments de commande ou les journaux.
