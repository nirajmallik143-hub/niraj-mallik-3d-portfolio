import type {
  MissionItem,
  MissionStatus,
  PerformanceMode,
  ProjectItem,
  ProjectStatus,
} from '../data/portfolioData';

export interface InquiryFormValues {
  name: string;
  organization: string;
  topic: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormValues, string>>;
}

export interface SavedInquiry extends InquiryFormValues {
  id: string;
  submittedAt: string;
}

export interface RenderBudget {
  maxDpr: number;
  particleCount: number;
  useShadows: boolean;
  useWebGL: boolean;
  animateContinuously: boolean;
}

export function getRenderBudget(mode: PerformanceMode, prefersReducedMotion: boolean): RenderBudget {
  if (mode === 'static-2d') {
    return {
      maxDpr: 1,
      particleCount: 0,
      useShadows: false,
      useWebGL: false,
      animateContinuously: false,
    };
  }

  if (mode === 'redmi-saver') {
    return {
      maxDpr: 1,
      particleCount: 90,
      useShadows: false,
      useWebGL: true,
      animateContinuously: !prefersReducedMotion,
    };
  }

  return {
    maxDpr: 2,
    particleCount: 240,
    useShadows: true,
    useWebGL: true,
    animateContinuously: !prefersReducedMotion,
  };
}

export function filterProjects(
  projects: ProjectItem[],
  statusFilter: 'All' | ProjectStatus,
  query: string
): ProjectItem[] {
  const normalized = query.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
    if (!matchesStatus) return false;
    if (!normalized) return true;
    return (
      project.name.toLowerCase().includes(normalized) ||
      project.category.toLowerCase().includes(normalized) ||
      project.description.toLowerCase().includes(normalized) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(normalized))
    );
  });
}

export function filterMissionItems(
  items: MissionItem[],
  statusFilter: 'All' | MissionStatus
): MissionItem[] {
  if (statusFilter === 'All') return items;
  return items.filter((item) => item.status === statusFilter);
}

export function getMissionCounts(items: MissionItem[]): Record<'All' | MissionStatus, number> {
  return items.reduce(
    (acc, item) => {
      acc.All += 1;
      acc[item.status] += 1;
      return acc;
    },
    { All: 0, Planned: 0, 'In Progress': 0, Completed: 0 }
  );
}

export function validateInquiry(values: InquiryFormValues): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormValues, string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.topic.trim()) {
    errors.topic = 'Please choose a collaboration topic.';
  }
  if (values.message.trim().length < 12) {
    errors.message = 'Please share a brief message (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatInquiryDraftText(values: InquiryFormValues): string {
  const lines = [
    `Collaboration Inquiry — Niraj Mallik | Mallik Group`,
    `Name: ${values.name.trim()}`,
    values.organization.trim() ? `Organization: ${values.organization.trim()}` : null,
    `Topic: ${values.topic.trim()}`,
    ``,
    values.message.trim(),
  ].filter((line): line is string => line !== null);

  return lines.join('\n');
}

export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function supportsWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
