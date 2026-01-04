import React from 'react';
import { InlineField, Input, Select, Switch, InlineFieldRow } from '@grafana/ui';
import { QueryEditorProps } from '@grafana/data';
import { YusufGucluDataSource } from './datasource';
import { YusufGucluQuery, YusufGucluDataSourceOptions } from './types';

type Props = QueryEditorProps<YusufGucluDataSource, YusufGucluQuery, YusufGucluDataSourceOptions>;

/**
 * Query Editor Component
 * Developed by Yusuf Güçlü
 *
 * Allows users to configure:
 * - API endpoint selection
 * - Query filters
 * - Result limits
 * - Data format (table/timeseries)
 * - AI analysis options
 */
export function QueryEditor({ query, onChange, onRunQuery }: Props) {
  // Endpoint options from JSONPlaceholder API
  const endpointOptions = [
    { label: 'Posts', value: 'posts', description: 'Blog posts data' },
    { label: 'Users', value: 'users', description: 'User information' },
    { label: 'Comments', value: 'comments', description: 'User comments' },
    { label: 'Albums', value: 'albums', description: 'Photo albums' },
    { label: 'Photos', value: 'photos', description: 'Photo metadata' },
    { label: 'Todos', value: 'todos', description: 'Todo items' },
  ];

  // Format options
  const formatOptions = [
    { label: 'Table', value: 'table', description: 'Display as table' },
    { label: 'Time Series', value: 'timeseries', description: 'Display as time series chart' },
  ];

  // AI analysis type options
  const aiTypeOptions = [
    { label: 'Summary', value: 'summary', description: 'Generate data summary' },
    { label: 'Prediction', value: 'prediction', description: 'Predict next value' },
    { label: 'Anomaly Detection', value: 'anomaly', description: 'Find outliers' },
  ];

  // Limit options
  const limitOptions = [
    { label: '5', value: 5 },
    { label: '10', value: 10 },
    { label: '20', value: 20 },
    { label: '50', value: 50 },
    { label: '100', value: 100 },
  ];

  // Handle field changes
  const onEndpointChange = (value: string) => {
    onChange({ ...query, endpoint: value });
    onRunQuery();
  };

  const onQueryTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...query, queryText: event.target.value });
  };

  const onLimitChange = (value: number) => {
    onChange({ ...query, limit: value });
    onRunQuery();
  };

  const onFormatChange = (value: 'table' | 'timeseries') => {
    onChange({ ...query, format: value });
    onRunQuery();
  };

  const onEnableAIChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...query, enableAI: event.target.checked });
    if (event.target.checked) {
      onRunQuery();
    }
  };

  const onAITypeChange = (value: 'summary' | 'prediction' | 'anomaly') => {
    onChange({ ...query, aiAnalysisType: value });
    if (query.enableAI) {
      onRunQuery();
    }
  };

  return (
    <div>
      {/* Developer attribution - MANDATORY REQUIREMENT */}
      <div
        style={{
          background: 'linear-gradient(90deg, #1f77b4 0%, #2ca02c 100%)',
          color: 'white',
          padding: '8px 12px',
          borderRadius: '4px',
          marginBottom: '12px',
          fontSize: '13px',
          fontWeight: 'bold',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        🎓 Developed by Yusuf Güçlü - Advanced Web Programming Final Project 2025
      </div>

      {/* Main query parameters */}
      <InlineFieldRow>
        <InlineField label="Endpoint" labelWidth={14} tooltip="Select the API endpoint to query">
          <Select
            options={endpointOptions}
            value={query.endpoint || 'posts'}
            onChange={(v) => onEndpointChange(v.value!)}
            width={20}
          />
        </InlineField>

        <InlineField label="Limit" labelWidth={10} tooltip="Maximum number of results">
          <Select
            options={limitOptions}
            value={query.limit || 10}
            onChange={(v) => onLimitChange(v.value!)}
            width={12}
          />
        </InlineField>

        <InlineField label="Format" labelWidth={10} tooltip="Display format">
          <Select
            options={formatOptions}
            value={query.format || 'table'}
            onChange={(v) => onFormatChange(v.value as 'table' | 'timeseries')}
            width={16}
          />
        </InlineField>
      </InlineFieldRow>

      {/* Search/filter field */}
      <InlineFieldRow>
        <InlineField
          label="Search"
          labelWidth={14}
          tooltip="Filter results (press Enter to apply)"
          grow
        >
          <Input
            value={query.queryText || ''}
            onChange={onQueryTextChange}
            onBlur={onRunQuery}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onRunQuery();
              }
            }}
            placeholder="Enter search term..."
          />
        </InlineField>
      </InlineFieldRow>

      {/* AI features section */}
      <div
        style={{
          marginTop: '12px',
          padding: '12px',
          background: 'rgba(31, 119, 180, 0.1)',
          borderRadius: '4px',
          border: '1px solid rgba(31, 119, 180, 0.3)',
        }}
      >
        <InlineFieldRow>
          <InlineField
            label="🤖 Enable AI Analysis"
            labelWidth={20}
            tooltip="Enable AI-powered data analysis (WOW feature!)"
          >
            <Switch value={query.enableAI || false} onChange={onEnableAIChange} />
          </InlineField>

          {query.enableAI && (
            <InlineField label="Analysis Type" labelWidth={16} tooltip="Select AI analysis type">
              <Select
                options={aiTypeOptions}
                value={query.aiAnalysisType || 'summary'}
                onChange={(v) => onAITypeChange(v.value as 'summary' | 'prediction' | 'anomaly')}
                width={20}
              />
            </InlineField>
          )}
        </InlineFieldRow>

        {query.enableAI && (
          <div style={{ marginTop: '8px', fontSize: '12px', color: '#888' }}>
            💡 AI will analyze your data and provide insights, predictions, or anomaly detection
          </div>
        )}
      </div>

      {/* Info section */}
      <div style={{ marginTop: '12px', fontSize: '12px', color: '#888' }}>
        <strong>Features:</strong> REST API Integration ✅ | Query Parameters ✅ | Time-Series Support
        ✅ | Error Handling ✅ | AI Analysis ✅
      </div>
    </div>
  );
}
