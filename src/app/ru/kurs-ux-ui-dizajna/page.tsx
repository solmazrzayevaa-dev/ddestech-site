import {
  ProgramCoursePage,
  programCourseMetadata,
} from "@/components/course/ProgramCoursePage";

/** Qovluq adı `site.ru.ts` → `programs[].slug` ilə eyni olmalıdır (statik route, dinamik segment YOX). */
export const metadata = programCourseMetadata("uxui", "ru");

export default function Page() {
  return <ProgramCoursePage id="uxui" locale="ru" />;
}
