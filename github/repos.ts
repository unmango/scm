import { RepositoryPages } from '@pulumi/github/types/input';
import { Config } from '@pulumi/pulumi';
import { PrivateRepo, PublicRepo } from './components';

const legacyGhPages: RepositoryPages = {
	buildType: 'legacy',
	cname: '',
	source: {
		branch: 'gh-pages',
		path: '/',
	},
};

// The GitHub App this program authenticates as.
const scmAppId = new Config('github').requireObject<{ id: number }>('appAuth').id;

// Holds the org's default community health files: the AI contribution policy,
// contributing guide, and pull request template every repository without its
// own inherits. github/community.ts commits them, so the app bypasses the ruleset.
export const dotGithub = new PublicRepo('dotgithub', {
	repoName: '.github',
	description: 'Default community health files for unmango repositories',
	githubChecks: [],
	autoInit: true,
	rulesetBypassActors: [{ actorId: scmAppId, actorType: 'Integration', bypassMode: 'always' }],
});

export const actions = new PublicRepo('actions', {
	description: 'Blessed GitHub Actions',
});

export const aferox = new PublicRepo('aferox', {
	description: 'Implementations and utilities for github.com/spf13/afero',
});

export const apis = new PublicRepo('apis', {
	description: 'Public API definitions',
	topics: ['api', 'protobuf', 'grpc', 'openapi'],
});

// Private: it describes home hardware and network layout.
export const architecture = new PrivateRepo('architecture', {
	description: 'Models of unmango repositories, running software, hardware, network, and plans for change',
});

export const backstage = new PublicRepo('backstage', {
	description: 'Backstage developer portal for thecluster',
	topics: ['backstage', 'developer-portal', 'nix', 'kubernetes'],
	autoInit: true,
	requiredGate: true,
});

export const charts = new PublicRepo('charts', {
	description: 'Smörgåsbord of Helm charts',
	pages: legacyGhPages,
	pagesOptions: { import: 'charts' },
});

// Reusable CI workflows for every Nix repository. Composite actions stay in actions.
// autoInit gives it a main branch, so the first code lands through a pull request.
export const ci = new PublicRepo('ci', {
	description: 'Reusable GitHub Actions workflows for Nix repositories',
	topics: ['nix', 'ci', 'github-actions'],
	autoInit: true,
});

// Generic clan orchestration; cairn-operator delegates `clan machines update` to it.
// autoInit gives it a main branch, so the first code lands through a pull request.
export const clanOperator = new PublicRepo('clan-operator', {
	description: 'Run clan commands from Kubernetes or a clan machine, with a dashboard',
	topics: ['clan', 'nix', 'nixos', 'kubernetes', 'operator'],
	autoInit: true,
});

export const cloudflareOperator = new PublicRepo('cloudflare-operator', {
	description: 'Manage Cloudflare infrastructure in Kubernetes',
	pages: legacyGhPages,
	pagesOptions: { import: 'cloudflare-operator' },
});

export const containers = new PublicRepo('containers', {
	description: 'Smörgåsbord of OCI containers',
	topics: ['docker', 'oci', 'containers', 'ghcr', 'container-registry'],
	// One summary job per workflow: `build` ends CI, `image` ends Images. Both
	// need every other job in their workflow. The real work runs in matrices
	// over systems and images, which report a context per leg and cannot be
	// required here without naming each one.
	githubChecks: ['build', 'image'],
});

export const devctl = new PublicRepo('devctl', {
	description: 'Dev productivity CLI',
	githubChecks: ['build'],
});

export const enclave = new PublicRepo('enclave', {
	description: 'Manage development environments in Kubernetes',
	topics: ['kubernetes', 'operator', 'development-environment', 'kubebuilder', 'go'],
});

export const game = new PublicRepo('game', {
	description: 'A gaming framework',
	// The architecture site, deployed by the repository's pages workflow.
	// #351's deploy disabled the site, so it is created rather than imported.
	pages: { buildType: 'workflow' },
});

export const go = new PublicRepo('go', {
	description: 'Random Go crap',
});

// Functional programming types split out of unmango/go, served at go.unmango.dev/fp.
// autoInit gives it a main branch, so the first code lands through a pull request.
export const goFp = new PublicRepo('go-fp', {
	description: 'Functional programming types for Go',
	topics: ['go', 'functional-programming', 'generics'],
	autoInit: true,
});

