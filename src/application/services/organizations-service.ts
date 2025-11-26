import { supabase } from "../../database/supabase";
import type { OrganizationsReponse } from "../../types/organizations";

export async function getAllOrganizationsService(): Promise<OrganizationsReponse | null> {
  const { data, error } = await supabase.from("organizations").select("*");

  if (error) {
    throw new Error(error.message);
  }

  return { organizations: data };
}
