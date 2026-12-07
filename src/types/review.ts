export type ChecklistTopic =
  | 'Labels & Names'
  | 'Keyboard Access'
  | 'Contrast & Color'
  | 'Headings & Structure'
  | 'Forms & Feedback'
  | 'Alternative Text';

export type FindingStatus = 'pass' | 'fail' | 'not_applicable' | 'not_tested';

export type SeverityLevel = 'low' | 'medium' | 'high' | 'critical';

export type WcagLevel = 'A' | 'AA';

export interface ChecklistCriterion {
  id: string;
  topic: ChecklistTopic;
  wcagLevel: WcagLevel;
  wcagCriterion: string;
  title: string;
  description: string;
  guidance: string;
}

export interface Finding {
  status: FindingStatus;
  severity: SeverityLevel | null;
  notes: string;
  evidence: string;
}

export interface Review {
  id: string;
  websiteName: string;
  targetUrl: string;
  auditorName: string;
  scopeNotes: string;
  createdAt: string;
  updatedAt: string;
  findings: Record<string, Finding>;
}

export interface CreateReviewInput {
  websiteName: string;
  targetUrl: string;
  auditorName: string;
  scopeNotes: string;
}

export interface ReviewMetrics {
  totalCount: number;
  evaluatedCount: number;
  passCount: number;
  failCount: number;
  notApplicableCount: number;
  notTestedCount: number;
  completionPercentage: number;
  severityCounts: Record<SeverityLevel, number>;
}

export interface ChecklistFilters {
  search: string;
  topic: ChecklistTopic | 'all';
  status: FindingStatus | 'all';
  severity: SeverityLevel | 'all';
}
