import { supabase } from "@/database/supabase";
import type { Organization, OrganizationsReponse } from "@/types/organizations";

export class OrganizationService {
  private readonly _supabase = supabase;

  constructor() {
    this._supabase = supabase;
  }

  async getAllOrganizations(): Promise<OrganizationsReponse | null> {
    const { data, error } = await this._supabase
      .from("organizations")
      .select("*")
      .limit(20);

    if (error) {
      throw new Error(error.message);
    }

    return { organizations: data };
  }

  async getOrganizationById(id: string): Promise<Organization | null> {
    const { data, error } = await this._supabase
      .from("organizations")
      .select("*")
      .eq("organization_id", id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }
}
