import { Elysia } from "elysia";
import { OrganizationService } from "@/application/services/organizations-service";

export const organizationRoute = new Elysia()
  .get("/organization", () => {
    const organization = new OrganizationService();
    return organization.getAllOrganizations();
  })
  .get("/organization/:id", ({ params }) => {
    const organization = new OrganizationService();
    return organization.getOrganizationById(params.id);
  });
