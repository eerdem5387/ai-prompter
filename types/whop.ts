/**
 * Whop API Type Definitions
 */

export interface WhopUser {
  id: string;
  email?: string;
  username?: string;
}

export interface WhopSubscription {
  id: string;
  user_id: string;
  status: 'active' | 'cancelled' | 'expired' | 'pending';
  plan_id?: string;
  created_at?: string;
  expires_at?: string;
}

export interface WhopWebhookPayload {
  type: string;
  event: string;
  user_id?: string;
  user?: WhopUser;
  subscription_id?: string;
  subscription?: WhopSubscription;
  checkout_id?: string;
  [key: string]: any;
}

