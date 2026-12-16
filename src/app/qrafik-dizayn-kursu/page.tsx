import {
  ProgramCoursePage,
  programCourseMetadata,
} from "@/components/course/ProgramCoursePage";

/** Qovluq adı `programs[].slug` ilə eyni olmalıdır (site.ts). */
export const metadata = programCourseMetadata("qrafik");

export default function Page() {
  return <ProgramCoursePage id="qrafik" />;
}
