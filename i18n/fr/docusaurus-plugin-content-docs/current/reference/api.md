---
title: "Tâche SDK et locale API"
last_update:
  date: '2026-12-17'
---

# Tâche SDK et locale API {/* #task-sdk-and-local-api */}

Le client `@aipoch/open-science` Node.js se connecte à un service d'application local authentifié pour gérer les tâches, les sessions, les connecteurs et les identifiants partagés. Les méthodes publiques SDK sont séparées des appels de précharge Electron et des API internes `host` de l'agent.

<span id="connect-and-select-real-ids" />

## Connectez-vous, exécutez une tâche et téléchargez sa sortie {/* #connect-run-a-task-and-download-its-output */}

<p className="example-label"><strong>Exemple</strong> Enregistrer et télécharger une note de vérification de connexion</p>

Utiliser Node.js **22.13 ou plus tard**. Démarrer un moteur compatible via le bureau ou [CLI](server.md), terminer la configuration du modèle et le maintenir en marche. Dans un dossier de travail vide, installez le SDK publié :

```bash
npm init -y
npm install @aipoch/open-science@1.0.2
```

Enregistrer ce qui suit sous `connection-check.mjs`. Exécutez `node connection-check.mjs` pour lister les ID de projet, puis `node connection-check.mjs PROJECT_ID` avec un ID retourné. La première invocation s'arrête délibérément après l'inscription des projets; la seconde crée une petite tâche.

```js
import {connectToOpenScience} from '@aipoch/open-science';
import {writeFile} from 'node:fs/promises';

const client = await connectToOpenScience();
const projects = await client.listProjects();
const projectId = process.argv[2];
if (!projects.some((project) => project.id === projectId)) {
  console.table(projects.map(({id, name}) => ({id, name})));
  console.log('Run again with a project ID from this list. Create a project in the app if the list is empty.');
  process.exit(projectId ? 1 : 0);
}
const run = await client.startRun({
  project: projectId,
  prompt: 'Save a short Markdown file named project-note.md explaining that this is a connection check. Do not read project inputs or use the network.',
  permissionProfile: 'ask',
});
console.log('Run:', run.id, 'Session:', run.sessionId);
const result = await client.waitForRun(run.id, {timeoutMs: 120000});
console.log(result.status, result.output ?? result.error ?? '');
if (result.status !== 'completed') {
  throw new Error('Inspect the run in the application before continuing.');
}
const artifacts = await client.listArtifacts(run.sessionId);
console.table(artifacts.map(({id, name, path}) => ({id, name, path})));
const artifact = artifacts.find((item) =>
  item.name === 'project-note.md' || item.path.endsWith('/project-note.md'));
if (!artifact) throw new Error('No matching saved artifact; inspect the response.');
const response = await client.downloadArtifact(artifact.id);
await writeFile('project-note.download.md', new Uint8Array(await response.arrayBuffer()));
console.log('Saved project-note.download.md; open and check its contents.');
```

Gardez le bureau correspondant ou la session du navigateur authentifié accessible. Répondez-y si **Ask for approval** arrête la tâche. Un délai d'attente arrête le sondage auprès des clients; il n'annule pas la course. Inspectez l'ID imprimé avec `getRun`, continuez à attendre après avoir résolu la requête, ou appelez `cancelRun` lorsque vous avez l'intention de l'arrêter. Le téléchargement ne réussit que lorsqu'il existe un artefact enregistré correspondant; ouvrir le Markdown téléchargé pour terminer le contrôle.

Ce programme démontre le contrat public API. Il ne suppose pas qu'un modèle enregistrera toujours le fichier demandé. Utiliser le SDK d'un paquet source ou d'une version correspondante; confirmer ses exigences de plate-forme et Node avant l'installation.

### Une tâche terminée dont le fichier ne sera pas téléchargé {/* #a-completed-task-whose-file-will-not-download */}

Une cause de cette erreur – l'identité de version d'artefact perdue dans les dossiers de tâches terminés – a été corrigée dans le [télécharger la mise à jour](../changelog/v0.29.0.md). Sur une ancienne application, mettre à jour avant de réessayer le même fichier enregistré. D'autres causes HTTP 500 nécessitent toujours un diagnostic.

