import { TrainingModuleItem, TrainingModuleStatus } from '../types/portfolio';

export function getLocalIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export interface ResolvedTrainingModuleStatus {
  effectiveStatus: TrainingModuleStatus;
  statusLabel: string;
  dateMeta: string | null;
}

export function resolveTrainingModuleStatus(
  module: TrainingModuleItem,
  referenceDate: Date = new Date()
): ResolvedTrainingModuleStatus {
  if (module.status === 'training-completed-exam-pending') {
    const parts: string[] = [];
    if (module.completedDate) {
      parts.push(`Training completed: ${module.completedDate}`);
    }
    if (module.examStatus) {
      parts.push(`Certification exam: ${module.examStatus}`);
    }
    return {
      effectiveStatus: 'training-completed-exam-pending',
      statusLabel: 'Training Completed — Certification Exam Pending',
      dateMeta: parts.length > 0 ? parts.join(' · ') : null,
    };
  }

  if (module.status === 'scheduled') {
    const todayIso = getLocalIsoDate(referenceDate);
    if (module.startDate && todayIso >= module.startDate) {
      return {
        effectiveStatus: 'in-progress',
        statusLabel: 'In Progress',
        dateMeta: module.startDateLabel
          ? `Started: ${module.startDateLabel}`
          : null,
      };
    }

    return {
      effectiveStatus: 'scheduled',
      statusLabel: module.startDateLabel
        ? `Starting ${module.startDateLabel}`
        : 'Scheduled',
      dateMeta: module.startDateLabel
        ? `Training start date: ${module.startDateLabel}`
        : null,
    };
  }

  if (module.status === 'in-progress') {
    return {
      effectiveStatus: 'in-progress',
      statusLabel: 'In Progress',
      dateMeta: module.startDateLabel
        ? `Started: ${module.startDateLabel}`
        : null,
    };
  }

  return {
    effectiveStatus: 'not-started',
    statusLabel: 'Not Started',
    dateMeta: null,
  };
}
