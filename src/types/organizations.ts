export interface OrganizationsReponse {
  organizations: Organization[];
}

export interface Organization {
  organization_id: number;
  legal_name: string;
  trading_name: string;
  image_url: string | null;
  document_type: string;
  document_number: string;
  phone: string;
  email: string | null;
  address: string | null;
  created_at: string;
  updated_at: Date;
  updated_by: Date | null;
  active: boolean;
}
