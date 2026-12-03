import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface InsforgeConfig {
  endpoint: string;
  apiKey: string;
  projectId: string;
}

@Injectable()
export class InsforgeService implements OnModuleInit {
  private config: InsforgeConfig;
  private baseUrl: string;

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    this.config = {
      endpoint: this.configService.get<string>('INSFORGE_ENDPOINT') || 'http://localhost:8080',
      apiKey: this.configService.get<string>('INSFORGE_API_KEY') || '',
      projectId: this.configService.get<string>('INSFORGE_PROJECT_ID') || '',
    };
    this.baseUrl = `${this.config.endpoint}/api/v1`;
  }

  getConfig(): InsforgeConfig {
    return this.config;
  }

  getHeaders(): Record<string, string> {
    return {
      'Authorization': `Bearer ${this.config.apiKey}`,
      'Content-Type': 'application/json',
      'X-Project-ID': this.config.projectId,
    };
  }

  async request<T>(method: string, path: string, data?: any, options?: { headers?: Record<string, string> }): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const response = await fetch(url, {
      method,
      headers: { ...this.getHeaders(), ...options?.headers },
      body: data ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Insforge API error: ${response.status} - ${error}`);
    }

    return response.json() as T;
  }

  // Health check
  async healthCheck(): Promise<{ status: string }> {
    return this.request('GET', '/health');
  }

  // Get project info
  async getProject(): Promise<any> {
    return this.request('GET', `/projects/${this.config.projectId}`);
  }
}