import { checklistCriteria, createEmptyFinding } from '../data/sampleReview';
import type {
  ChecklistTopic,
  FindingStatus,
  Review,
  ReviewMetrics,
  SeverityLevel,
  WcagLevel,
} from '../types/review';

export interface ExportedFindingItem {
  criterionId: string;
  topic: ChecklistTopic;
  wcagLevel: WcagLevel;
  wcagCriterion: string;
  title: string;
  status: FindingStatus;
  severity: SeverityLevel | null;
  notes: string;
  evidence: string;
}

export interface ReviewExportPayload {
  exportedAt: string;
  metadata: {
    id: string;
    websiteName: string;
    targetUrl: string;
    auditorName: string;
    scopeNotes: string;
    createdAt: string;
    updatedAt: string;
  };
  metrics: ReviewMetrics;
  findings: ExportedFindingItem[];
}

export function slugifyWebsiteName(websiteName: string): string {
  const slug = websiteName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return slug || 'audit';
}

export function buildExportFilename(
  websiteName: string,
  date: Date = new Date(),
): string {
  const isoDate = date.toISOString().slice(0, 10);
  return `audit-${slugifyWebsiteName(websiteName)}-${isoDate}.json`;
}

export function buildReviewExportPayload(
  review: Review,
  metrics: ReviewMetrics,
): ReviewExportPayload {
  return {
    exportedAt: new Date().toISOString(),
    metadata: {
      id: review.id,
      websiteName: review.websiteName,
      targetUrl: review.targetUrl,
      auditorName: review.auditorName,
      scopeNotes: review.scopeNotes,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt,
    },
    metrics,
    findings: checklistCriteria.map((criterion) => {
      const finding = review.findings[criterion.id] ?? createEmptyFinding();
      return {
        criterionId: criterion.id,
        topic: criterion.topic,
        wcagLevel: criterion.wcagLevel,
        wcagCriterion: criterion.wcagCriterion,
        title: criterion.title,
        status: finding.status,
        severity: finding.severity,
        notes: finding.notes,
        evidence: finding.evidence,
      };
    }),
  };
}

export function downloadReviewJson(
  review: Review,
  metrics: ReviewMetrics,
): string {
  const filename = buildExportFilename(review.websiteName);
  const payload = buildReviewExportPayload(review, metrics);
  const json = JSON.stringify(payload, null, 2);

  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return filename;
}
