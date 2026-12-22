import { useEffect } from "react";
import AiStudyStudio from "../secret-ai/AiStudyStudio";

export default function SecretSemester7AI() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Semester 7 — AI Visual Interactive Study Studio";

    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const created = !robotsMeta;
    const prevContent = robotsMeta?.content ?? "";
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = "noindex, nofollow";

    return () => {
      document.title = prevTitle;
      if (created && robotsMeta) {
        robotsMeta.remove();
      } else if (robotsMeta) {
        robotsMeta.content = prevContent;
      }
    };
  }, []);

  return <AiStudyStudio />;
}
