import { DataQuery, DataSourceJsonData } from '@grafana/data';

/**
 * Query model for Yusuf Güçlü Data Source
 * Defines the parameters users can configure in the query editor
 */
export interface YusufGucluQuery extends DataQuery {
  // API endpoint to query (e.g., 'users', 'posts', 'comments')
  endpoint?: string;

  // Query filter/search term
  queryText?: string;

  // Limit number of results
  limit?: number;

  // Data format: timeseries or table
  format?: 'timeseries' | 'table';

  // AI-powered features
  enableAI?: boolean;
  aiAnalysisType?: 'summary' | 'prediction' | 'anomaly';
}

/**
 * Default query values
 */
export const defaultQuery: Partial<YusufGucluQuery> = {
  endpoint: 'posts',
  queryText: '',
  limit: 10,
  format: 'table',
  enableAI: false,
  aiAnalysisType: 'summary',
};

/**
 * Data source configuration options
 * Stored in Grafana and accessible via the config editor
 */
export interface YusufGucluDataSourceOptions extends DataSourceJsonData {
  // Base URL for the REST API
  apiUrl?: string;

  // Timeout in seconds
  timeout?: number;

  // Enable caching
  enableCache?: boolean;

  // Developer info (mandatory requirement)
  developerName?: string;
}

/**
 * Secure configuration options (encrypted in Grafana)
 */
export interface YusufGucluSecureOptions {
  // API Key or token (if needed)
  apiKey?: string;
}

/**
 * API Response structure
 */
export interface ApiResponse {
  data: any[];
  timestamp?: number;
  error?: string;
}

/**
 * AI Analysis Result
 */
export interface AIAnalysisResult {
  summary?: string;
  insights?: string[];
  prediction?: number;
  anomalies?: any[];
  confidence?: number;
}