L'achèvement des tâches et le téléchargement des artefacts sont des vérifications distinctes. Si `downloadArtifact` retourne HTTP **500** / `internal_error`, appelez `getRun` et `listArtifacts` pour confirmer l'état de la tâche et conserver l'identifiant exact de l'artefact retourné. Ne recommencez pas la même tâche de recherche juste pour reessayer un téléchargement.

Ouvrez l'artefact dans l'application et vérifiez si son contenu est disponible. Un aperçu de travail n'établit pas que le téléchargement SDK a réussi. Inclure l'identifiant d'exécution, l'identifiant d'artefact et l'erreur de téléchargement dans un [rapport de diagnostic](../guides/troubleshooting.md); omettre les jetons d'authentification. La même défaillance peut affecter la commande `artifacts download` de CLI.

## Inspecter la préparation et préparer Codex {/* #runtime-api */}

| Méthode SDK | Ressources de HTTP | Objet |
| --- | --- | --- |
| `doctor()` | `GET /api/v1/doctor` | Inspecter l'état de préparation et les prochaines actions. |
| `listRuntimes()` | `GET /api/v1/runtimes` | Lister le cadre, l'état, la version optionnelle et la source gérée/externe. |
| `bootstrap({action: "status"})` | `POST /api/v1/bootstrap` | Inspectez l'état de configuration de la première sortie. |
| `bootstrap({action: "runtime"})` | `POST /api/v1/bootstrap` | Préparer ou réparer le temps d'exécution de Codex géré par le flux de bootstrap pris en charge. |
| `installCli()` | `POST /api/v1/cli/install` | Installation de lanceur de bureau natif; non supporté par un moteur autonome Node. Utilisez le bureau Général ou le lanceur d'archives. |

