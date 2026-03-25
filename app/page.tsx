import { t } from "../lib/translations";
import LandingPage from "./_components/LandingPage";

export const metadata = {
  title: t.vi.meta.title,
  description: t.vi.meta.description,
};

export default function Home() {
  return <LandingPage tr={t.vi} lang="vi" />;
}
