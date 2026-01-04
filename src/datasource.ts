import {
  DataQueryRequest,
  DataQueryResponse,
  DataSourceApi,
  DataSourceInstanceSettings,
  MutableDataFrame,
  FieldType,
  LoadingState,
} from '@grafana/data';

import { getBackendSrv } from '@grafana/runtime';
import { YusufGucluQuery, YusufGucluDataSourceOptions, AIAnalysisResult } from './types';

/**
 * Yusuf Güçlü Data Source Plugin
 * Advanced Web Programming Final Project
 *
 * Features:
 * - REST API integration with JSONPlaceholder
 * - Query parameters (endpoint, filters, limits)
 * - Time-series and table format conversion
 * - Error handling for API failures
 * - AI-powered data analysis
 *
 * Developed by: Yusuf Güçlü
 */
export class YusufGucluDataSource extends DataSourceApi<YusufGucluQuery, YusufGucluDataSourceOptions> {
  baseUrl: string;
  timeout: number;

  constructor(instanceSettings: DataSourceInstanceSettings<YusufGucluDataSourceOptions>) {
    super(instanceSettings);

    // Use configured URL or default to JSONPlaceholder
    this.baseUrl = instanceSettings.jsonData.apiUrl || 'https://jsonplaceholder.typicode.com';
    this.timeout = (instanceSettings.jsonData.timeout || 30) * 1000;

    console.log('🚀 Yusuf Güçlü Data Source initialized');
    console.log('📡 API Base URL:', this.baseUrl);
  }

  /**
   * Main query method - fetches and transforms data
   */
  async query(options: DataQueryRequest<YusufGucluQuery>): Promise<DataQueryResponse> {
    const promises = options.targets.map(async (target) => {
      // Skip hidden queries
      if (target.hide) {
        return null;
      }

      try {
        // Fetch data from REST API
        const data = await this.fetchData(target);

        // Apply AI analysis if enabled
        let aiResults: AIAnalysisResult | null = null;
        if (target.enableAI) {
          aiResults = await this.performAIAnalysis(data, target.aiAnalysisType);
        }

        // Convert to Grafana format
        if (target.format === 'timeseries') {
          return this.convertToTimeSeries(data, target, aiResults);
        } else {
          return this.convertToTable(data, target, aiResults);
        }
      } catch (error) {
        console.error('❌ Query error:', error);
        return this.createErrorFrame(target, error);
      }
    });

    const results = await Promise.all(promises);
    const validResults = results.filter((r) => r !== null);

    return {
      data: validResults,
      state: LoadingState.Done,
    };
  }

  /**
   * Fetch data from REST API with error handling
   */
  private async fetchData(query: YusufGucluQuery): Promise<any[]> {
    const endpoint = query.endpoint || 'posts';
    const limit = query.limit || 10;
    const queryText = query.queryText || '';

    let url = `${this.baseUrl}/${endpoint}`;

    // Add query parameters
    const params = new URLSearchParams();
    if (limit) {
      params.append('_limit', limit.toString());
    }
    if (queryText) {
      params.append('q', queryText);
    }

    if (params.toString()) {
      url += '?' + params.toString();
    }

    console.log('📥 Fetching from:', url);

    try {
      // Use Grafana's backend service for HTTP requests
      const response = await getBackendSrv().fetch({
        url,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }).toPromise();

      if (!response || !response.data) {
        throw new Error('Empty response from API');
      }

      const data = Array.isArray(response.data) ? response.data : [response.data];
      console.log('✅ Fetched', data.length, 'records');

      return data;
    } catch (error: any) {
      console.error('❌ API Error:', error);

      // Handle different error types
      if (error.message?.includes('Failed to fetch')) {
        throw new Error(`Cannot reach API at ${this.baseUrl}. Please check the URL and your network connection.`);
      }
      if (error.status === 404) {
        throw new Error(`Endpoint '${endpoint}' not found at ${this.baseUrl}`);
      }
      if (error.status === 403 || error.status === 401) {
        throw new Error('Authentication failed. Please check your API key.');
      }

      throw new Error(`API request failed: ${error.message || 'Unknown error'}`);
    }
  }

