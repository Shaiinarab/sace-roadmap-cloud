# بازبینی اجرایی مراحل Cloud & Infrastructure

**Task:** `stage-plan-refresh`  
**تاریخ بازبینی:** ۲۰۲۶-۱۲-۲۵  
**مبنای واقعی:** `index.html` و `stages.html` — مراحل 00 تا 08 به‌علاوه CAP

## جمع‌بندی

ترتیب موضوعی مسیر مناسب است: risk/context → Linux/network → containers → registry → orchestration → CI/supply-chain → monitoring/SLO → backup/restore → security/cost. مشکل اصلی آن بود که خروجی کارت‌ها بیشتر توصیفی بود تا یک معیار پذیرش قابل آزمون.

پیشنهاد این گزارش این است که یک پروژه پیوسته به‌نام **Local Status Service** از مرحله 02 به بعد رشد کند. پروژه باید روی Linux/VM یا localhost اجرا شود، داده ساختگی داشته باشد و بدون VPS، دامنه عمومی، حساب cloud یا کارت بانکی قابل تکمیل باشد.

این فایل یک **پیشنهاد آموزشی** است، نه اعلام تصویب رسمی یا اجرای تغییر در صفحات. تا وقتی generator صفحات به مخزن اضافه نشده، HTML و محتوای مرجع را به‌صورت جداگانه و بدون parity automation بازنویسی نکن.

## شکاف‌های فعلی

| بخش فعلی | شکاف | تصمیم اصلاحی |
|---|---|---|
| Start card | Linux/SSH/دامنه/VPS/بودجه کنار هم آمده و دامنه/hosting به‌راحتی پیش‌نیاز تلقی می‌شود | Linux و ترمینال پایه؛ VM/localhost کافی؛ domain/VPS فقط public lab |
| مرحله 00 | ریسک‌های ایران و محل داده کلی است | dependency map، risk register و تصمیم local/hosted |
| مرحله 01 | Linux/network/DNS سه موضوع وسیع‌اند | artifact محیط lab با service user، port map، firewall و local DNS |
| مرحله 02 | Docker/Podman به‌صورت کنارهم آمده، تفاوت rootless و privilege روشن نیست | یک runtime انتخاب؛ image، volume، network، healthcheck و resource limit |
| مرحله 03 | نام mirror شخص ثالث بدون شواهد trust ثبت شده | حذف از پیش‌نیاز؛ cache/registry خودمیزبان و pinning digest؛ mirror بیرونی اختیاری/OPEN |
| مرحله 04 | Compose، kind و K3s از نظر کاربرد و منابع تفکیک نشده‌اند | Compose برای یک host؛ kind برای Kubernetes local؛ K3s برای VM/edge/multi-node |
| مرحله 05 | GitHub Actions به‌عنوان راه اصلی دیده می‌شود | تست محلی و self-hosted runner؛ hosted Actions اختیاری؛ least privilege و provenance |
| مرحله 06 | metrics/logs/traces و SLO بدون threshold و runbook ممکن است فقط dashboard تزئینی شوند | یک SLI/SLO، یک alert و یک incident note قابل آزمون |
| مرحله 07 | backup بدون restore/کلید/RPO/RTO کافی نیست | encrypted backup، key handling، clean restore و ثبت زمان/داده ازدست‌رفته |
| مرحله 08 | security/cost/compliance کلی است | threat model، data classification، least privilege و هزینه واقعی اجزای استفاده‌شده |
| CAP | VPS/سرور عمومی ممکن است لازم به نظر برسد | سرویس self-hosted در lab؛ public endpoint فقط extension |

## جدول پیشنهادی مرحله‌ها

زمان‌ها برآورد آموزشی پیشنهادی‌اند، نه ساعت رسمی یا تصویب‌شده. مجموع را می‌توان با سطح و سخت‌افزار گروه تنظیم کرد.

