import { DataSourcePlugin } from '@grafana/data';
import { YusufGucluDataSource } from './datasource';
import { ConfigEditor } from './ConfigEditor';
import { QueryEditor } from './QueryEditor';
import { YusufGucluQuery, YusufGucluDataSourceOptions } from './types';

/**
 * Yusuf Güçlü Data Source Plugin
 * Advanced Web Programming Final Project
 * İstanbul Kültür Üniversitesi - 2025
 *
 * This plugin demonstrates:
 * - REST API integration with JSONPlaceholder
 * - Query parameters and data filtering
 * - Time-series and table format conversion
 * - Comprehensive error handling
 * - AI-powered data analysis (summary, prediction, anomaly detection)
 *
 * Developed by: Yusuf Güçlü
 */
export const plugin = new DataSourcePlugin<
  YusufGucluDataSource,
  YusufGucluQuery,
  YusufGucluDataSourceOptions
>(YusufGucluDataSource)
  .setConfigEditor(ConfigEditor)
  .setQueryEditor(QueryEditor);
