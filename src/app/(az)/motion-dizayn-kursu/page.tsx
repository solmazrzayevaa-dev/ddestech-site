import {
  ProgramCoursePage,
  programCourseMetadata,
} from "@/components/course/ProgramCoursePage";

/** Qovluq adı `programs[].slug` ilə eyni olmalıdır (site.ts). */
export const metadata = programCourseMetadata("motion");

export default function Page() {
  return <ProgramCoursePage id="motion" />;
}