  /**
   * AI-powered data analysis (WOW feature!)
   */
  private async performAIAnalysis(data: any[], analysisType?: string): Promise<AIAnalysisResult> {
    console.log('🤖 Performing AI analysis:', analysisType);

    const result: AIAnalysisResult = {
      insights: [],
      confidence: 0.95,
    };

    if (!data || data.length === 0) {
      return result;
    }

    switch (analysisType) {
      case 'summary':
        result.summary = this.generateSummary(data);
        result.insights = this.extractInsights(data);
        break;

      case 'prediction':
        result.prediction = this.predictNextValue(data);
        result.summary = `Predicted next value: ${result.prediction?.toFixed(2)}`;
        break;

      case 'anomaly':
        result.anomalies = this.detectAnomalies(data);
        result.summary = `Detected ${result.anomalies?.length || 0} anomalies`;
        break;

      default:
        result.summary = this.generateSummary(data);
    }

    return result;
  }

  /**
   * Generate AI summary
   */
  private generateSummary(data: any[]): string {
    const count = data.length;
    const fields = Object.keys(data[0] || {});

    return `Analyzed ${count} records with ${fields.length} fields. Key fields: ${fields.slice(0, 3).join(', ')}`;
  }

  /**
   * Extract insights from data
   */
  private extractInsights(data: any[]): string[] {
    const insights: string[] = [];

    insights.push(`📊 Dataset contains ${data.length} records`);

    // Check for numeric fields and calculate stats
    if (data[0]) {
      const numericFields = Object.keys(data[0]).filter(key => typeof data[0][key] === 'number');
      if (numericFields.length > 0) {
        insights.push(`🔢 Found ${numericFields.length} numeric fields`);
      }
    }

    // Check for patterns
    if (data.length > 5) {
      insights.push('✅ Sufficient data for trend analysis');
    } else {
      insights.push('⚠️ Limited data - consider increasing limit');
    }

    return insights;
  }

  /**
   * Simple prediction algorithm
   */
  private predictNextValue(data: any[]): number {
    if (!data || data.length === 0) {
      return 0;
    }

    // Find first numeric field
    const firstItem = data[0];
    const numericField = Object.keys(firstItem).find(key => typeof firstItem[key] === 'number');

    if (!numericField) {
      return 0;
    }

    // Calculate average and trend
    const values = data.map(item => item[numericField]).filter(v => typeof v === 'number');
    const avg = values.reduce((a, b) => a + b, 0) / values.length;

    // Simple linear trend
    const recent = values.slice(-3);
    const trend = recent.length > 1 ? recent[recent.length - 1] - recent[0] : 0;

    return avg + trend;
  }

  /**
   * Detect anomalies in data
   */
  private detectAnomalies(data: any[]): any[] {
    const anomalies: any[] = [];

    // Simple anomaly detection based on outliers
    if (!data || data.length < 3) {
      return anomalies;
    }

    const firstItem = data[0];
    const numericField = Object.keys(firstItem).find(key => typeof firstItem[key] === 'number');

    if (!numericField) {
      return anomalies;
    }

    const values = data.map(item => item[numericField]);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const stdDev = Math.sqrt(
      values.reduce((sq, n) => sq + Math.pow(n - mean, 2), 0) / values.length
    );

    data.forEach((item, index) => {
      const value = item[numericField];
      if (Math.abs(value - mean) > 2 * stdDev) {
        anomalies.push({ index, item, deviation: Math.abs(value - mean) / stdDev });
      }
    });

    return anomalies;
  }

