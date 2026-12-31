import type { AgentId } from '@shared/thread'

export const ROLES_SLOT = '__roles__'
export type RailSlot = AgentId | typeof ROLES_SLOT
