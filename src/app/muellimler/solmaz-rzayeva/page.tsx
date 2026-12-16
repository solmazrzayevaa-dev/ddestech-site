import { TeacherPage, teacherMetadata } from "@/components/teachers/TeacherPage";

/** Qovluq adı `teachers[].slug` ilə eyni olmalıdır (site.ts). */
export const metadata = teacherMetadata("solmaz-rzayeva");

export default function Page() {
  return <TeacherPage slug="solmaz-rzayeva" />;
}
