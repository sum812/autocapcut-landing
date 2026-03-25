import { t } from "../../lib/translations";
import LandingPage from "../_components/LandingPage";

export const metadata = {
  title: t.en.meta.title,
  description: t.en.meta.description,
};

export default function EnglishPage() {
  return <LandingPage tr={t.en} lang="en" />;
}
