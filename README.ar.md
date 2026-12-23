<div dir="rtl" lang="ar">

# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> بنيان

<!-- film -->
![عشر ثوان من بنيان: جوابان عن مرفق مياه ثم يظهر مخططه، وتهديد واحد معلم بالأحمر ومعه ما يوقفه](docs/about/flow-ar.gif)

تصاميم أمنية جاهزة، ومستشار يقترح ما يناسب نظامك منها.

**[افتح الأداة](https://bunyan.3li.info/?lang=ar)** | [كيف يعمل](https://bunyan.3li.info/about/ar/) | [English](README.md)
<!-- /film -->

[![CI](https://github.com/SiteQ8/Bunyan/actions/workflows/ci.yml/badge.svg)](https://github.com/SiteQ8/Bunyan/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/SiteQ8/Bunyan)](https://github.com/SiteQ8/Bunyan/releases) [![License](https://img.shields.io/github/license/SiteQ8/Bunyan)](LICENSE)

بنيان دليل وفهرس يضم 32 نمطا ومستشار للتصميم في معمارية الأمن السيبراني، وهو مكتوب بالعربية والإنجليزية لمن يصمم الأنظمة أو يراجعها أو يتعلم ذلك، واسمه من صورة البنيان الذي يشد بعضه بعضا.

## مستشار التصميم

افتح [bunyan.3li.info](https://bunyan.3li.info/?lang=ar) وأجب عن تسعة أسئلة عن نظامك، وهذا ما يقدمه لك المستشار:

- يقترح الأنماط التي يحتاج إليها التصميم مع سبب كل منها
- يرسمها مخططا معماريا، فالمناطق غرف ومواضع تطبيق السياسة أبواب والخدمات المشتركة أساسات
- يسرد التهديدات التي تبدأ بنمذجتها، ويبين بالأحمر على المخطط ما يتصدى لكل منها
- يسلمك التصميم رابطا أو لوحة مطبوعة أو ملخصا بصيغة Markdown

يعمل المستشار داخل متصفحك ولا يرسل ما تكتبه إلى أي مكان، وعلى الهاتف يرسم المخطط عموديا لتبقى تسمياته مقروءة، ومن لوحة المفاتيح تتنقل بين عناصره بمفاتيح الأسهم.

| نمط مع رسمه | تهديد معلم على المخطط |
| --- | --- |
| ![نمط الوصول وفق انعدام الثقة مع رسمه](media/pattern-ar.png) | ![تهديد الصلاحيات في واجهات البرمجة معلما بالأحمر على المخطط](media/markup-ar.png) |

## ما الذي يضمه المشروع

| الجزء | ما فيه |
| --- | --- |
| [الدليل](handbook/ar/01-what-security-architecture-is.md) | سبعة فصول من تعريف التخصص إلى مسار التعلم |
| [الأنماط](patterns/ar/README.md) | الأنماط وعددها 32 بضوابط على ثلاثة مستويات، مرتبطة بمعياري NIST SP 800-53 Rev 5 وISO/IEC 27001:2022، وبما يقابل الضابط في CIS Controls v8.1 إن وجد |
| [تمارين التصميم](katas/ar/K01-mobile-banking.md) | ستة سيناريوهات مع إجابات نموذجية |
| [القوالب](templates/ar/security-architecture-document.md) | وثيقة للمعمارية وورقة عمل لنمذجة التهديدات وسجل للقرار وقائمة تحقق للمراجعة |
| [المصطلحات](glossary/ar.md) | المصطلحات المستخدمة في المشروع باللغتين |
| [الاختبار](https://bunyan.3li.info/?lang=ar#quiz) | عشرة أسئلة في كل جولة من الأنماط والتهديدات |

## من أين تبدأ

1. اقرأ [ما المقصود بمعمارية الأمن السيبراني](handbook/ar/01-what-security-architecture-is.md) و[مبادئ التصميم](handbook/ar/02-design-principles.md).
2. ضع نظاما تعرفه في [مستشار التصميم](https://bunyan.3li.info/?lang=ar).
3. اقرأ الأنماط التي يقترحها، ثم جرب [التمرين الأول](katas/ar/K01-mobile-banking.md) قبل أن تقرأ إجابته.
4. استخدم [القوالب](templates/ar/security-architecture-document.md) في عملك.

## الأنماط

<!-- patterns:start -->

| الرقم | النمط | المجال |
| --- | --- | --- |
| P01 | [الوصول وفق انعدام الثقة](patterns/ar/P01-zero-trust-access.md) | الهوية |
| P02 | [الهوية مركز التحكم](patterns/ar/P02-identity-control-plane.md) | الهوية |
| P03 | [الصلاحيات الحساسة في طبقات](patterns/ar/P03-tiered-privileged-access.md) | الهوية |
| P04 | [تجزئة الشبكة والتجزئة الدقيقة](patterns/ar/P04-segmentation.md) | الشبكة |
| P05 | [حافة إنترنت محمية وحركة صادرة مضبوطة](patterns/ar/P05-internet-edge-and-egress.md) | الشبكة |
| P06 | [بيئة تأسيسية سحابية بحواجز حماية](patterns/ar/P06-cloud-landing-zone.md) | المنصة |
| P07 | [بوابة واجهات البرمجة والتحقق من الصلاحيات على كل كائن](patterns/ar/P07-api-security.md) | التطبيقات |
| P08 | [الأسرار والمفاتيح وهوية أحمال العمل](patterns/ar/P08-secrets-keys-workload-identity.md) | المنصة |
| P09 | [حماية محورها البيانات](patterns/ar/P09-data-centric-protection.md) | البيانات |
| P10 | [بيانات الرصد ومسار الكشف](patterns/ar/P10-detection-telemetry.md) | العمليات |
| P11 | [سلسلة إمداد برمجيات موثوقة](patterns/ar/P11-software-supply-chain.md) | التطبيقات |
| P12 | [استعادة صامدة أمام برمجيات الفدية](patterns/ar/P12-resilient-recovery.md) | العمليات |
| P13 | [المناطق والقنوات في التقنيات التشغيلية](patterns/ar/P13-ot-zones-and-conduits.md) | التقنيات التشغيلية |
| P14 | [حواجز الحماية لتطبيقات نماذج اللغة والوكلاء الذكيين](patterns/ar/P14-llm-application-guardrails.md) | الذكاء الاصطناعي |
| P15 | [النطاق المعزول الخاضع للتنظيم](patterns/ar/P15-regulated-enclave.md) | البيانات |
| P16 | [حواجز الحماية لمنصات الحاويات](patterns/ar/P16-container-platform-guardrails.md) | المنصة |
| P17 | [هوية العملاء وحماية حساباتهم](patterns/ar/P17-customer-identity.md) | الهوية |
| P18 | [حماية البريد الإلكتروني وأدوات التعاون](patterns/ar/P18-email-and-collaboration.md) | بيئة العمل |
| P19 | [نقاط نهاية مدارة ومحصنة](patterns/ar/P19-managed-endpoints.md) | بيئة العمل |
| P20 | [حافة الخدمات الأمنية للمستخدمين أينما كانوا](patterns/ar/P20-security-service-edge.md) | بيئة العمل |
| P21 | [إدارة مستمرة للانكشاف](patterns/ar/P21-exposure-management.md) | العمليات |
| P22 | [توافر يصمد بين المواقع](patterns/ar/P22-resilient-availability.md) | العمليات |
| P23 | [مرونة التشفير والجاهزية لما بعد الحوسبة الكمية](patterns/ar/P23-crypto-agility.md) | البيانات |
| P24 | [الجاهزية للتحقيق الرقمي والاستجابة للحوادث](patterns/ar/P24-forensic-readiness.md) | العمليات |
| P25 | [ضوابط بيئات البرمجيات كخدمة](patterns/ar/P25-saas-guardrails.md) | المنصة |
| P26 | [تبادل آمن للبيانات مع الشركاء](patterns/ar/P26-partner-data-exchange.md) | البيانات |
| P27 | [حماية تطبيقات الهاتف](patterns/ar/P27-mobile-app-protection.md) | التطبيقات |
| P28 | [دورة حياة التطوير الآمن](patterns/ar/P28-secure-development.md) | التطبيقات |
| P29 | [وكلاء ذكاء اصطناعي يستخدمون الأدوات](patterns/ar/P29-ai-agents.md) | الذكاء الاصطناعي |
| P30 | [السحابة السيادية وتوطين البيانات](patterns/ar/P30-sovereign-cloud.md) | المنصة |
| P31 | [رصد تهديدات الهوية والاستجابة لها](patterns/ar/P31-identity-threat-detection.md) | الهوية |
| P32 | [توقيع المعاملات في المدفوعات](patterns/ar/P32-transaction-signing.md) | التطبيقات |

<!-- patterns:end -->

## كيف يراجع المحتوى

الأنماط والمصطلحات والمستشار ملفات بيانات تقرؤها الاختبارات عند كل تغيير:

- يشير كل ضابط إلى عناصر موجودة في فهارس NIST وCIS وISO، وكل مرجع من ATT&CK وOWASP موجود في فهرسه.
- لكل نص إنجليزي نظير عربي بالبنية نفسها والأرقام نفسها.
- تبنى صفحات الأنماط والمصطلحات وبيانات الموقع من ملفات البيانات، ويخفق الفحص إذا اختلفت عنها.
- يجرب المستشار على أنظمة واقعية وعلى مئات الأنظمة العشوائية، ولا يظهر على المخطط شيء دون النمط الذي يفرضه.
- تفتح مهمة أسبوعية كل رابط خارجي.

لتصحيح ضابط أو إضافة نمط اقرأ [دليل المساهمة](CONTRIBUTING.ar.md) أولا.

## الحدود

يعمل المستشار من تسع إجابات، فما يقدمه بداية لتصميم أو مراجعة وليس تقييما لنظام، والربط بمعايير NIST وCIS وISO قراءة هذا المشروع لتلك الوثائق، لذلك قارنه بالنصوص الرسمية قبل أن تعتمد عليه في تدقيق.

## شغله بنفسك

```sh
git clone https://github.com/SiteQ8/Bunyan.git
cd Bunyan
npm test
npm run build
python3 -m http.server 8000 --directory docs
```

يحتاج المشروع إلى Node.js 22 أو ما بعده دون أي حزم خارجية، والموقع مكتوب بلغات HTML وCSS وJavaScript في المجلد docs.

## أدوات ذات صلة

- يرسم [معمار](https://siteq8.github.io/Mimar/) النظام ويحلل تهديداته بطريقة STRIDE داخل المتصفح.
- تكتب في [حصن](https://siteq8.github.io/Hisn/) المخططات الأمنية كما تكتب الشيفرة.
- يعدك [رفيق دراسة SC-100](https://siteq8.github.io/SC-100/) لاختبار معماري الأمن السيبراني من مايكروسوفت.

<!-- about -->
## في كتابي

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

تدخل أنماط كاملة من بنيان مع رسومها في فصل المعمارية الأمنية من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، ومرفق المياه الذي في العرض تمرين في فصل أمن الأنظمة الصناعية وإنترنت الأشياء، وكل نوع جديد من الأنظمة يكتب نمطه هنا أولا ثم يدخل الكتاب.

بنيان من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">
<!-- /about -->

## الترخيص

برخصة MIT، ونصها في [LICENSE](LICENSE).

</div>
