<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Bunyan">
  </picture>
</p>
<!-- /logo -->

[العربية](README.ar.md)

# Bunyan

[![CI](https://github.com/SiteQ8/Bunyan/actions/workflows/ci.yml/badge.svg)](https://github.com/SiteQ8/Bunyan/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/SiteQ8/Bunyan)](https://github.com/SiteQ8/Bunyan/releases) [![License](https://img.shields.io/github/license/SiteQ8/Bunyan)](LICENSE)

Bunyan is a handbook, a catalogue of 32 patterns and a design advisor for security architecture. It is written in English and in Arabic, for people who design systems, review them or are learning to. The name is an Arabic word for a structure whose parts hold one another up.

![The design advisor with the plan it drew for a mobile banking platform](media/advisor-en.png)

## The design advisor

Open [bunyan.3li.info](https://bunyan.3li.info/?lang=en) and answer nine questions about your system. The advisor then:

- suggests the patterns the design needs, with the reason for each one
- draws them as a floor plan, where zones are rooms, enforcement points are doors and shared services are the foundations
- lists the threats to model first, and marks in red on the plan what stops each of them
- hands you the design as a link, a printed sheet or a brief in Markdown

It runs in your browser and sends nothing you type. On a phone the plan is drawn upright so that its labels stay readable, and from the keyboard you move through it with the arrow keys.

| A pattern and its drawing | A threat marked on the plan |
| --- | --- |
| ![The zero trust access pattern with its drawing](media/pattern-en.png) | ![The threat to API authorisation marked in red on the plan](media/markup-en.png) |

## What is inside

| Part | What it holds |
| --- | --- |
| [Handbook](handbook/en/01-what-security-architecture-is.md) | Seven chapters, from what the discipline is to a learning path |
| [Patterns](patterns/en/README.md) | The 32 patterns with controls at three levels, mapped to NIST SP 800-53 Rev 5 and ISO/IEC 27001:2022, and to CIS Controls v8.1 where a control has a match |
| [Design exercises](katas/en/K01-mobile-banking.md) | Six briefs with worked answers |
| [Templates](templates/en/security-architecture-document.md) | An architecture document, a threat model worksheet, a decision record and a review checklist |
| [Glossary](glossary/en.md) | The terms used in the project, in both languages |
| [Quiz](https://bunyan.3li.info/?lang=en#quiz) | Ten questions a round, taken from the patterns and the threats |

## Where to start

1. Read [what security architecture is](handbook/en/01-what-security-architecture-is.md) and the [design principles](handbook/en/02-design-principles.md).
2. Put a system you know through the [design advisor](https://bunyan.3li.info/?lang=en).
3. Read the patterns it suggests, then try the [first exercise](katas/en/K01-mobile-banking.md) before you read its answer.
4. Use the [templates](templates/en/security-architecture-document.md) at work.

## The patterns

<!-- patterns:start -->

| No. | Pattern | Domain |
| --- | --- | --- |
| P01 | [Zero trust access](patterns/en/P01-zero-trust-access.md) | Identity |
| P02 | [Identity as the control plane](patterns/en/P02-identity-control-plane.md) | Identity |
| P03 | [Tiered privileged access](patterns/en/P03-tiered-privileged-access.md) | Identity |
| P04 | [Segmentation and micro-segmentation](patterns/en/P04-segmentation.md) | Network |
| P05 | [Protected internet edge and controlled egress](patterns/en/P05-internet-edge-and-egress.md) | Network |
| P06 | [Cloud landing zone with guardrails](patterns/en/P06-cloud-landing-zone.md) | Platform |
| P07 | [API gateway and object-level authorisation](patterns/en/P07-api-security.md) | Application |
| P08 | [Secrets, keys, and workload identity](patterns/en/P08-secrets-keys-workload-identity.md) | Platform |
| P09 | [Data-centric protection](patterns/en/P09-data-centric-protection.md) | Data |
| P10 | [Security telemetry and detection pipeline](patterns/en/P10-detection-telemetry.md) | Operations |
| P11 | [Trusted software supply chain](patterns/en/P11-software-supply-chain.md) | Application |
| P12 | [Ransomware-resilient recovery](patterns/en/P12-resilient-recovery.md) | Operations |
| P13 | [OT zones and conduits](patterns/en/P13-ot-zones-and-conduits.md) | Industrial |
| P14 | [Guardrails for LLM applications and agents](patterns/en/P14-llm-application-guardrails.md) | AI |
| P15 | [Regulated enclave](patterns/en/P15-regulated-enclave.md) | Data |
| P16 | [Container platform guardrails](patterns/en/P16-container-platform-guardrails.md) | Platform |
| P17 | [Customer identity and account protection](patterns/en/P17-customer-identity.md) | Identity |
| P18 | [Email and collaboration protection](patterns/en/P18-email-and-collaboration.md) | Workplace |
| P19 | [Managed and hardened endpoints](patterns/en/P19-managed-endpoints.md) | Workplace |
| P20 | [Security service edge for users anywhere](patterns/en/P20-security-service-edge.md) | Workplace |
| P21 | [Continuous exposure management](patterns/en/P21-exposure-management.md) | Operations |
| P22 | [Resilient availability across sites](patterns/en/P22-resilient-availability.md) | Operations |
| P23 | [Cryptographic agility and post-quantum readiness](patterns/en/P23-crypto-agility.md) | Data |
| P24 | [Forensic readiness and incident response](patterns/en/P24-forensic-readiness.md) | Operations |
| P25 | [SaaS tenant guardrails](patterns/en/P25-saas-guardrails.md) | Platform |
| P26 | [Secure data exchange with partners](patterns/en/P26-partner-data-exchange.md) | Data |
| P27 | [Mobile application protection](patterns/en/P27-mobile-app-protection.md) | Application |
| P28 | [Secure development lifecycle](patterns/en/P28-secure-development.md) | Application |
| P29 | [AI agents that use tools](patterns/en/P29-ai-agents.md) | AI |
| P30 | [Sovereign cloud and data residency](patterns/en/P30-sovereign-cloud.md) | Platform |
| P31 | [Identity threat detection and response](patterns/en/P31-identity-threat-detection.md) | Identity |
| P32 | [Transaction signing for payments](patterns/en/P32-transaction-signing.md) | Application |

<!-- patterns:end -->

## How the content is checked

The patterns, the glossary and the advisor are data files, and the tests read them on every change:

- Every control points to entries that exist in the NIST, CIS and ISO catalogues, and every ATT&CK and OWASP reference is in its catalogue.
- Every English text has an Arabic twin with the same structure and the same numbers.
- The pattern pages, the glossary pages and the website data are built from the data files, and a check fails when they differ.
- The advisor is run on realistic systems and on hundreds of random ones, and nothing may appear on the plan without the pattern that enforces it.
- A weekly job opens every external link.

To correct a control or add a pattern, read the [contributing guide](CONTRIBUTING.md) first.

## Limits

The advisor works from nine answers. What it gives you is a starting point for a design or a review, not an assessment of a system. The mappings to NIST, CIS and ISO are this project's own reading of those documents, so check them against the official texts before you rely on them in an audit.

## Run it yourself

```sh
git clone https://github.com/SiteQ8/Bunyan.git
cd Bunyan
npm test
npm run build
python3 -m http.server 8000 --directory docs
```

The project needs Node.js 22 or later and has no dependencies. The website is plain HTML, CSS and JavaScript in the docs folder.

## Related tools

- [Mimar](https://siteq8.github.io/Mimar/) draws a system and models its threats with STRIDE in the browser.
- [Hisn](https://siteq8.github.io/Hisn/) writes security blueprints as code.
- The [SC-100 study companion](https://siteq8.github.io/SC-100/) prepares you for the Microsoft Cybersecurity Architect exam.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Bunyan is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). Every new kind of system, such as agents that use tools, gets a pattern in Bunyan that is written and tested. The chapter takes its drawing from there, and the decisions to record. It adds:

- The threats to start from for each kind of system, and a worksheet to model them (chapter 5, Principles of Security Engineering and Risk)
- Whole patterns for the architecture chapter, each with its problem, its drawing and controls at three levels (chapter 11, Security Architecture in Practice)
- A drawing of the zero trust access broker, with the tests that show it works (chapter 12, Zero Trust Architecture)
- An exercise on a water utility whose vendors connect from outside, with a worked answer (chapter 14, Critical Infrastructure and Operational Technology)

The [About page](https://bunyan.3li.info/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

بنيان دليل في معمارية الأمن السيبراني، فيه فهرس من 32 نمطا ومستشار يعينك على التصميم، وهو لمن يصمم الأنظمة أو يراجعها أو يتعلم ذلك.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

كل نوع جديد من الأنظمة، كالوكلاء البرمجيين الذين يستخدمون الأدوات، يكتب له نمط في بنيان ويختبر، فيأخذ منه الفصل المخطط والقرارات التي ينبغي توثيقها.

- رسم وسيط الوصول وفق انعدام الثقة، مع الاختبارات التي تؤكد أنه يعمل (الفصل 6، الهوية والمصادقة وإدارة الصلاحيات)
- قائمة التهديدات التي تبدأ بها لكل نوع من الأنظمة، وورقة عمل لنمذجتها (الفصل 9، أمن التطبيقات والتطوير الآمن)
- تمرين عن مرفق مياه يصل إليه الموردون عن بعد، وإجابته النموذجية (الفصل 12، أمن الأنظمة الصناعية وإنترنت الأشياء)
- أنماط كاملة لفصل المعمارية، في كل منها المشكلة والمخطط والضوابط على ثلاثة مستويات (الفصل 13، المعمارية الأمنية)

في [صفحة عن الأداة](https://bunyan.3li.info/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).
