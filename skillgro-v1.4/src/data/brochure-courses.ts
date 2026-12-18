// Courses offered in the brochure and enquiry popups, grouped for the dropdown.
// Derived from the central course catalogue: add or rename courses there.

import { COURSE_CATALOG, COURSE_CATEGORIES, GENERAL_BROCHURE } from "@/data/course-catalog";

export { GENERAL_BROCHURE };

export interface BrochureCourse {
  title: string;
  pdf: string;
  /** File name the visitor's browser saves the download as. */
  downloadName: string;
}

export interface BrochureCourseGroup {
  label: string;
  courses: BrochureCourse[];
}

export const BROCHURE_COURSE_GROUPS: BrochureCourseGroup[] = COURSE_CATEGORIES.map((label) => ({
  label,
  courses: COURSE_CATALOG.filter((c) => c.category === label).map((c) => ({
    title: c.title,
    pdf: c.brochure.pdf,
    downloadName: c.brochure.downloadName,
  })),
})).filter((g) => g.courses.length > 0);

export function findBrochureCourse(title: string): BrochureCourse | undefined {
  for (const group of BROCHURE_COURSE_GROUPS) {
    const match = group.courses.find((c) => c.title === title);
    if (match) return match;
  }
  return undefined;
}
