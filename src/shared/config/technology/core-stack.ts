import AngularIcon from '@assets/technologies/Angular.astro';
import AzureServiceBusIcon from '@assets/technologies/AzureServiceBus.astro';
import DockerIcon from '@assets/technologies/Docker.astro';
import DotNetIcon from '@assets/technologies/DotNet.astro';
import GitHubActionsIcon from '@assets/technologies/GitHubActions.astro';
import MongoDBIcon from '@assets/technologies/MongoDB.astro';
import RedisIcon from '@assets/technologies/Redis.astro';
import SQLServerIcon from '@assets/technologies/SQLServer.astro';
import TypeScriptIcon from '@assets/technologies/TypeScript.astro';
import type { Technology } from './types';

export type CoreStackTechnology = Pick<Technology, 'name' | 'icon'>;

/**
 * Curated technologies surfaced as the portfolio's current core stack.
 * Kept separate from TAGS so project taxonomy and recruiter-facing emphasis
 * can evolve independently without duplicating icon/name pairs in widgets.
 */
export const CORE_STACK = [
	{ name: '.NET / C#', icon: DotNetIcon },
	{ name: 'Angular', icon: AngularIcon },
	{ name: 'TypeScript', icon: TypeScriptIcon },
	{ name: 'SQL Server', icon: SQLServerIcon },
	{ name: 'MongoDB', icon: MongoDBIcon },
	{ name: 'EF Core', icon: DotNetIcon },
	{ name: 'Redis', icon: RedisIcon },
	{ name: 'Azure Service Bus', icon: AzureServiceBusIcon },
	{ name: 'Docker', icon: DockerIcon },
	{ name: 'GitHub Actions', icon: GitHubActionsIcon },
] as const satisfies readonly CoreStackTechnology[];
