import { getPublicProducts } from "@/server/products/queries";
import { getPublicServices } from "@/server/services/queries";
import type { Locale } from "@/shared/i18n/config";
import { getT } from "@/shared/i18n/dictionaries";

import type { ContactWizardProps } from "./types";

export async function getWizardProps(
  locale: Locale,
): Promise<ContactWizardProps> {
  const t = getT(locale);
  const labels = t.contact.wizard;
  const [services, allProducts] = await Promise.all([
    getPublicServices(locale),
    getPublicProducts(locale),
  ]);

  const products = allProducts.filter((product) => !product.comingSoon);

  const serviceInterest = {
    value: "service",
    label: labels.interest.service,
    description: labels.interest.serviceDescription,
  };

  const productInterest = {
    value: "product",
    label: labels.interest.product,
    description: labels.interest.productDescription,
  };

  return {
    locale,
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
        ...(services.length > 0 ? [serviceInterest] : []),
        ...(products.length > 0 ? [productInterest] : []),
      ],
      services: services.map((service) => ({
        value: service.id,
        label: service.title,
        description: service.description,
      })),
      products: products.map((product) => ({
        value: product.id,
        label: product.title,
        description: product.description,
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
