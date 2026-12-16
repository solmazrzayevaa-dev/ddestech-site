import {
  AiCreatorPageView,
  aiCreatorMetadata,
} from "@/components/ai-creator-page/AiCreatorPageView";

export const metadata = aiCreatorMetadata("ru");

export default function AiCreatorPageRu() {
  return <AiCreatorPageView locale="ru" />;
}
