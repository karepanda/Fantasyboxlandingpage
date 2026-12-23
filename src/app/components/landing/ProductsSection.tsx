import { useTranslation } from "react-i18next";
import { products } from "../../data/landing-data";
import { ProductCard } from "./ProductCard";
import { SectionTitle } from "./SectionTitle";

export function ProductsSection({ titleAs }: { titleAs?: "h1" | "h2" }) {
    const { t } = useTranslation("products");

    return (
        <section id="products" className="fb-section fb-section-linen">
            <div className="fb-container-products">
                <SectionTitle as={titleAs}>
                    {t("title")}
                </SectionTitle>

                <div className="fb-product-grid">
                    {products.map((product) => (
                        <ProductCard
                            key={product.name}
                            analyticsProductId={product.analyticsId}
                            name={product.name}
                            productType={product.productType}
                            desc={product.desc}
                            highlight={product.highlight}
                            price={product.price}
                            originalPrice={product.originalPrice}
                            includes={product.includes}
                            img={product.img}
                            gallery={product.gallery}
                            footerNote={product.footerNote}
                            buttonText={product.buttonText}
                            contents={product.contents}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
