import type { AnalysisResult } from '../types';

export function generateCSV(report: AnalysisResult): string {
  const headers = 'name,confidence,quote,explanation,category';
  const rows = report.tactics.map(
    (t) =>
      `"${t.name.replace(/"/g, '""')}",${t.confidence},"${(t.quote || '').replace(/"/g, '""')}","${(t.explanation || '').replace(/"/g, '""')}",${t.category ?? ''}`
  );
  return [headers, ...rows].join('\n');
}

export function generateTXT(report: AnalysisResult): string {
  let out = `Dark Read – Report\n\nSummary:\n${report.summary}\n\nTactics:\n`;
  report.tactics.forEach((t) => {
    out += `- ${t.name} (${Math.round(t.confidence * 100)}%): "${t.quote}"\n  ${t.explanation}\n\n`;
  });
  out += 'Timeline:\n';
  report.timeline.forEach((e) => {
    out += `${e.time}s – ${e.event} [${e.tag}]\n`;
  });
  return out;
}
