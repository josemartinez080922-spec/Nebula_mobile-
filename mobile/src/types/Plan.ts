export interface Plan {
  id: string;
  name: string;
  displayName: string;
  price: number;
  credits: number;
  features: string[];
  popular?: boolean;
}

export interface PlansResponse {
  success: boolean;
  data?: Plan[];
  message?: string;
}