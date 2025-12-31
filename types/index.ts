/**
 * Global Type Definitions
 */

export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AIGenerateRequest {
  userId: string;
  prompt: string;
  promptType?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface AIGenerateResponse {
  success: boolean;
  response?: string;
  error?: string;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

