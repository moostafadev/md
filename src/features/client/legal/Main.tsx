import { Card } from "@/components/custom/card";
import { Reveal } from "@/components/custom/reveal";
import { PageHeading } from "@/features/client/PageHeading";
import type { Locale } from "@/shared/i18n/config";

export type LegalPageKind = "privacy" | "terms" | "cookies";

type LegalDocument = {
  eyebrow: string;
  title: string;
  description: string;
  sections: {
    title: string;
    paragraphs: string[];
  }[];
};

const documents: Record<Locale, Record<LegalPageKind, LegalDocument>> = {
  ar: {
    privacy: {
      eyebrow: "معلومات قانونية",
      title: "سياسة الخصوصية",
      description:
        "توضح هذه الصفحة المعلومات التي قد تتم معالجتها عند استخدامك للموقع.",
      sections: [
        {
          title: "المعلومات التي تتم معالجتها",
          paragraphs: [
            "الموقع معرض أعمال شخصي، ولا يوفر حاليًا حسابات مستخدمين أو نماذج تواصل أو أدوات تحليل سلوكي.",
            "قد يعالج مزود استضافة الموقع بيانات تقنية أساسية، مثل عنوان IP ونوع المتصفح والصفحات المطلوبة ووقت الزيارة، لتقديم الموقع وحمايته. وتخضع تفاصيل السجلات ومدة الاحتفاظ بها لسياسات مزود الاستضافة.",
          ],
        },
        {
          title: "تفضيلات المظهر",
          paragraphs: [
            "يحفظ الموقع اختيار المظهر (فاتح أو داكن أو حسب إعداد الجهاز) في مساحة التخزين المحلية لمتصفحك لتذكر تفضيلك. هذه المعلومة لا تُرسل إلى الموقع كجزء من نموذج أو حساب، ويمكن حذفها من إعدادات المتصفح.",
          ],
        },
        {
          title: "الروابط الخارجية",
          paragraphs: [
            "قد يحتوي الموقع على روابط لخدمات خارجية، مثل منصات التواصل الاجتماعي. عند فتحها، تصبح معالجة بياناتك خاضعة لسياسات تلك الخدمات، وليس لهذه السياسة.",
          ],
        },
        {
          title: "التواصل والتحديثات",
          paragraphs: [
            "لا يخزن الموقع حاليًا بيانات تُرسل عبر نموذج تواصل. إذا تواصلت عبر خدمة خارجية مرتبطة بالموقع، فستعالج تلك الخدمة بياناتك وفق سياساتها.",
            "قد تُحدّث هذه السياسة عند تغيّر وظائف الموقع. ستُنشر النسخة الأحدث في هذه الصفحة.",
          ],
        },
      ],
    },
    terms: {
      eyebrow: "معلومات قانونية",
      title: "شروط الاستخدام",
      description: "توضح هذه الشروط قواعد استخدام موقع معرض الأعمال ومحتواه.",
      sections: [
        {
          title: "الغرض من الموقع",
          paragraphs: [
            "يعرض الموقع معلومات عن صاحبه وخدماته ومشاريعه. بعض المشاريع أو الصور أو الشروحات قد تكون نماذج تصورية، ولا يعني عرضها أنها خدمة متاحة أو منتج جاهز للاستخدام.",
          ],
        },
        {
          title: "الاستخدام المقبول",
          paragraphs: [
            "يُرجى استخدام الموقع بطريقة مشروعة، وعدم محاولة تعطيله أو الوصول غير المصرح به إلى أنظمته أو إساءة استخدام محتواه أو الروابط الخارجية.",
          ],
        },
        {
          title: "المحتوى والملكية",
          paragraphs: [
            "ما لم يُذكر خلاف ذلك، تعود حقوق محتوى الموقع وتصميمه إلى صاحبه أو إلى أصحاب الحقوق المعنيين. لا تمنحك زيارة الموقع حق نسخ المحتوى أو إعادة نشره أو استخدامه تجاريًا دون إذن، مع مراعاة الحقوق التي يكفلها القانون.",
          ],
        },
        {
          title: "التوفر والروابط الخارجية",
          paragraphs: [
            "يُقدّم الموقع ومحتواه كما هو، وقد يتغير أو يتوقف مؤقتًا. الروابط الخارجية مقدمة للتسهيل، ولا يتحكم الموقع في محتواها أو ممارساتها.",
          ],
        },
        {
          title: "التغييرات",
          paragraphs: [
            "قد تُحدّث هذه الشروط عند الحاجة، ويُعد استمرار استخدام الموقع بعد نشر التحديث موافقة على النسخة المنشورة.",
          ],
        },
      ],
    },
    cookies: {
      eyebrow: "معلومات قانونية",
      title: "ملفات تعريف الارتباط والتخزين المحلي",
      description:
        "تشرح هذه الصفحة استخدام ملفات تعريف الارتباط والتخزين في المتصفح على الموقع.",
      sections: [
        {
          title: "ملفات تعريف الارتباط",
          paragraphs: [
            "لا يضبط الموقع حاليًا ملفات تعريف ارتباط للإعلانات أو التحليلات وفق وظائفه الحالية. قد تستخدم خدمات الاستضافة أو المواقع الخارجية المرتبطة تقنيات خاصة بها وتخضع لسياساتها.",
          ],
        },
        {
          title: "التخزين المحلي",
          paragraphs: [
            "يستخدم الموقع التخزين المحلي في متصفحك لحفظ تفضيل المظهر (فاتح أو داكن أو حسب إعداد الجهاز). لا يُعد هذا ملف تعريف ارتباط، ويمكنك مسحه من إعدادات المتصفح.",
          ],
        },
        {
          title: "إدارة البيانات",
          paragraphs: [
            "يمكنك حذف بيانات التخزين المحلي أو منع استخدامها من إعدادات المتصفح. قد يؤدي ذلك إلى عدم تذكر الموقع لاختيار المظهر في الزيارات التالية.",
          ],
        },
      ],
    },
  },
  en: {
    privacy: {
      eyebrow: "Legal information",
      title: "Privacy Policy",
      description:
        "This page explains what information may be processed when you use this website.",
      sections: [
        {
          title: "Information processed",
          paragraphs: [
            "This is a personal portfolio. It currently does not provide user accounts, contact forms, or behavioral analytics.",
            "The hosting provider may process basic technical data, such as IP address, browser type, requested pages, and visit time, to deliver and protect the site. Log details and retention periods depend on the hosting provider's policies.",
          ],
        },
        {
          title: "Appearance preferences",
          paragraphs: [
            "The site stores your appearance choice (light, dark, or system) in your browser's local storage so it can remember your preference. This information is not submitted to the site through an account or form and can be removed in your browser settings.",
          ],
        },
        {
          title: "External links",
          paragraphs: [
            "The site may link to external services, including social media platforms. When you visit them, their own privacy policies apply to their processing of your data.",
          ],
        },
        {
          title: "Contact and updates",
          paragraphs: [
            "The site currently does not store information submitted through a contact form. If you contact the owner through a linked third-party service, that service processes your information under its own policies.",
            "This policy may be updated when site features change. The latest version will be posted on this page.",
          ],
        },
      ],
    },
    terms: {
      eyebrow: "Legal information",
      title: "Terms of Use",
      description:
        "These terms describe the rules for using this portfolio website and its content.",
      sections: [
        {
          title: "Purpose of this website",
          paragraphs: [
            "This site presents information about its owner, services, and projects. Some projects, images, or descriptions may be concepts; showing them does not mean they are available services or production-ready products.",
          ],
        },
        {
          title: "Acceptable use",
          paragraphs: [
            "Please use the site lawfully. Do not attempt to disrupt it, gain unauthorized access to its systems, misuse its content, or abuse external links.",
          ],
        },
        {
          title: "Content and ownership",
          paragraphs: [
            "Unless stated otherwise, site content and design belong to the owner or their respective rights holders. Visiting the site does not grant permission to copy, republish, or commercially use its content without authorization, subject to rights provided by law.",
          ],
        },
        {
          title: "Availability and external links",
          paragraphs: [
            "The site and its content are provided as is and may change or become temporarily unavailable. External links are provided for convenience; this site does not control their content or practices.",
          ],
        },
        {
          title: "Changes",
          paragraphs: [
            "These terms may be updated as needed. Continued use of the site after an update is posted means you accept the published version.",
          ],
        },
      ],
    },
    cookies: {
      eyebrow: "Legal information",
      title: "Cookies and Local Storage",
      description:
        "This page explains how cookies and browser storage are used on this website.",
      sections: [
        {
          title: "Cookies",
          paragraphs: [
            "The site currently does not set advertising or analytics cookies through its own features. Hosting providers or linked external websites may use their own technologies under their respective policies.",
          ],
        },
        {
          title: "Local storage",
          paragraphs: [
            "The site uses your browser's local storage to remember your appearance preference (light, dark, or system). This is not a cookie and can be cleared in your browser settings.",
          ],
        },
        {
          title: "Managing stored data",
          paragraphs: [
            "You can remove local storage data or restrict its use through your browser settings. If you do, the site may no longer remember your appearance choice on future visits.",
          ],
        },
      ],
    },
  },
};

export function getLegalDocument(locale: Locale, kind: LegalPageKind) {
  return documents[locale][kind];
}

export function LegalPage({
  locale,
  kind,
}: {
  locale: Locale;
  kind: LegalPageKind;
}) {
  const document = getLegalDocument(locale, kind);

  return (
    <main className="container flex flex-1 flex-col gap-4 py-6 md:gap-6 md:py-8">
      <PageHeading
        eyebrow={document.eyebrow}
        title={document.title}
        description={document.description}
      />

      <div className="grid gap-3 md:gap-4">
        {document.sections.map((section, index) => (
          <Reveal
            key={section.title}
            immediate={index < 2}
            delay={index < 2 ? index * 0.08 : 0}
          >
            <Card className="flex flex-col gap-3 p-4 md:gap-4 md:p-5">
              <h2 className="text-xl font-semibold">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-4xl leading-8 text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </Card>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