| مرحله | زمان پیشنهادی | پروژه | شواهد قابل بررسی / معیار عبور |
|---|---:|---|---|
| **00 — زیرساخت در شرایط ایران** | ۳–۴ ساعت | Architecture note برای Local Status Service | dependency map شامل DNS، registry، cloud، data location و backup؛ یک risk register با likelihood/impact/fallback؛ تصمیم مکتوب local-only یا public و دلیل آن |
| **01 — Linux، شبکه و DNS** | ۶–۸ ساعت | VM/host محلی آماده اجرای سرویس | service user غیر root؛ port map؛ firewall با فقط پورت لازم؛ دسترسی localhost/private LAN؛ README اجرای clean؛ public DNS/domain اختیاری و جداگانه |
| **02 — کانتینر** | ۶–۸ ساعت | containerize سرویس با Podman rootless یا Docker Engine | Dockerfile چندمرحله‌ای در صورت نیاز؛ compose.yaml؛ volume؛ healthcheck؛ resource limit؛ port bind محدود؛ توقف/راه‌اندازی دوباره بدون از دست‌رفتن داده |
| **03 — آینه‌ها و رجیستری** | ۶–۸ ساعت | cache/registry محلی و artifact ثابت | image source، version و digest ثبت؛ pull از registry محلی؛ سناریوی قطع upstream؛ manifest/command برای export/import image archive؛ mirror شخص ثالث فقط پس از بررسی مالک/TLS/maintenance/digest |
| **04 — ارکستراسیون سبک** | ۶–۸ ساعت | deployment انتخابی Compose، kind یا K3s | تصمیم‌نامه ابزار با تعداد node/CPU/RAM؛ health check و restart؛ یک config جدا از image؛ اگر K3s: روش air-gap یا private registry و محدودیت منابع ثبت‌شده؛ اگر دستگاه ضعیف: kind یا Compose جایگزین |
| **05 — CI/CD و زنجیره تأمین** | ۶–۸ ساعت | pipeline محلی و PR check | تست محلی؛ CI که روی شکست test قرمز شود؛ actionهای نسخه‌ثابت؛ permission کمینه؛ secretها خارج از Git؛ digest/SBOM/provenance در صورت پشتیبانی ابزار |
| **06 — پایش، لاگ و SLO** | ۶–۸ ساعت | observability برای یک سرویس | یک metric availability/latency؛ یک log قابل جست‌وجو؛ یک SLO و alert با threshold روشن؛ incident note شامل signal و اثر کاربر؛ OTel Collector اختیاری در lab کوچک |
| **07 — داده، پشتیبان و بازیابی** | ۸–۱۰ ساعت | restic backup و restore آزمایشگاهی | backup رمزگذاری‌شده روی مسیر جدا/local یا SFTP؛ password/key خارج از Git؛ restore به دایرکتوری تمیز؛ زمان restore و داده از دست‌رفته اندازه‌گیری؛ RTO/RPO واقعی lab نوشته شود |
| **08 — امنیت، هزینه و انطباق** | ۴–۶ ساعت | threat model و cost sheet | trust boundary؛ least privilege؛ port/data exposure list؛ data retention؛ هزینه برق/storage/domain/VPS در صورت استفاده؛ OPEN برای هر مورد قیمت/قانون/دسترسی نامعلوم |
| **CAP — سرویس خودمیزبان** | ۱۰–۱۴ ساعت | یک Local Status Service از ابتدا تا restore | clone/setup قابل تکرار؛ deployment محلی؛ health/metric؛ backup و restore؛ runbook؛ test fail؛ demo ۳ دقیقه‌ای و دفاع شفاهی درباره trade-offها |

## معیار پذیرش مشترک

هر stage باید این پنج مورد را تحویل دهد:

1. **Artifact:** config، command log، diagram، script، metric، report یا runbook.
2. **Reproduction:** دستور یا روش اجرای همان خروجی از وضعیت تمیز.
3. **Failure case:** حداقل یک حالت شکست و روش تشخیص/بازیابی.
4. **Security:** هیچ secret یا اطلاعات واقعی دانشجو؛ مجوز/پورت/داده با حداقل دسترسی.
5. **AI-free viva:** ۵ سؤال شفاهی و ۱۰ دقیقه توضیح بدون AI؛ این آزمون داخلی است و گواهی استاندارد proficiency نیست.

