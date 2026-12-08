import type { ProjectCategory, ProjectItem, SkillGroup } from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function filterSkillGroups(
  groups: readonly SkillGroup[],
  selectedGroupId: string,
  searchQuery: string
): SkillGroup[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return groups
    .filter((group) => selectedGroupId === 'all' || group.id === selectedGroupId)
    .map((group) => {
      if (!normalizedQuery) {
        return group;
      }

      const categoryMatches = group.category.toLowerCase().includes(normalizedQuery);
      const matchingItems = categoryMatches
        ? group.items
        : group.items.filter((item) => item.toLowerCase().includes(normalizedQuery));

      return {
        ...group,
        items: matchingItems,
      };
    })
    .filter((group) => group.items.length > 0);
}

export function countTotalSkills(groups: readonly SkillGroup[]): number {
  return groups.reduce((acc, group) => acc + group.items.length, 0);
}

export function getAdjacentProjectId(
  projects: readonly ProjectItem[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (projects.length === 0) {
    return null;
  }
  const currentIndex = projects.findIndex((item) => item.id === currentId);
  if (currentIndex === -1) {
    return projects[0].id;
  }
  const offset = direction === 'next' ? 1 : -1;
  const nextIndex = (currentIndex + offset + projects.length) % projects.length;
  return projects[nextIndex].id;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(recipient: string, values: ContactFormValues): string {
  const subject = values.subject.trim() || `Portfolio Inquiry from ${values.name.trim()}`;
  const bodyLines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    '',
    values.message.trim(),
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${recipient}?${params.toString()}`;
}
