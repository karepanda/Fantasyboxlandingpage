import { useForm } from "react-hook-form";
import { X, CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FantasyButton } from "./FantasyButton";
import {useTranslation} from "react-i18next";
import { BOOKMARK_COLLECTIONS, TOTE_DESIGN_OPTIONS, type BookmarkCollectionValue } from "../../data/landing-data";
import {
    trackQuoteRequestSubmitted,
    type AnalyticsProductId,
} from "@/lib/analytics.ts";

interface RequestFormProps {
    analyticsProductId: AnalyticsProductId;
    productType: string;
    productLabel: string;
    initialSelectedColor?: ColorOption;
    initialSelectedCollection?: BookmarkCollectionValue;
    initialSelectedDesign?: string;
    hideColorSelector?: boolean;
    onClose: () => void;
}

interface FormData {
    fullName: string;
    email: string;
    shippingAddress: string;
    city: string;
    zipCode: string;
    phoneNumber: string;
    selectedColor: string;
    selectedDesign: string;
    doubts: string;
    bookTitle?: string;
    fbExtra?: string;
    readerType?: "physical" | "electronic";
    readerModel?: string;
}

interface ColorOption {
    name: string;
    value: string;
}

const isNotBlank = (value: string | undefined) => Boolean(value?.trim());

const COLOR_OPTIONS: ColorOption[] = [
    { name: "Black", value: "#000000" },
    { name: "Gray", value: "#808080" },
    { name: "Brown", value: "#99582A" },
    { name: "Purple", value: "#aa33da" },
    { name: "Blue", value: "#3371b8" },
    { name: "Green", value: "#51bc4d" },
    { name: "Yellow", value: "#f1c337" },
    { name: "Orange", value: "#D97706" },
    { name: "Red", value: "#DC2626" },
    { name: "Pink", value: "#EC4899" },
];