Les mutations d'installation nécessitent le service local authentifié. Vérifiez le code d'erreur et `ok` retourné; les conflits de configuration doivent être résolus avant de réessayer. Un délai imparti par le client n'établit pas qu'une installation acceptée a été annulée. Revérifier l'état de préparation avant de démarrer une autre installation. Pour l'accès à l'abonnement ou l'entrée nominative-environnement-variable, utilisez le [débit de configuration du terminal](cli.md#terminal-setup).

## Méthodes et ressources HTTP {/* #methods-and-http-resources */}

| Méthode SDK | Ressources de HTTP | Objet |
| --- | --- | --- |
| `listProjects`, `createProject` | GET/POST `/api/v1/projects` | Lire/créer des projets |
| `updateProject` | PATCH `/api/v1/projects/:id` | Mettre à jour les métadonnées/contextes du projet |
| `getProjectSessionDefaults`, `updateProjectSessionDefaults` | GET/PATCH `/api/v1/projects/:id/session-defaults` | Par défaut pour les sessions nouvellement créées |
| `listSessions` | Allez. `/api/v1/sessions?project=ID` | Lire les résumés des séances |
| `getSession` | Allez. `/api/v1/sessions/:id` | Lire une session |
| `getSessionConfiguration`, `updateSessionConfiguration` | GET/PATCH `/api/v1/sessions/:id/config` | Configuration de la session de lecture/mise à jour |
| `getAgentRouting`, `updateAgentRouting` | GET/PATCH `/api/v1/settings/agent-routing` | Cadre mondial/examinateur/parrainage des sous-agents |
| `getSessionPlan` | Allez. `/api/v1/sessions/:id/plan` | Lire l'état du plan actif |
| `respondSessionPlan` | POSTE `/api/v1/sessions/:id/plan/respond` | Répondre à la décision/version/révision exacte |
| `startRun` | POSTE `/api/v1/runs` | Admettre une course |
| `getRun`, `cancelRun` | Allez. `/api/v1/runs/:id`, POSTE `/api/v1/runs/:id/cancel` | Inspecter/annuler l'exécution |
| `listArtifacts` | Allez. `/api/v1/sessions/:id/artifacts` | Lire les descripteurs de sortie gérés |
| `downloadArtifact` | Réponse au téléchargement d'Artifact | Streamer une sortie sauvegardée; consommer le corps de réponse retourné |
| `waitForRun` | SDK vote sur l'état d'exécution | Attendez avec les options d'annulation/deadline |
| `events` | itérateur d'événement SDK | Observer l'activité ordonnée et reconnecter/resync signaux |

[Définitions de la méthode et itinéraires exacts](https://github.com/aipoch/open-science/blob/v0.26.0/packages/open-science/index.mjs) est la recherche autorisée pour les signatures de demande. Le tableau n'est pas autorisé à appeler des paramètres électroniques/internes arbitraires.

### Méthodes de gestion Connector {/* #connector-management-methods */}

| Méthode SDK | Ressources de HTTP |
| --- | --- |
| listConnecteurs() | GET /api/v1/connecteurs |
| getConnector(id) | GET /api/v1/connecteurs/:id |
| setConnectorEnabled(id, activé) | PUT /api/v1/connecteurs/:id/faciled |
| addConnector(demande) | POST /api/v1/connecteurs |
| updateConnector(id, requête) | PATCH /api/v1/connecteurs/:id |
| supprimerConnecteur(id) | DELETE /api/v1/connecteurs/:id |
| testConnecteur(id) | POST /api/v1/connecteurs/:id/test |
| listeCrédits() | GET /api/v1/crédentielles |
| createCredential(request) | POST/api/v1/crédentiels |
| updateCredential(id, requête) | PATCH /api/v1/crédentiels/:id |

Les méthodes acceptent les options de requête comme argument final. Utiliser les identifiants stables retournés. Seules les définitions personnalisées de MCP prennent en charge la création/modifier/supprimer; les mises à jour nécessitent le transport et préservent les liaisons de justificatifs omises. Lire les types exacts de requête avant de construire une mutation.

<p className="example-label"><strong>Exemple</strong> Tester un Connector configuré</p>

~~~js
const connectors = await client.listConnectors();
console.log(connectors);
// Use an actual returned custom Connector ID:
const result = await client.testConnector(connectorId);
console.log(result.success, result.toolCount, result.message);
~~~

`testConnector` ouvre une connexion isolée, découvre les outils et la ferme. Il n'invoque pas d'outil de recherche, active le Connector ou lance la première connexion OAuth. Les modifications personnalisées de MCP/crédentielles nécessitent une authentification locale; Les métadonnées de niveau omettent les secrets bruts.

## Identité de l'exécution et de la configuration {/* #run-and-configuration-identity */}

<p className="example-label"><strong>Exemple</strong> Commencez une tâche qui s'arrête pour l'approbation du plan</p>

```js
const run = await client.startRun({
  project: projectId, // a returned ID
  prompt: 'Inspect the available project inputs and propose an analysis plan.',
  permissionProfile: 'ask',
  turnIntent: 'plan-first',
});
const state = await client.waitForRun(run.id, {
  timeoutMs: 120000,
  returnOnAttention: true,
});
console.log(state);
```

Un plan d'attente peut renvoyer un objet toujours en cours d'exécution avec `attention.kind === 'plan-approval'`. Lisez le plan actif et sa version/révision avant de répondre. Pour examiner visuellement, ouvrir la séance imprimée dans la demande, approuver ou réviser le plan, puis reprendre `waitForRun(run.id)`. Pour les décisions API uniquement, utilisez `getSessionPlan` et `respondSessionPlan` avec cette version/révision exacte; Voir [commandes de plan](cli.md). Une invitation de permission ordinaire ne devient pas le même état d'attention structuré.

| Entrée/état | Règle |
| --- | --- |
| `cwd` | Si elle est fournie par SDK/HTTP, elle doit être absolue; le serveur canonicalise et vérifie un répertoire lisible/écrit existant |
| Existante `sessionId` + `cwd` | Doit être résolu dans le répertoire enregistré de cette session |
| Omis `cwd` | Utiliser un espace de travail géré par l'application |
| Espace de travail externe | Reste propriétaire de l'appelant et n'est pas supprimé par l'application |
| Configuration de la session écrire | Utilisations `expectedRevision`; rejeter l'impasse écrit |
| Écrire un projet par défaut | Utilisations `expectedUpdatedAt` Plus `patch`; rejeter les modifications simultanées |
| Préséance de la nouvelle session | Demande explicite d'exécution → par défaut du projet → paramètres de l'application → par défaut du fournisseur |
| Par défaut du projet modifié | Influencer les nouvelles sessions; ne pas réécrire les sessions existantes |

Lisez la configuration avant de l'éditer. Un changement de fournisseur, de modèle ou d'effort est une configuration composée, et les ressources référencées doivent être disponibles pour le cadre sélectionné. Préserver les paramètres omis à moins de les effacer délibérément.

## Délais et réessayer l'identité {/* #deadlines-and-retry-identity */}

Le client demande la date limite par défaut à 30 secondes et reste actif tout en consommant le corps de réponse. Définissez `requestTimeoutMs` à la configuration connection/client, ou `{signal, timeoutMs}` dans l'argument des options finales d'une méthode prise en charge. `downloadArtifact` conserve sa date limite pendant que le corps renvoyé flux.

`waitForRun` a son propre délai global et son propre signal, appliqué aux demandes de vote et aux retards. Un délai d'attente n'annule pas le fonctionnement du serveur. Appelez `cancelRun(run.id)` explicitement lorsque l'annulation est prévue et attendez la finalisation avant de traiter les artefacts comme réglé.

Pour créer un projet sans danger et exécuter l'admission, passez un `idempotencyKey` dans l'argument des options finales et réutiliser la même clé avec le même corps. Replay est limité et process-local, conservé jusqu'à 24 heures pendant que le démon reste en cours d'exécution. Les corps modifiés retournent `idempotency_conflict`; un registre replay épuisé peut renvoyer `idempotency_unavailable`. Un redémarrage d'un démon n'est pas une garantie durable de redémarrage croisé.

## Limites des flux d'événements {/* #event-stream-boundaries */}

Inscrivez-vous et attendez `events.ready` avant de commencer à travailler si vous avez besoin des premiers événements. L'itérateur porte des identificateurs de séquence et d'exécution/session/projet. `run.progress` comprend des phases neutres pour le fournisseur et des mises à jour de dix secondes avant la première sortie visible pour le fournisseur; la préparation de la session avant l'enregistrement est en dehors de ce flux.

| Signal | Interprétation | Réponse |
| --- | --- | --- |
| `events.ready` rejet | La connexion a échoué avant la vie utilisable | Reconnecter après avoir résolu la cause |
| Temps mort par défaut de 30-seconde | Aucun événement/contrôle du rythme cardiaque n'est arrivé | Vérifier la connexion; ce n'est pas un délai d'exécution modèle |
| `event_stream_invalid_message` | Cadre d'événement déformé | Arrêtez de consommer ce flux et rétablissez l'état |
| `event_stream_overflow` | L'arriéré des consommateurs dépasse les événements 1,024 | Poignez la contre-pression et relisez l'état faisant autorité |
| `stream.resync-required` | Rejouer le suffixe expiré ou le flux modifié | Saisissez le courant Exécuter/Session via HTTP |

Les battements cardiaques de connexion sont des cadres de contrôle et ne sont pas produits comme des événements de recherche ordinaires. Reconnecter le replay est limité et appartient au processus actuel. Persistez les ID d'artefact et l'état final requis par votre propre intégration.

[Source SDK](https://github.com/aipoch/open-science/blob/v0.26.0/packages/open-science/index.mjs), [Billets de contrat SDK](https://github.com/aipoch/open-science/blob/v0.26.0/packages/open-science/README.md). Voir [CLI](./cli.md) pour l'automatisation de shell et [Service sans tête](./server.md) pour la découverte/cycle de vie.

Sources: [Signatures](https://github.com/aipoch/open-science/blob/v0.27.0/packages/open-science/index.d.ts), [itinéraires](https://github.com/aipoch/open-science/blob/v0.27.0/packages/open-science/index.mjs). Voir [Champs de gestion CLI](cli.md#manage-connectors-and-credentials) pour les limites de configuration et de diagnostic.

## Films de recherche {/* #film-api */}

Pour les [films](../guides/research-films.md#film-cli), réutilisez les valeurs **projectId**, **sessionId**, **branchId** et **mode** reçues. Pour annuler via le SDK ou MCP, passez **progress.startedAt** comme **expectedStartedAt**. Exportez le **filmId** choisi avec **format** égal à **html** ou **mp4**.

| CLI | SDK | MCP | HTTP |
| --- | --- | --- | --- |
| `generate` | `generateSessionFilm` | `generate_session_film` | `POST /api/v1/sessions/:id/film/generate` |
| `status` | `getSessionFilm` | `get_session_film` | `POST /api/v1/sessions/:id/film/status` |
| `cancel` | `cancelSessionFilm` | `cancel_session_film` | `POST /api/v1/sessions/:id/film/cancel` |
| `export` | `exportSessionFilm` | `export_session_film` | `POST /api/v1/sessions/:id/film/export` |

## Tâches non surveillées {/* #unattended-runs */}

Définir `permissionPrompts: 'none'` dans l'entrée `startRun`, correspondant à CLI `--permission-prompts none`. Gardez un `permissionProfile` approprié : cette option décline les interactions humaines non résolues et n'étend pas les permissions. Ne le combinez pas avec `planFirst: true`.

L'hôte doit déclarer la capacité `permission-prompts-none`; Sinon, le client signale `unsupported_capability` avant de créer l'exécution. Cette politique ne s'applique qu'à l'invocation actuelle. Gérez l'état réel et l'erreur de l'exécution comme d'habitude. Voir [des essais CLI sans surveillance](cli.md#unattended-runs).

## Compatibilité des interfaces publiques en 1.x {/* #public-compatibility */}

Le [politique de compatibilité](https://github.com/aipoch/open-science/blob/v1.0.0/docs/compatibility.md) couvre les exportations/types de racines publiques de SDK et les demandes de tâches, les réponses et les événements documentés. Il ne rend pas arbitraires les routes locales HTTP, les importations internes ou les API publiques Electron IPC. Parse les codes d'erreur documentés, tolérer les champs d'objets inconnus et éviter de correspondre à la prose diagnostique. L'application, les versions des paquets publiés de façon indépendante et des schémas de recherche-emballage sont distinctes.

## Durée d'exécution intégrée à la première utilisation {/* #builtin-default */}

Dans v1.3.3, une installation SDK/backend propre par défaut de nouveaux projets et de nouvelles sessions pour l'agent Open-Science intégré. Absence d'option externe Agent SDKs n'empêche plus le démarrage du service. L'authentification du modèle et les capacités du modèle sélectionné sont toujours nécessaires pour une exécution; la disponibilité du service ne vérifie pas à elle seule l'inférence ou l'exécution de l'outil. Installez un temps d'exécution externe seulement lors de la sélection. Voir [Configuration de CLI](cli.md#terminal-setup) et [Paramètres de l’agent](../guides/frameworks.md#default-runtime).
## Trace un Exécuter à travers le SDK {/* #otel-traces */}

Ajoutez `otelTraces: true` à la requête Run transmise à `submitRun(requestId, request)` ou `startRun(request, {requestId})`. Cela active explicitement le traçage pour ce Run, même si le réglage du projet est désactivé, sans modifier les préférences enregistrées du projet ou de la session. Si ce champ est omis, le réglage du projet au moment du lancement s’applique.

Vérifiez que l’hôte prend en charge `run-otel-traces`, choisissez l’Agent intégré et configurez d’abord le [récepteur et les paramètres de capture](diagnostics.md#agent-tracing). Une configuration invalide empêche la préparation du Run ; un échec d’envoi asynchrone après le lancement est distinct de l’exécution de la tâche. Conservez l’identifiant de requête et les règles d’identification des nouvelles tentatives. Voir l’[équivalent CLI](cli.md#otel-traces).