export const goMake = new PublicRepo('go-make', {
	description: 'Makefile parsing library for Go',
});

export const goPrivateInternetAccess = new PublicRepo('go-pia', {
	description: 'Private Internet Access client and utilities in Go',
	githubChecks: ['Build and Test'],
});

// Keep the Pulumi resource name as "gnumake-go" to preserve URNs; the GitHub repo is renamed via repoName.
export const goGmk = new PublicRepo('gnumake-go', {
	repoName: 'go-gmk',
	description: 'Go bindings for the GNU Make loadable object API',
	topics: ['go', 'make', 'gnumake', 'cgo', 'plugin'],
});

// Tracks AI usage in a codebase and encourages gradual replacement with human-written code.
// autoInit gives it a main branch, so the first code lands through a pull request.
export const humanity = new PublicRepo('humanity', {
	description: 'Track AI usage in a codebase and gradually replace it with human-written code',
	topics: ['ai', 'code-provenance', 'developer-tools'],
	autoInit: true,
});

export const kubepkgs = new PublicRepo('kubepkgs', {
	description: 'Nix packaged Kubernetes components and utilities',
});

export const kubebuilder = new PublicRepo('kubebuilder', {
	description: 'Collection of kubebuilder plugins',
	githubChecks: ['build', 'lint', 'clean'],
});

export const kubebuilderNix = new PublicRepo('kubebuilder-nix', {
	description: 'Nix builders for Kubebuilder scaffolds and upgrades',
	topics: ['nix', 'kubebuilder', 'kubernetes', 'operator'],
});

export const nift = new PublicRepo('nift', {
	description: 'True templating for nix flake templates, with variable replacement',
	topics: ['nix', 'nix-flake', 'templates', 'scaffolding'],
	githubChecks: ['check'],
});

export const nix2git = new PublicRepo('nix2git', {
	description: 'Nix support for initializing and managing git repositories',
	topics: ['nix', 'git', 'nix-flake', 'home-manager'],
	// Moved from gitlab.com/unmango/nix/2git, so the repository already exists.
	repoOptions: { import: 'nix2git' },
});

export const notsystemd = new PublicRepo('notsystemd', {
	description: 'Pod-native stand-in for systemd, for software that expects to run under it',
	topics: ['systemd', 'kubernetes', 'containers', 'dbus', 'sd-notify', 'go'],
});

export const palworldOperator = new PublicRepo('palworld-operator', {
	description: 'Manage Palworld servers in Kubernetes',
	topics: ['kubernetes', 'operator', 'palworld', 'kubebuilder', 'go'],
	githubChecks: ['build', 'lint', 'test'],
});

export const protofs = new PublicRepo('protofs', {
	description: 'Protobuf definitions for filesystem abstractions',
	githubChecks: ['buf'],
});

export const pulumiBaremetal = new PublicRepo('pulumi-baremetal', {
	description: 'Pulumi bare-metal provisioning provider',
	template: { owner: 'pulumi', repository: 'pulumi-provider-boilerplate' },
	githubChecks: ['Provisioner', 'Provider', 'Tests'],
});

// Native replacement for the bridged pulumiverse/pulumi-talos provider.
// Its CI will follow pulumiverse's conventions; require those checks once it lands.
export const pulumiTalosNative = new PublicRepo('pulumi-talos-native', {
	description: 'Native Pulumi provider for Talos Linux',
	topics: ['pulumi', 'pulumi-provider', 'talos', 'kubernetes'],
	template: { owner: 'pulumi', repository: 'pulumi-provider-boilerplate' },
	githubChecks: [],
});

export const pulumipkgs = new PublicRepo('pulumipkgs', {
	description: 'Pulumi, providers, and plugins packaged for Nix',
	topics: ['nix', 'nixpkgs', 'nix-flake', 'pulumi'],
});

export const pkgs = new PublicRepo('pkgs', {
	description: 'Mini nixpkgs — personal Nix package collection',
	topics: ['nix', 'nixpkgs', 'nix-flake'],
	requiredGate: true,
	// Lockfiles under pkgs/ record what upstream projects pin, not what this
	// repo depends on. Their advisories are unactionable here and accumulate
	// with every package added.
	vulnerabilityAlerts: false,
});