export function RequestForm({
                                analyticsProductId,
                                productType,
                                productLabel,
                                initialSelectedColor,
                                initialSelectedCollection = "winter",
                                initialSelectedDesign = TOTE_DESIGN_OPTIONS[0].value,
                                hideColorSelector = false,
                                onClose,
                            }: RequestFormProps) {
    const { t } = useTranslation("requestForm");
    const colorOptions = initialSelectedColor
        ? [...COLOR_OPTIONS, initialSelectedColor]
        : COLOR_OPTIONS;

    const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
        defaultValues: {
            selectedColor: initialSelectedColor?.value ?? COLOR_OPTIONS[0].value,
            selectedDesign: initialSelectedDesign,
            readerType: "physical",
        },
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [selectedCollection, setSelectedCollection] = useState<BookmarkCollectionValue>(initialSelectedCollection);
    const submissionInFlightRef = useRef(false);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    const readerType = watch("readerType");
    const selectedColor = watch("selectedColor");

    const onSubmit = async (data: FormData) => {
        if (submissionInFlightRef.current) return;
        submissionInFlightRef.current = true;
        setIsSubmitting(true);
        setSubmitError(null);

        try {
            // Find the color name from COLOR_OPTIONS
            const colorName = colorOptions.find((color) => color.value === data.selectedColor)?.name || "";
            const collectionName = isBookmarksSet
                ? t(BOOKMARK_COLLECTIONS.find((option) => option.value === selectedCollection)?.labelKey ?? "", { lng: "en" })
                : "";
            const selectedProductOption = isToteBags
                ? data.selectedDesign
                : isBookmarksSet
                    ? collectionName
                    : colorName;

            // Build the payload for Google Apps Script
            const payload: Record<string, string | undefined> = {
                name: data.fullName,
                email: data.email,
                productType: productType,
                sheetName: isToteBags ? "tote bags" : undefined,
                address: data.shippingAddress,
                city: data.city,
                zip: data.zipCode,
                phone: data.phoneNumber,
                // Existing Google Sheets scripts read the selection from color.
                color: selectedProductOption,
                design: isToteBags ? data.selectedDesign : undefined,
                comments: data.doubts,
                readerType: data.readerType,
                readerModel: data.readerModel,
                specifics: data.bookTitle,
                fbExtra: data.fbExtra || undefined
            };

            // Add product-specific fields
            if (isFantasyBox && data.bookTitle) {
                payload.specifics = data.bookTitle;
            }

            if (isKnittedSleeve) {
                payload.deviceType = `${data.readerType} - ${data.readerModel || ""}`;
            }

            // Send it to Google Apps Script. text/plain avoids a CORS preflight, which Apps Script cannot answer.
            const response = await fetch(
                "https://script.google.com/macros/s/AKfycbzvslkHnJok9YBGbfGugHtvamVEYjcRrf5Ffkv8s-bfunjnhi3rIsntFvhdn6JeTjU/exec",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "text/plain;charset=utf-8",
                    },
                    body: JSON.stringify(payload),
                }
            );
            const result: { status?: string } = await response.json();
            if (!response.ok || result.status !== "success") {
                throw new Error("Request rejected by Apps Script");
            }

            trackQuoteRequestSubmitted(analyticsProductId);
            // Set success state
            setIsSuccess(true);
        } catch (error) {
            console.error("Form submission error:", error);
            setSubmitError(t("errors.submit"));
            setIsSubmitting(false);
            submissionInFlightRef.current = false;
        }
    };

    const isFantasyBox = productType.includes("FantasyBox");
    const isKnittedSleeve = productType.includes("Knitted Sleeve");
    const isBookmarksSet = productType.toLowerCase().includes("bookmark");
    const isToteBags = productType.toLowerCase().includes("tote");

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <div className="fb-card w-full max-w-2xl max-h-[90vh] flex flex-col">
                    {isSuccess ? (
                        // Success Screen
                        <div className="bg-[var(--fb-section-peach)] flex flex-col items-center justify-center p-8 h-full rounded-lg">
                            <CheckCircle className="w-16 h-16 text-green-600 mb-4" />

                            <h2 className="fb-heading text-2xl text-center mb-4">{t("success.title")}</h2>

                            <p className="text-center text-gray-700 mb-8 max-w-md">
                                {t("success.message")}
                            </p>

                            <FantasyButton variant="coffee" onClick={onClose}>
                                {t("success.close")}
                            </FantasyButton>
                        </div>
                    ) : (
                        <>
                            <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-gray-200 bg-[var(--fb-tan)]">

                                <h2 className="fb-heading text-2xl">{t("header.title", { productType: productLabel })}</h2>

                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                    aria-label={t("header.closeAriaLabel")}
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6 overflow-y-auto">
                                <input
                                    type="text"
                                    className="fb-hp"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    aria-hidden="true"
                                    {...register("fbExtra")}
                                />

                                {/* Shipment Details Section */}
                                <div>
                                    <h3 className="fb-heading text-lg mb-4">{t("sections.shipmentDetails")}</h3>

                                    <div className="space-y-4">
                                        {/* Full Name */}
                                        <div>
                                            <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                                                {t("fields.fullName.label")} *
                                            </label>
                                            <input
                                                id="fullName"
                                                maxLength={120}
                                                placeholder={t("fields.fullName.placeholder")}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                                {...register("fullName", { required: t("fields.fullName.required"), validate: (value) => isNotBlank(value) || t("fields.fullName.required") })}
                                            />
                                            {errors.fullName && (
                                                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                                            )}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium mb-2">
                                                {t("fields.email.label")} *
                                            </label>
                                            <input
                                                id="email"
                                                maxLength={160}
                                                type="email"
                                                placeholder={t("fields.email.placeholder")}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                                {...register("email", {
                                                    required: t("fields.email.required"),
                                                    pattern: {
                                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                        message: t("fields.email.invalid"),
                                                    },
                                                })}
                                            />
                                            {errors.email && (
                                                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                            )}
                                        </div>

                                        {/* Shipping Address */}
                                        <div>
                                            <label htmlFor="shippingAddress" className="block text-sm font-medium mb-2">
                                                {t("fields.shippingAddress.label")} *
                                            </label>
                                            <input
                                                id="shippingAddress"
                                                maxLength={250}
                                                placeholder={t("fields.shippingAddress.placeholder")}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                                {...register("shippingAddress", { required: t("fields.shippingAddress.required"), validate: (value) => isNotBlank(value) || t("fields.shippingAddress.required") })}
                                            />
                                            {errors.shippingAddress && (
                                                <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.message}</p>
                                            )}
                                        </div>

                                        {/* City and ZIP Code */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="city" className="block text-sm font-medium mb-2">
                                                    {t("fields.city.label")} *
                                                </label>
                                                <input
                                                    id="city"
                                                    maxLength={100}
                                                    placeholder={t("fields.city.placeholder")}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                                    {...register("city", { required: t("fields.city.required"), validate: (value) => isNotBlank(value) || t("fields.city.required") })}
                                                />
                                                {errors.city && (
                                                    <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label htmlFor="zipCode" className="block text-sm font-medium mb-2">
                                                    {t("fields.zipCode.label")} *
                                                </label>
                                                <input
                                                    id="zipCode"
                                                    maxLength={20}
                                                    placeholder={t("fields.zipCode.placeholder")}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                                    {...register("zipCode", { required: t("fields.zipCode.required"), validate: (value) => isNotBlank(value) || t("fields.zipCode.required") })}
                                                />
                                                {errors.zipCode && (
                                                    <p className="text-red-500 text-sm mt-1">{errors.zipCode.message}</p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Phone Number */}
                                        <div>
                                            <label htmlFor="phoneNumber" className="block text-sm font-medium mb-2">
                                                {t("fields.phoneNumber.label")} *
                                            </label>
                                            <input
                                                id="phoneNumber"
                                                maxLength={30}
                                                placeholder={t("fields.phoneNumber.placeholder")}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                                {...register("phoneNumber", { required: t("fields.phoneNumber.required"), validate: (value) => isNotBlank(value) || t("fields.phoneNumber.required") })}
                                            />
                                            {errors.phoneNumber && (
                                                <p className="text-red-500 text-sm mt-1">{errors.phoneNumber.message}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Product-Specific Fields */}
                                {isFantasyBox && (
                                    <div>
                                        <h3 className="fb-heading text-lg mb-4">{t("sections.bookSelection")}</h3>
                                        <label htmlFor="bookTitle" className="block text-sm font-medium mb-2">
                                            {t("fields.bookTitle.label")} *
                                        </label>
                                        <textarea
                                            id="bookTitle"
                                            maxLength={1000}
                                            placeholder={t("fields.bookTitle.placeholder")}
                                            rows={3}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                            {...register("bookTitle", {
                                                required: t("fields.bookTitle.required"),
                                                validate: (value) => isNotBlank(value) || t("fields.bookTitle.required"),
                                            })}
                                        />
                                        {errors.bookTitle && (
                                            <p className="text-red-500 text-sm mt-1">{errors.bookTitle.message}</p>
                                        )}
                                    </div>
                                )}

                                {isKnittedSleeve && (
                                    <div className="space-y-4">
                                        <h3 className="fb-heading text-lg mb-4">{t("sections.readerType")}</h3>
                                        <div className="space-y-3">
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    value="physical"
                                                    {...register("readerType", { required: t("fields.readerType.required") })}
                                                    className="w-4 h-4"
                                                />
                                                <span className="text-sm font-medium">{t("fields.readerType.physical")}</span>
                                            </label>
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    value="electronic"
                                                    {...register("readerType", { required: t("fields.readerType.required") })}
                                                    className="w-4 h-4"
                                                />
                                                <span className="text-sm font-medium">{t("fields.readerType.electronic")}</span>
                                            </label>
                                        </div>

                                        {readerType === "electronic" && (
                                            <div>
                                                <label htmlFor="readerModel" className="block text-sm font-medium mb-2">
                                                    {t("fields.readerModel.label")} *
                                                </label>
                                                <input
                                                    id="readerModel"
                                                    maxLength={100}
                                                    placeholder={t("fields.readerModel.placeholder")}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                                    {...register("readerModel", {
                                                        required: readerType === "electronic" ? t("fields.readerModel.required") : false,
                                                    })}
                                                />
                                                {errors.readerModel && (
                                                    <p className="text-red-500 text-sm mt-1">{errors.readerModel.message}</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Color / Collection / Tote Design Selector */}
                                {isToteBags ? (
                                    <div>
                                        <h3 className="fb-heading text-lg mb-4">{t("sections.chooseToteDesign")}</h3>
                                        <div className="fb-tote-design-grid">
                                            {TOTE_DESIGN_OPTIONS.map((option) => (
                                                <label key={option.value} className="fb-tote-design-option">
                                                    <input
                                                        type="radio"
                                                        value={option.value}
                                                        {...register("selectedDesign", { required: t("fields.toteDesign.required") })}
                                                        className="fb-tote-design-input"
                                                    />
                                                    <span className="fb-tote-design-card">
                                                        <img
                                                            src={option.image.src}
                                                            width={option.image.width}
                                                            height={option.image.height}
                                                            alt={t(option.labelKey)}
                                                            loading="lazy"
                                                            decoding="async"
                                                        />
                                                        <span className="fb-tote-design-label">{t(option.labelKey)}</span>
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                        {errors.selectedDesign && (
                                            <p className="text-red-500 text-sm mt-2">{errors.selectedDesign.message}</p>
                                        )}
                                    </div>
                                ) : isBookmarksSet ? (
                                    <div>
                                        <h3 className="fb-heading text-lg mb-4">{t("sections.chooseCollection")}</h3>
                                        <div className="fb-bookmark-collection-grid">
                                            {BOOKMARK_COLLECTIONS.map((option) => (
                                                <button
                                                    key={option.value}
                                                    type="button"
                                                    className={`fb-bookmark-collection-option${selectedCollection === option.value ? " is-selected" : ""}`}
                                                    aria-pressed={selectedCollection === option.value}
                                                    onClick={() => setSelectedCollection(option.value)}
                                                >
                                                    <img
                                                        src={option.image.src}
                                                        width={option.image.width}
                                                        height={option.image.height}
                                                        alt=""
                                                        loading="lazy"
                                                        decoding="async"
                                                    />
                                                    <span>{t(option.labelKey)}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ) : hideColorSelector ? (
                                    <input
                                        type="hidden"
                                        value={initialSelectedColor?.value ?? COLOR_OPTIONS[0].value}
                                        {...register("selectedColor", { required: t("fields.selectedColor.required") })}
                                    />
                                ) : (
                                    <div>
                                        <h3 className="fb-heading text-lg mb-4">{t("sections.chooseColor")}</h3>
                                        <div className="grid grid-cols-5 gap-3">
                                            {COLOR_OPTIONS.map((color) => (
                                                <label
                                                    key={color.value}
                                                    className="flex flex-col items-center gap-2 cursor-pointer group"
                                                >
                                                    <input
                                                        type="radio"
                                                        value={color.value}
                                                        {...register("selectedColor", { required: t("fields.selectedColor.required") })}
                                                        className="hidden"
                                                    />
                                                    <div
                                                        className={`w-12 h-12 rounded-lg border-2 transition-all ${
                                                            selectedColor === color.value
                                                                ? "border-amber-900 scale-110 ring-2 ring-amber-300"
                                                                : "border-gray-300 group-hover:border-amber-600"
                                                        }`}
                                                        style={{ backgroundColor: color.value }}
                                                    />
                                                    <span className="text-xs text-center font-medium text-gray-700">
                                                        {color.name}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                        {errors.selectedColor && (
                                            <p className="text-red-500 text-sm mt-2">{errors.selectedColor.message}</p>
                                        )}
                                    </div>
                                )}

                                {/* Doubts/Comments */}
                                <div>
                                    <h3 className="fb-heading text-lg mb-4">{t("sections.doubtsOrComments")}</h3>
                                    <textarea
                                        placeholder={t("fields.doubts.placeholder")}
                                        maxLength={2000}
                                        rows={4}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                                        {...register("doubts")}
                                    />
                                </div>

                                {/* Error Message */}
                                {submitError && (
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                        <p className="text-red-600 text-sm">{submitError}</p>
                                    </div>
                                )}

                                <details className="fb-data-use">
                                    <summary>{t("dataUse.title")}</summary>
                                    <p>{t("dataUse.purpose")}</p>
                                    <p>{t("dataUse.legalBasis")}</p>
                                    <p>{t("dataUse.retention")}</p>
                                    <p>{t("dataUse.recipients")}</p>
                                    <p>{t("dataUse.rights")}</p>
                                    <p>{t("dataUse.complaint")}</p>
                                </details>

                                {/* Submit Button */}
                                <div className="pt-4">
                                    <FantasyButton
                                        variant="coffee"
                                        type="submit"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? t("actions.sending") : t("actions.submit")}
                                    </FantasyButton>
                                </div>
                            </form>
                        </>
                    )}
                </div>
        </div>
    );
}



