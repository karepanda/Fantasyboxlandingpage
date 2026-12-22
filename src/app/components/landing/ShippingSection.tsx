import { useTranslation } from "react-i18next";
import {
  formatShippingPrice,
  shippingGroups,
  type ShippingLanguage,
} from "../../data/shipping-data";
import { SectionTitle } from "./SectionTitle";

export function ShippingSection() {
  const { t, i18n } = useTranslation("shipping");
  const currentLanguage = i18n.resolvedLanguage ?? i18n.language;
  const language: ShippingLanguage = currentLanguage.startsWith("es") ? "es" : "en";

  return (
    <section id="shipping" className="fb-section fb-section-peach">
      <div className="fb-container-products">
        <SectionTitle>{t("title")}</SectionTitle>

        <div className="fb-shipping-grid">
          {shippingGroups.map((group) => (
            <article key={group.id} className="fb-shipping-card">
              <h3 className="fb-heading fb-shipping-card-title">{t(group.titleKey)}</h3>

              <ul className="fb-shipping-list">
                {group.options.map((option) => (
                  <li key={option.id} className="fb-shipping-option">
                    <div className="fb-shipping-option-row">
                      <span className="fb-shipping-option-label">{t(option.methodKey)}</span>
                      {option.amount !== undefined && (
                        <span className="fb-shipping-option-price">
                          {formatShippingPrice(option.amount, language)}
                        </span>
                      )}
                    </div>
                    {option.textKey && (
                      <p className="fb-shipping-option-note">{t(option.textKey)}</p>
                    )}
                    {option.noteKey && (
                      <p className="fb-shipping-option-note">{t(option.noteKey)}</p>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <ul className="fb-shipping-notices">
          <li className="fb-shipping-notice">{t("notices.approximate")}</li>
          <li className="fb-shipping-notice">{t("notices.mainland")}</li>
          <li className="fb-shipping-notice">{t("notices.notIncluded")}</li>
        </ul>
      </div>
    </section>
  );
}