// The GitHub Mirror of gitea.thecluster.io/unmango/release-kindly, declared in scm/self.
// Its push mirror authenticates as a repository admin, so admins bypass the ruleset on every push.
export const releaseKindly = new PublicRepo('release-kindly', {
	description:
		'Release automation in the style of release-please, for forges other than GitHub (mirror of gitea.thecluster.io/unmango/release-kindly)',
	githubChecks: [],
	rulesetBypassActors: [{ actorId: 5, actorType: 'RepositoryRole', bypassMode: 'always' }],
});

export const s4 = new PublicRepo('s4', {
	description: 'A simple S3 that runs anywhere: shell, container, browser, Aspire, or in process',
	topics: ['s3', 'object-storage', 'testing', 'wasm', 'aspire'],
});

export const safir = new PublicRepo('safir', {
	description: 'Cloud native media management platform',
	githubChecks: ['build', 'chart'],
	repoOptions: {
		import: 'safir',
		// The import fails on settings that differ from the PublicRepo defaults.
		// allowRebaseMerge can go once the import has deployed. licenseTemplate
		// stays: safir is GPL-3.0, not the MIT template applied at creation.
		ignoreChanges: ['allowRebaseMerge', 'licenseTemplate'],
	},
});

export const scm = new PublicRepo('scm', {
	description: 'unmango source control infrastructure',
	topics: ['pulumi', 'iac', 'github'],
});

export const slip = new PublicRepo('slip', {
	description: 'Capture a thought into a zettel with as little ceremony as possible',
	topics: ['zettelkasten', 'notes', 'knowledge-management', 'markdown', 'go'],
	githubChecks: ['build'],
	// Transferred from UnstoppableMango/zettelkasten, so the repository already exists.
	repoOptions: { import: 'slip' },
});

export const strata = new PublicRepo('strata', {
	description: 'Nix-first developer environments built from a base template and layered patches',
	topics: ['nix', 'nix-flake', 'developer-environment', 'patches', 'git'],
	githubChecks: ['check'],
});

export const terraform2crd = new PublicRepo('terraform2crd', {
	description: 'Converts Terraform provider code specs to Custom Resource Definitions (CRDs)',
	topics: ['terraform', 'crd', 'kubernetes', 'codegen'],
	githubChecks: [],
	// Moved from gitlab.com/unmango/terraform/2crd, so the repository already exists.
	repoOptions: { import: 'terraform2crd' },
});

// Registry-locked name, do not shorten.
export const terraformProviderAtproto = new PublicRepo('terraform-provider-atproto', {
	description: 'Terraform provider for AT Protocol records, with first-class Tangled support',
	topics: ['terraform', 'opentofu', 'atproto', 'bluesky', 'tangled', 'go'],
});

// Registry-locked name, do not shorten.
export const terraformProviderNetgear = new PublicRepo('terraform-provider-netgear', {
	description: 'Terraform provider for (some) NetGear devices',
	topics: ['terraform', 'opentofu', 'netgear', 'go'],
	// Moved from gitlab.com/unmango/terraform/terraform-provider-netgear, so the
	// repository already exists.
	repoOptions: { import: 'terraform-provider-netgear' },
});

export const tfpkgs = new PublicRepo('tfpkgs', {
	description: 'Terraform, providers, and plugins packaged for Nix',
	topics: ['nix', 'nixpkgs', 'nix-flake', 'terraform'],
});

export const thecluster = new PublicRepo('thecluster', {
	description: 'DevOps tooling for managing a Kubernetes cluster with Pulumi micro-stacks',
	githubChecks: ['Build and Test'],
});

export const theclusterOperator = new PublicRepo('thecluster-operator', {
	description: 'Smörgåsbord of things a person might want running in their Kubernetes cluster',
});

export const treespec = new PublicRepo('treespec', {
	description: 'Syntax tree definitions and generated SDKs, built on unist',
	topics: ['unist', 'mdast', 'hast', 'ast', 'protobuf', 'tdl', 'codegen'],
	githubChecks: ['build'],
	// Transferred from UnstoppableMango/gast, so the repository already exists.
	repoOptions: { import: 'treespec' },
});

export const wishlists = new PublicRepo('wishlists', {
	description: 'A tool for sharing wishlists between a small group of people',
	githubChecks: ['api', 'web', 'docker'],
	// The rollout tracker, deployed by the repository's tracker workflow.
	pages: { buildType: 'workflow' },
	hasDiscussions: true,
	// Licensed GPL-3.0, not the MIT template PublicRepo applies at creation.
	repoOptions: { ignoreChanges: ['licenseTemplate'] },
});
