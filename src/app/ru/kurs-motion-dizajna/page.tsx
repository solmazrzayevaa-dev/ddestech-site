import {
  ProgramCoursePage,
  programCourseMetadata,
} from "@/components/course/ProgramCoursePage";

/** Qovluq adı `site.ru.ts` → `programs[].slug` ilə eyni olmalıdır (statik route, dinamik segment YOX). */
export const metadata = programCourseMetadata("motion", "ru");

export default function Page() {
  return <ProgramCoursePage id="motion" locale="ru" />;
}
