/**
 * Hand-written Supabase database types for the tables actually consumed by
 * app code today (`identity.profiles`). `organization.*` and
 * `membership.*` exist in Postgres (see
 * supabase/migrations/0002_identity_organization_membership.sql) but aren't
 * queried from the app yet, so they're left loosely typed below.
 *
 * Once a feature starts querying `organization.*` / `membership.*`,
 * regenerate accurate types with:
 *   npx supabase gen types typescript --schema identity,organization,membership --project-id <ref> > src/lib/supabase/types.ts
 */
export type AppRole = "admin" | "manager" | "trainer" | "front_desk" | "member";

type EmptySchema = {
  Tables: Record<string, never>;
  Views: Record<string, never>;
  Functions: Record<string, never>;
  Enums: Record<string, never>;
  CompositeTypes: Record<string, never>;
};

export interface Database {
  identity: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          phone: string | null;
          primary_role: AppRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          primary_role?: AppRole;
        };
        Update: {
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          primary_role?: AppRole;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      has_role: {
        Args: { p_user_id: string; p_role_key: string; p_club_id?: string | null };
        Returns: boolean;
      };
      has_permission: {
        Args: { p_user_id: string; p_permission_key: string; p_club_id?: string | null };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: AppRole;
    };
    CompositeTypes: Record<string, never>;
  };
  organization: EmptySchema;
  membership: EmptySchema;
  public: EmptySchema;
}


