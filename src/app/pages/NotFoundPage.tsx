import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export function NotFoundPage() {
  const { t } = useTranslation("common");

  return (
    <section className="fb-section text-center">
      <h1 className="fb-heading mb-4 text-3xl">{t("notFound.title")}</h1>
      <Link to="/" className="underline">
        {t("notFound.back")}
      </Link>
    </section>
  );
}
