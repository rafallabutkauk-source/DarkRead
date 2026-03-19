import { generateCSV } from '../exportFormats';
import type { AnalysisResult } from '../../types';

const sample: AnalysisResult = {
  summary: 'Test',
  tactics: [
    {
      name: 'NameWith"Quote',
      confidence: 0.25,
      quote: 'x',
      explanation: 'y',
      category: 'NLP',
    },
  ],
  timeline: [],
};

describe('generateCSV', () => {
  it('escapes double quotes in name', () => {
    const csv = generateCSV(sample);
    expect(csv).toContain('NameWith""Quote');
    expect(csv.startsWith('name,confidence,quote,explanation,category')).toBe(true);
  });
});
