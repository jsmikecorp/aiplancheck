import agentsRaw from '../data/agents.json';
import { AgentsFileSchema, type Agent } from '../schemas/agent';

let cachedAgents: Agent[] | null = null;

/**
 * Loads and validates src/data/agents.json with Zod fail-fast at build time.
 */
export function getAgents(): Agent[] {
  if (!cachedAgents) {
    cachedAgents = AgentsFileSchema.parse(agentsRaw);
  }
  return cachedAgents;
}
