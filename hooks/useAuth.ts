/**
 * Hook auth : réexport du contexte pour usage unifié.
 * Phase 4 : peut déléguer à authService + état local.
 */
export { useAuth } from "@/contexts/AuthContext"
export type { RegisterProfile } from "@/contexts/AuthContext"