## مسیر فناوری و محدودیت هزینه

| نیاز | پیشنهاد پایه | جایگزین |
|---|---|---|
| Linux lab | Linux نصب‌شده یا VM؛ WSL2 در صورت سازگاری | live USB یا VM روی host دیگر |
| Containers | Podman rootless یا Docker Engine | اجرای مستقیم process/systemd برای مرحله شروع |
| Compose/orchestration | Compose | kind برای Kubernetes local؛ K3s فقط در صورت داشتن RAM/CPU کافی |
| Registry | cache/registry محلی یا image archive | private registry داخل LAN؛ mirror عمومی فقط after trust check |
| CI | اسکریپت محلی + self-hosted runner | hosted Actions اختیاری؛ availability از ایران OPEN |
| Observability | یک metric و log | Prometheus + OpenTelemetry Collector اگر منابع کافی باشد |
| Backup | restic به دیسک جدا یا SFTP | backup ابزار native دیتابیس به‌همراه restore drill |

دامنه عمومی، VPS، cloud provider و کارت بانکی جزء acceptance criteria مسیر پایه نیستند. TLS عمومی به دامنه و endpoint در دسترس نیاز دارد؛ در lab از localhost یا certificate محلی استفاده کن و این دو را با هم اشتباه نگیر.

## تغییرات لازم در فایل‌های مخزن

- `index.html`: Start card و کارت‌های مراحل باید local-first و معیارهای پذیرش را شفاف کنند؛ mirror ناشناخته را از پیش‌نیاز خارج کنند.
- `stages.html`: جدول مراحل، زمان پیشنهادی، artifact و evidence را مطابق همین سند نشان دهد.
- `assets/sace-diag.js`: self-check فقط نقطه شروع پیشنهاد دهد؛ سؤال‌های کوتاه برای اثبات تسلط کافی نیستند.
- `AGENTS.md`: معیارهای امنیتی، منابع و local-first را نگه دارد.
- `README.md`: دامنه/VPS/cloud را optional توضیح دهد.
- `scripts/check-diagnostic.mjs`: تعداد مراحل/سؤال/answer key و امن‌بودن renderer را تست کند.
- `wants/wants.json`: link audit و generator/HTML parity جداگانه باز بمانند.

## منابع رسمی و تاریخ بررسی

- Podman — https://podman.io/docs — بررسی ۲۰۲۶-۱۲-۲۵
- Docker Engine — https://docs.docker.com/engine/ — بررسی ۲۰۲۶-۱۲-۲۵
- K3s air-gap installation — https://docs.k3s.io/installation/airgap — بررسی ۲۰۲۶-۱۲-۲۵
- OpenTofu state encryption — https://opentofu.org/docs/v1.13/language/state/encryption/ — بررسی ۲۰۲۶-۱۲-۲۵
- Prometheus — https://prometheus.io/docs/introduction/overview/ — بررسی ۲۰۲۶-۱۲-۲۵
- OpenTelemetry Collector — https://opentelemetry.io/docs/collector/ — بررسی ۲۰۲۶-۱۲-۲۵
- restic — https://restic.readthedocs.io/en/stable/ — بررسی ۲۰۲۶-۱۲-۲۵
- SLSA 1.2 — https://slsa.dev/spec/v1.2/ — بررسی ۲۰۲۶-۱۲-۲۵
- OpenSSF Scorecard — https://github.com/ossf/scorecard — بررسی ۲۰۲۶-۱۲-۲۵

دسترسی از شبکه داخل ایران برای دریافت فایل‌ها، VPS و سرویس‌های میزبانی‌شده به‌صورت میدانی تأیید نشده است؛ وضعیت این موارد OPEN باقی می‌ماند.