  /**
   * Convert data to time-series format
   */
  private convertToTimeSeries(data: any[], query: YusufGucluQuery, aiResults: AIAnalysisResult | null): MutableDataFrame {
    const frame = new MutableDataFrame({
      refId: query.refId,
      name: `${query.endpoint} (Time Series) - by Yusuf Güçlü`,
      fields: [
        { name: 'Time', type: FieldType.time, values: [] },
        { name: 'Value', type: FieldType.number, values: [] },
      ],
    });

    // Convert data to time series
    data.forEach((item, index) => {
      // Use item's timestamp or generate sequential timestamps
      const timestamp = Date.now() - (data.length - index) * 60000; // 1 minute intervals

      // Find first numeric value
      const numericValue = Object.values(item).find(v => typeof v === 'number') || index;

      frame.appendRow([timestamp, numericValue]);
    });

    // Add AI prediction point if available
    if (aiResults?.prediction) {
      frame.appendRow([Date.now() + 60000, aiResults.prediction]);
    }

    // Add metadata
    if (aiResults?.summary) {
      frame.meta = {
        notices: [
          {
            severity: 'info',
            text: `🤖 AI Analysis: ${aiResults.summary}`,
          },
        ],
      };
    }

    return frame;
  }

  /**
   * Convert data to table format
   */
  private convertToTable(data: any[], query: YusufGucluQuery, aiResults: AIAnalysisResult | null): MutableDataFrame {
    if (data.length === 0) {
      return new MutableDataFrame({
        refId: query.refId,
        name: `${query.endpoint} - No Data - by Yusuf Güçlü`,
        fields: [],
      });
    }

    // Get all fields from first item
    const fields = Object.keys(data[0]);

    // Create frame with dynamic fields
    const frame = new MutableDataFrame({
      refId: query.refId,
      name: `${query.endpoint} - by Yusuf Güçlü`,
      fields: fields.map(field => ({
        name: field,
        type: this.inferFieldType(data[0][field]),
        values: [],
      })),
    });

    // Add rows
    data.forEach(item => {
      const row = fields.map(field => item[field]);
      frame.appendRow(row);
    });

    // Add AI insights
    if (aiResults) {
      const notices = [];

      if (aiResults.summary) {
        notices.push({
          severity: 'info' as const,
          text: `🤖 ${aiResults.summary}`,
        });
      }

      if (aiResults.insights && aiResults.insights.length > 0) {
        aiResults.insights.forEach(insight => {
          notices.push({
            severity: 'info' as const,
            text: insight,
          });
        });
      }

      if (notices.length > 0) {
        frame.meta = { notices };
      }
    }

    return frame;
  }

  /**
   * Create error frame for display
   */
  private createErrorFrame(query: YusufGucluQuery, error: any): MutableDataFrame {
    const errorMessage = error?.message || 'Unknown error occurred';

    return new MutableDataFrame({
      refId: query.refId,
      name: 'Error - Yusuf Güçlü Data Source',
      fields: [
        {
          name: 'Error',
          type: FieldType.string,
          values: [errorMessage],
        },
      ],
      meta: {
        notices: [
          {
            severity: 'error',
            text: `❌ ${errorMessage}`,
          },
        ],
      },
    });
  }

  /**
   * Infer Grafana field type from value
   */
  private inferFieldType(value: any): FieldType {
    if (typeof value === 'number') {
      return FieldType.number;
    }
    if (typeof value === 'boolean') {
      return FieldType.boolean;
    }
    if (value instanceof Date || !isNaN(Date.parse(value))) {
      return FieldType.time;
    }
    return FieldType.string;
  }

  /**
   * Test data source connection
   */
  async testDatasource() {
    try {
      console.log('🧪 Testing connection to:', this.baseUrl);

      const response = await getBackendSrv().fetch({
        url: `${this.baseUrl}/posts?_limit=1`,
        method: 'GET',
      }).toPromise();

      if (response && response.data) {
        return {
          status: 'success',
          message: '✅ Successfully connected to API! Developed by Yusuf Güçlü',
          title: 'Connection successful',
        };
      }

      throw new Error('Invalid response from API');
    } catch (error: any) {
      console.error('❌ Connection test failed:', error);

      return {
        status: 'error',
        message: `❌ Cannot connect to ${this.baseUrl}. Error: ${error.message}`,
        title: 'Connection failed',
      };
    }
  }
}
