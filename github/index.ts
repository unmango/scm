import * as gh from '@pulumi/github';
import { Config, Input, output } from '@pulumi/pulumi';
import './community';
import * as allRepos from './repos';
import {
	backstage,
	ci,
	terraformProviderAtproto,
	terraformProviderNetgear,
	tfpkgs,
	theclusterOperator,
	wishlists,
} from './repos';

// The Terraform Registry checks provider releases against every key registered on
// the namespace, so one key signs them all. The registry accepts RSA and DSA keys only.
const config = new Config();
const providerRepos = [terraformProviderAtproto, terraformProviderNetgear];
const releaseSigningSecrets = {
	GPG_PRIVATE_KEY: config.requireSecret('releaseGpgPrivateKey'),
	PASSPHRASE: config.requireSecret('releaseGpgPassphrase'),
};
for (const [name, value] of Object.entries(releaseSigningSecrets)) {
	selectedOrgSecret(name, value, providerRepos.map(x => x.repo.repoId));
}

// release-please tags releases with the release app's token, because a tag pushed
// with GITHUB_TOKEN does not start the workflow that publishes the release: goreleaser
// for the providers, the chart and image for wishlists, and the image for
// thecluster-operator and backstage. tfpkgs needs it so its release PRs start CI.
// ci's health workflow mints its read and issue tokens from the same app.
const releaseAppRepoIds = [
	...providerRepos,
	wishlists,
	theclusterOperator,
	backstage,
	tfpkgs,
	ci,
].map(x => x.repo.repoId);
new gh.ActionsOrganizationVariable('RELEASE_APP_CLIENT_ID', {
	variableName: 'RELEASE_APP_CLIENT_ID',
	value: config.require('releaseAppClientId'),
	visibility: 'selected',
	selectedRepositoryIds: releaseAppRepoIds,
});
selectedOrgSecret('RELEASE_APP_PRIVATE_KEY', config.requireSecret('releaseAppPrivateKey'), releaseAppRepoIds);

// Repositories calling unmango/ci's renovate-fixup.yml.
const fixupRepos = { charts: allRepos.charts, ci };
new gh.ActionsOrganizationVariable('RENOVATE_FIXUP_APP_CLIENT_ID', {
	variableName: 'RENOVATE_FIXUP_APP_CLIENT_ID',
	value: config.require('renovateFixupAppClientId'),
	visibility: 'selected',
	selectedRepositoryIds: Object.values(fixupRepos).map(x => x.repo.repoId),
});
// The key can write to every repository the App is installed on, and any branch's
// workflows can read an org or repository secret, so only main gets it.
for (const [name, { repo }] of Object.entries(fixupRepos)) {
	const environment = new gh.RepositoryEnvironment(`${name}-renovate-fixup`, {
		repository: repo.name,
		environment: 'renovate-fixup',
		deploymentBranchPolicy: { protectedBranches: false, customBranchPolicies: true },
	});
	const mainOnly = new gh.RepositoryEnvironmentDeploymentPolicy(`${name}-renovate-fixup`, {
		repository: repo.name,
		environment: environment.environment,
		branchPattern: 'main',
	});
	new gh.ActionsEnvironmentSecret(`${name}-renovate-fixup`, {
		repository: repo.name,
		environment: environment.environment,
		secretName: 'RENOVATE_FIXUP_APP_PRIVATE_KEY',
		value: config.requireSecret('renovateFixupAppPrivateKey'),
	}, { dependsOn: mainOnly });
}

// The package-updates App is installed on the package collections alone.
const collectionRepoIds = [allRepos.pkgs, allRepos.pulumipkgs, allRepos.kubepkgs].map(x => x.repo.repoId);
new gh.ActionsOrganizationVariable('PACKAGE_UPDATES_APP_CLIENT_ID', {
	variableName: 'PACKAGE_UPDATES_APP_CLIENT_ID',
	value: config.require('packageUpdatesAppClientId'),
	visibility: 'selected',
	selectedRepositoryIds: collectionRepoIds,
});
selectedOrgSecret(
	'PACKAGE_UPDATES_APP_PRIVATE_KEY',
	config.requireSecret('packageUpdatesAppPrivateKey'),
	collectionRepoIds,
);

// One organization secret name holds one value, and each Cachix cache has its own token.
const cachixTokens = config.requireSecretObject<Record<string, string>>('cachixTokens');
const reposByCache: Record<string, (keyof typeof allRepos)[]> = {
	'unmango-pkgs': ['pkgs'],
	'unmango-pulumipkgs': ['pulumipkgs'],
	'unmango-kubepkgs': ['kubepkgs'],
	'unmango-tfpkgs': ['tfpkgs'],
	unstoppablemango: [
		'actions',
		'aferox',
		'apis',
		'backstage',
		'charts',
		'ci',
		'cloudflareOperator',
		'containers',
		'devctl',
		'enclave',
		'game',
		'go',
		'goFp',
		'goGmk',
		'goMake',
		'kubebuilderNix',
		'nix2git',
		'notsystemd',
		'scm',
		'slip',
		'terraformProviderAtproto',
		'terraformProviderNetgear',
		'theclusterOperator',
		'treespec',
		'wishlists',
	],
};
for (const [cache, names] of Object.entries(reposByCache)) {
	const token = cachixTokens.apply(tokens => {
		if (!tokens[cache]) throw new Error(`cachixTokens has no token for ${cache}`);
		return tokens[cache];
	});
	for (const name of names) {
		new gh.ActionsSecret(`${name}-CACHIX_AUTH_TOKEN`, {
			repository: allRepos[name].repo.name,
			secretName: 'CACHIX_AUTH_TOKEN',
			value: token,
		});
	}
}

export const repos = output(Object.values(allRepos).map(x => x.repo.name)).apply(names => [...names].sort());

// An Actions secret only the given repositories can read. Which repositories
// those are is its own resource, as the provider no longer takes them on the secret.
function selectedOrgSecret(name: string, value: Input<string>, repoIds: Input<Input<number>[]>) {
	const secret = new gh.ActionsOrganizationSecret(name, {
		secretName: name,
		value,
		visibility: 'selected',
	});
	new gh.ActionsOrganizationSecretRepositories(name, {
		secretName: secret.secretName,
		selectedRepositoryIds: repoIds,
	});
}
