# Graph Report - scm  (2026-12-27)

## Corpus Check
- 40 files · ~8,802 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 5, .lock 1, .envrc 1)

## Summary
- 354 nodes · 429 edges · 20 communities (18 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a00e49e3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- GitHub repo declarations
- Package dependencies
- AI contribution policy
- Repo components
- Org secrets and community files
- CI, auth and Gitea config
- TypeScript config
- Gitea program
- deploy
- Rulesets and Pages
- pulumi
- Renovate config
- MCP config
- community.ts
- config
- Pulumi.yaml
- Forge: GitHub
- VCS: git
- steps
- required

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 12 edges
2. `config` - 11 edges
3. `AI contribution policy (AI_POLICY.md)` - 11 edges
4. `Provider` - 10 edges
5. `steps` - 8 edges
6. `@pulumi/pulumi` - 8 edges
7. `@pulumi/github` - 7 edges
8. `pulumi CI job (pulumi-prod concurrency, thecluster runner)` - 7 edges
9. `required` - 6 edges
10. `pulumi` - 6 edges

## Surprising Connections (you probably didn't know these)
- `pulumi CI job (pulumi-prod concurrency, thecluster runner)` --shares_data_with--> `Stack UnstoppableMango/unmango-scm/prod`  [INFERRED]
  .github/workflows/ci.yml → AGENTS.md
- `Review bot` --semantically_similar_to--> `AI review bots (advisory only)`  [INFERRED] [semantically similar]
  CONTEXT.md → github/community/AI_POLICY.md
- `pulumi CI job (pulumi-prod concurrency, thecluster runner)` --references--> `dprint formatter`  [EXTRACTED]
  .github/workflows/ci.yml → AGENTS.md
- `pulumi CI job (pulumi-prod concurrency, thecluster runner)` --references--> `Make targets (install, lint, fmt, preview, diff, up, refresh)`  [EXTRACTED]
  .github/workflows/ci.yml → AGENTS.md
- `unmango-scm Pulumi program (one program for every forge)` --implements--> `unmango-scm Pulumi project (nodejs, yarn)`  [INFERRED]
  AGENTS.md → Pulumi.yaml

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Agents never merge: policy, written rule on GitHub, Agent account plus merge whitelist on Gitea** — concept_agents_never_merge, docs_adr_0001_agents_never_merge_without_required_approvals_adr, docs_adr_0002_agent_account_enforces_agents_never_merge_on_gitea_adr, docs_adr_0002_agent_account_enforces_agents_never_merge_on_gitea_merge_whitelist, context_agent_account, github_community_ai_policy_ai_contribution_policy [EXTRACTED 1.00]
- **Community health files committed to unmango/.github** — agents_github_community_ts, github_community_ai_policy_ai_contribution_policy, github_community_contributing_contributing_guide, github_community_pull_request_template_pr_template [EXTRACTED 1.00]
- **AI disclosure flow across glossary, policy, PR template and labels** — context_disclosure, context_substantive_content, github_community_ai_policy_disclose_own_focus, github_community_pull_request_template_ai_disclosure_checkbox, agents_github_labels_ts [INFERRED 0.85]

## Communities (20 total, 2 thin omitted)

### Community 0 - "GitHub repo declarations"
Cohesion: 0.05
Nodes (38): github/index.ts (org Actions secrets, repos output), actions, aferox, apis, architecture, charts, clanOperator, cloudflareOperator (+30 more)

### Community 1 - "Package dependencies"
Cohesion: 0.11
Nodes (21): devDependencies, eslint@^10.0.0, @eslint/js@^10.0.0, @types/node@^26.0.0, typescript@^6.0.0, typescript-eslint@^8.54.0, license, main (+13 more)

### Community 2 - "AI contribution policy"
Cohesion: 0.09
Nodes (31): AGENTS.md (scm), github/community.ts (commits community health files to unmango/.github), github/labels.ts (ai-assisted, triage, wayfinder labels), graphify knowledge graph (graphify-out/), unmango/architecture, unmango-scm Pulumi program (one program for every forge), CLAUDE.md (imports AGENTS.md), Agent account (+23 more)

### Community 3 - "Repo components"
Cohesion: 0.10
Nodes (23): ForkPrApproval, LabelArgs, PrivateRepo, PrivateRepoArgs, adminBypass, defaultGitHubChecks, getGitHubStatusChecks(), getRequiredStatusChecks() (+15 more)

### Community 4 - "Org secrets and community files"
Cohesion: 0.11
Nodes (16): cachixTokens, collectionRepoIds, config, fixupRepos, providerRepos, releaseAppRepoIds, releaseSigningSecrets, repos (+8 more)

### Community 5 - "CI, auth and Gitea config"
Cohesion: 0.13
Nodes (12): CI Workflow, pulumi CI job (pulumi-prod concurrency, thecluster runner), Pulumi login via pulumi/auth-actions (OIDC), dprint formatter, gitea/org.ts (unmango Gitea organization), gitea/repos.ts (via @sapslaj/pulumi-gitea), GitHub App authentication (app 1264044, installation 66536645), Make targets (install, lint, fmt, preview, diff, up, refresh) (+4 more)

### Community 6 - "TypeScript config"
Cohesion: 0.10
Nodes (19): compilerOptions, experimentalDecorators, forceConsistentCasingInFileNames, module, moduleResolution, noFallthroughCasesInSwitch, noImplicitReturns, outDir (+11 more)

### Community 7 - "Gitea program"
Cohesion: 0.13
Nodes (11): AppAuth, appJwt(), ApprovalPolicy, approvalRequest(), Auth, failure(), ForkPrApprovalArgs, headers (+3 more)

### Community 8 - "deploy"
Cohesion: 0.11
Nodes (18): group, queue, concurrency, env, if, runs-on, SHA, jobs (+10 more)

### Community 9 - "Rulesets and Pages"
Cohesion: 0.28
Nodes (8): main branch ruleset (required PRs, status checks via integration 15368, linear history), PrivateRepo component, PublicRepo component, Repo (abstract base component), RepositoryPages child resource, Branch protection on default branch (README: includes commit signatures, auto-merge enabled), Hercules CI badge, unmango/scm README

### Community 10 - "pulumi"
Cohesion: 0.07
Nodes (28): concurrency, cancel-in-progress, group, queue, PULUMI_FLAGS, jobs, nix, pulumi (+20 more)

### Community 11 - "Renovate config"
Cohesion: 0.33
Nodes (5): extends, $schema, github>UnstoppableMango/renovate-config, github>UnstoppableMango/renovate-config:nix, github>UnstoppableMango/renovate-config:nix-deploys

### Community 14 - "config"
Cohesion: 0.10
Nodes (20): config, github:appAuth, github:owner, unmango-scm:packageUpdatesAppClientId, unmango-scm:packageUpdatesAppPrivateKey, unmango-scm:releaseAppClientId, unmango-scm:releaseAppPrivateKey, unmango-scm:releaseGpgPassphrase (+12 more)

### Community 15 - "Pulumi.yaml"
Cohesion: 0.18
Nodes (10): config, pulumi:tags, description, name, packagemanager, value, runtime, name (+2 more)

### Community 16 - "Forge: GitHub"
Cohesion: 0.29
Nodes (6): Automation, Discovery, Forge: GitHub, Operations, Stacking, Tooling

### Community 17 - "VCS: git"
Cohesion: 0.50
Nodes (3): Operations, Stacking, VCS: git

### Community 18 - "steps"
Cohesion: 0.14
Nodes (14): steps, PULUMI_FLAGS, env, id, if, name, run, uses (+6 more)

### Community 19 - "required"
Cohesion: 0.12
Nodes (17): NEEDS, required, steps, if, needs, permissions, runs-on, steps (+9 more)

## Ambiguous Edges - Review These
- `main branch ruleset (required PRs, status checks via integration 15368, linear history)` → `Branch protection on default branch (README: includes commit signatures, auto-merge enabled)`  [AMBIGUOUS]
  README.md · relation: semantically_similar_to
- `Repo (abstract base component)` → `Branch protection on default branch (README: includes commit signatures, auto-merge enabled)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to

## Knowledge Gaps
- **19 isolated node(s):** `github>UnstoppableMango/renovate-config`, `github>UnstoppableMango/renovate-config:nix`, `github>UnstoppableMango/renovate-config:nix-deploys`, `github/index.ts (org Actions secrets, repos output)`, `unmango-scm Pulumi project (nodejs, yarn)` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 198 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ADR 0001: Agents never merge, enforced by policy rather than required approvals` connect `AI contribution policy` to `Rulesets and Pages`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **What connects `github>UnstoppableMango/renovate-config`, `github>UnstoppableMango/renovate-config:nix`, `github>UnstoppableMango/renovate-config:nix-deploys` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `GitHub repo declarations` be split into smaller, more focused modules?**
  _Cohesion score 0.04878048780487805 - nodes in this community are weakly interconnected._
- **Why does `PublicRepo component` connect `Rulesets and Pages` to `GitHub repo declarations`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `Package dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11462450592885376 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `main branch ruleset (required PRs, status checks via integration 15368, linear history)` and `Branch protection on default branch (README: includes commit signatures, auto-merge enabled)`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._
- **What is the exact relationship between `Repo (abstract base component)` and `Branch protection on default branch (README: includes commit signatures, auto-merge enabled)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._