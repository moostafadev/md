import { PRODUCT_KEYS, SERVICE_KEYS } from "@/features/client/home/constants";
import type { Locale } from "@/shared/i18n/config";
import { getT } from "@/shared/i18n/dictionaries";

import type { ContactWizardProps } from "./types";

export function getWizardProps(locale: Locale): ContactWizardProps {
  const t = getT(locale);
  const labels = t.contact.wizard;

  return {
    labels,
    isRtl: locale === "ar",
    options: {
      clientTypes: [
        {
          value: "customer",
          label: labels.type.customer,
          description: labels.type.customerDescription,
        },
        {
          value: "company",
          label: labels.type.company,
          description: labels.type.companyDescription,
        },
      ],
      interests: [
        {
          value: "service",
          label: labels.interest.service,
          description: labels.interest.serviceDescription,
        },
        {
          value: "product",
          label: labels.interest.product,
          description: labels.interest.productDescription,
        },
      ],
      services: SERVICE_KEYS.map((key) => ({
        value: `service${key}`,
        label: t.home[`service${key}Title` as const],
        description: t.home[`service${key}Description` as const],
      })),
      products: PRODUCT_KEYS.map((key) => ({
        value: `product${key}`,
        label: t.home[`product${key}Title` as const],
        description: t.home[`product${key}Description` as const],
      })),
      companySizes: [
        { value: "small", label: labels.company.sizeSmall },
        { value: "medium", label: labels.company.sizeMedium },
        { value: "large", label: labels.company.sizeLarge },
        { value: "enterprise", label: labels.company.sizeEnterprise },
      ],
      employmentTypes: [
        { value: "fullTime", label: labels.job.fullTime },
        { value: "partTime", label: labels.job.partTime },
        { value: "contract", label: labels.job.contract },
        { value: "freelance", label: labels.job.freelance },
      ],
      workModes: [
        { value: "remote", label: labels.job.remote },
        { value: "onsite", label: labels.job.onsite },
        { value: "hybrid", label: labels.job.hybrid },
      ],
    },
  };
}
