import { lazy, Suspense, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { FantasyButton } from "./FantasyButton";
import { useTranslation } from "react-i18next";
import type { BookmarkCollection, ProductContents, ProductImage } from "../../data/landing-data";
import { BoxContentsDialog } from "./BoxContentsDialog";
import {
    trackProductRequestOpened,
    type AnalyticsProductId,
} from "@/lib/analytics.ts";

const loadRequestForm = () => import("./RequestForm").then(({ RequestForm }) => ({ default: RequestForm }));
const LazyRequestForm = lazy(loadRequestForm);

interface ProductCardProps {
    analyticsProductId: AnalyticsProductId;
    name: string;
    productType?: string;
    desc: string;
    highlight?: string;
    price?: string;
    originalPrice?: string;
    includes: string[];
    img: ProductImage;
    gallery?: BookmarkCollection[];
    onRequestBox: () => void;
    footerNote?: string;
    buttonText?: string;
    contents?: ProductContents;
}

export function ProductCard({
                                analyticsProductId,
                                name,
                                productType,
                                desc,
                                highlight,
                                price,
                                originalPrice,
                                includes,
                                img,
                                gallery,
                                footerNote = "footerNote",
                                buttonText = "requestButton",
                                contents,
                            }: ProductCardProps) {
    const [isZoomed, setIsZoomed] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
    const carouselPointerRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
    const hasDraggedCarouselRef = useRef(false);
    const isFormOpeningRef = useRef(false);
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const { t } = useTranslation("products");
    const { t: tRequestForm } = useTranslation("requestForm");

    const translatedName = t(name);
    const visibleCollection = gallery?.[selectedGalleryIndex] ?? gallery?.[0];
    const visibleImage = visibleCollection?.image ?? img;
    const visibleImageAlt = visibleCollection
        ? `${translatedName} - ${tRequestForm(visibleCollection.labelKey)}`
        : translatedName;
    const visibleCollectionValue = visibleCollection?.value;

    useEffect(() => {
        if (!emblaApi || !gallery) return;

        const updateSelectedGalleryIndex = () => {
            setSelectedGalleryIndex(emblaApi.selectedScrollSnap());
        };

        emblaApi.on("select", updateSelectedGalleryIndex);
        emblaApi.on("reInit", updateSelectedGalleryIndex);
        return () => {
            emblaApi.off("select", updateSelectedGalleryIndex);
            emblaApi.off("reInit", updateSelectedGalleryIndex);
        };
    }, [emblaApi, gallery]);

    const handleRequestOpen = () => {
        if (isFormOpeningRef.current) return;
        isFormOpeningRef.current = true;
        trackProductRequestOpened(analyticsProductId);
        setIsFormOpen(true);
    };

    const handleRequestClose = () => {
        isFormOpeningRef.current = false;
        setIsFormOpen(false);
    };

    const handleImageOpen = () => {
        if (gallery && hasDraggedCarouselRef.current) {
            hasDraggedCarouselRef.current = false;
            return;
        }
        setIsZoomed(true);
    };

    const handleCarouselPointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (!gallery || (event.pointerType === "mouse" && event.button !== 0)) return;
        carouselPointerRef.current = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
        };
        hasDraggedCarouselRef.current = false;
    };

    const handleCarouselPointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const pointerStart = carouselPointerRef.current;
        if (!pointerStart || pointerStart.pointerId !== event.pointerId) return;

        if (Math.abs(event.clientX - pointerStart.x) > 8 || Math.abs(event.clientY - pointerStart.y) > 8) {
            hasDraggedCarouselRef.current = true;
        }
    };

    const handleCarouselPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
        if (carouselPointerRef.current?.pointerId === event.pointerId) {
            carouselPointerRef.current = null;
        }
    };

    useEffect(() => {
        if (!isZoomed) return;
        const handleKeyDown = (event: globalThis.KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsZoomed(false);
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isZoomed]);

    return (
        <div className="fb-card">
            {/* Image with hover overlay */}
            <div className={gallery ? "fb-bookmark-carousel" : "relative"}>
                <div
                    ref={gallery ? emblaRef : undefined}
                    className={`group relative cursor-pointer${gallery ? " fb-bookmark-carousel-viewport" : ""}`}
                    role="button"
                    tabIndex={0}
                    aria-label={visibleCollection
                        ? `${t("viewImage")}: ${tRequestForm(visibleCollection.labelKey)}`
                        : t("viewImage")}
                    onClick={handleImageOpen}
                    onPointerDown={handleCarouselPointerDown}
                    onPointerMove={handleCarouselPointerMove}
                    onPointerUp={handleCarouselPointerEnd}
                    onPointerCancel={handleCarouselPointerEnd}
                    onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setIsZoomed(true);
                        }
                    }}
                >
                    {gallery ? (
                        <div className="fb-bookmark-carousel-track">
                            {gallery.map((collection) => (
                                <div className="fb-bookmark-carousel-slide" key={collection.value}>
                                    <img
                                        src={collection.image.src}
                                        width={collection.image.width}
                                        height={collection.image.height}
                                        alt={`${translatedName} - ${tRequestForm(collection.labelKey)}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-64 w-full object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <img
                            src={img.src}
                            width={img.width}
                            height={img.height}
                            alt={translatedName}
                            loading="lazy"
                            decoding="async"
                            className="h-64 w-full object-cover"
                        />
                    )}
                    {price && (
                        <div className="fb-product-price-badge">
                            {originalPrice && (
                                <span className="fb-product-original-price">{t(originalPrice)}</span>
                            )}
                            <span>{t(price)}</span>
                        </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <p className="text-white text-center text-lg font-medium">{t("viewImage")}</p>
                    </div>
                </div>
                {gallery && (
                    <>
                        <button
                            type="button"
                            className="fb-bookmark-carousel-arrow fb-bookmark-carousel-arrow-previous"
                            aria-label={t("previousImage")}
                            onClick={() => emblaApi?.scrollPrev()}
                        >
                            <ChevronLeft aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            className="fb-bookmark-carousel-arrow fb-bookmark-carousel-arrow-next"
                            aria-label={t("nextImage")}
                            onClick={() => emblaApi?.scrollNext()}
                        >
                            <ChevronRight aria-hidden="true" />
                        </button>
                        <div className="fb-bookmark-carousel-dots">
                            {gallery.map((collection, index) => (
                                <button
                                    type="button"
                                    key={collection.value}
                                    className="fb-bookmark-carousel-dot"
                                    aria-label={tRequestForm(collection.labelKey)}
                                    aria-pressed={selectedGalleryIndex === index}
                                    onClick={() => emblaApi?.scrollTo(index)}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            <div className="p-6">
                <h3 className="fb-heading mb-2 text-2xl">
                    {translatedName}
                </h3>

                <p className="mb-4 opacity-80">
                    {t(desc)}
                </p>

                {highlight && <p className="fb-product-highlight">{t(highlight)}</p>}

                <div className="mb-4">

                    <ul className="space-y-1">
                        {includes.map((item) => (
                            <li
                                key={item}
                                className="flex items-center gap-2 text-sm opacity-80"
                            >
                                <CheckCircle className="fb-icon-coffee h-4 w-4 flex-shrink-0" />
                                {t(item)}
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="mb-4 text-sm italic opacity-70">
                    {t(footerNote)}
                </p>

                <div className="fb-card-actions">
                    {contents && <BoxContentsDialog contents={contents} />}

                    <FantasyButton
                        variant="coffee"
                        onPointerEnter={() => void loadRequestForm()}
                        onFocus={() => void loadRequestForm()}
                        onPointerDown={() => void loadRequestForm()}
                        onClick={handleRequestOpen}
                    >
                        {t(buttonText)}
                    </FantasyButton>
                </div>
            </div>

            {/* Lightbox Modal */}
            {isZoomed && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 cursor-pointer"
                    onClick={() => setIsZoomed(false)}
                >
                    <img
                        src={visibleImage.src}
                        width={visibleImage.width}
                        height={visibleImage.height}
                        alt={visibleImageAlt}
                        className="max-h-screen max-w-screen object-contain"
                    />
                </div>
            )}

            {/* Request Form Modal */}
            {isFormOpen && (
                <Suspense fallback={null}>
                    <LazyRequestForm
                        analyticsProductId={analyticsProductId}
                        productType={productType ?? t(name, { lng: "en" })}
                        productLabel={translatedName}
                        initialSelectedCollection={visibleCollectionValue}
                        onClose={handleRequestClose}
                    />
                </Suspense>
            )}
        </div>
    );
}
