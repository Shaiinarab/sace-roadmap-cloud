# برنامه چهار‌هفته‌ای یادگیری ابر و زیرساخت با کمک AI

**Task:** `ai-learning-plan`  
**تاریخ طراحی و بررسی منابع:** ۲۰۲۶-۱۲-۲۵  
**مدت:** ۴ هفته، هر هفته حدود ۸ ساعت؛ مجموع ۳۲ ساعت  
**سطح:** مبتدی تا ساخت و بازیابی یک سرویس محلی  
**هزینه مسیر پایه:** صفر برای نرم‌افزار؛ هزینه سخت‌افزار/برق/اینترنت موجود است. VPS، دامنه عمومی، hosted registry، cloud compute، پرداخت یا KYC پیش‌نیاز نیست.

## هدف و پروژه پیوسته

در چهار هفته یک سرویس ساده self-hosted می‌سازی که روی Linux/VM یا لپ‌تاپ اجرا می‌شود، از طریق شبکه خصوصی قابل مشاهده است، healthcheck دارد، metric تولید می‌کند و از داده‌اش backup قابل restore گرفته می‌شود.

پروژه پیشنهادی: **Local Status Service** — یک سرویس HTTP کوچک با یک endpoint سلامت و یک صفحه وضعیت. می‌تواند از نمونه اپلیکیشن ساده یا image عمومی upstream استفاده کند؛ داده شخصی و secret واقعی وارد مخزن عمومی نشود.

خروجی نهایی:
- اجرای قابل بازتولید با Podman یا Docker Engine و Compose.
- image/tag/digest ثبت‌شده؛ public mirror نامعلوم پیش‌نیاز نیست.
- یک metric یا log قابل مشاهده.
- backup رمزگذاری‌شده و restore تمرین‌شده.
- runbook کوتاه و گزارش incident تمرینی.

## چرا AI به‌صورت محدود استفاده می‌شود؟

شواهد آموزش برنامه‌نویسی مستقیماً درباره آموزش زیرساخت نیستند؛ از آن‌ها فقط برای طراحی روش یادگیری الهام گرفته شده است.

- یک مطالعه کنترل‌شده کوچک با ۲۲ مبتدی Python، عملکرد اولیه راحت‌تر/سریع‌تر با AI را گزارش کرد، اما مزیت در آزمون مجدد یک‌هفته‌ای به همان اندازه باقی نماند. نمونه و وظیفه محدودند: [Gardella et al., ACM ICER 2026](https://consensus.app/papers/gardella-prather-fast-and-forgettable-a-controlled-study-of-novices/w:aa1c6463-e3ea-43f6-b754-f1c016a2be8a/?utm_source=chatgpt).
- مطالعه‌ای با ۳۶ دانشجوی سال اول CS، استفاده هدایت‌شده را با ارزیابی، اصلاح و رد بیشتر خروجی‌های AI مرتبط یافت؛ معیارهای کمّی عملکرد مشابه گزارش شدند: [Grewe et al., 2026](https://consensus.app/papers/grewe-vedislav-using-generative-ai-in-higher-programming/w:1ef40fd6-474e-4aed-a377-7090c710ce22/?utm_source=chatgpt).
- فراتحلیل ۲۳ مطالعه بهره‌وری برنامه‌نویسی، اثر مثبت متوسط روی productivity اما اثر یادگیری غیرمعنادار گزارش کرد؛ نسخه بررسی‌شده پیش‌چاپ بود: [Maier et al., 2026](https://consensus.app/papers/maier-gunzenhäuser-a-metaanalysis-of-the-effect-of-generative-ai-on/w:b61abf1c-9ea0-4152-899d-512817298a4a/?utm_source=chatgpt).

این یافته‌ها درباره Cloud/Infrastructure مستقیماً تعمیم‌پذیر نیستند. اصل عملی این برنامه: AI پرسش‌گر، منتقد و طراح آزمون است؛ اجرای واقعی، مستندات upstream و توضیح مستقل معیار یادگیری‌اند.

## ریتم ثابت هر هفته

| بخش | زمان | روش |
|---|---:|---|
| تشخیص اولیه | ۳۰ دقیقه | پنج سؤال؛ اول بدون AI پاسخ بده |
| مطالعه و آزمایش | ۳ ساعت | مستندات رسمی و آزمایش محلی |
| ساخت پروژه | ۳ ساعت | پیکربندی/کد را خودت بساز |
| آزمون بدون AI و بازبینی | ۹۰ دقیقه | micro-viva، تست و ثبت اعلان AI |
| **جمع** | **۸ ساعت** | |

## هفته ۱ — Linux، شبکه و مدل تهدید پایه

**مرتبط با مسیر:** 00 زیرساخت در شرایط ایران، 01 لینوکس/شبکه/DNS

**هدف:** یک VM یا Linux محلی را به محیط آزمایش امن تبدیل کنی و بفهمی چه چیزی واقعاً باید public شود.

**کارها**
1. محیط را ثبت کن: توزیع، نسخه kernel، RAM، فضای آزاد و روش دسترسی.
2. یک کاربر غیر root برای آزمایش بساز؛ مجوز فایل و مالکیت را تمرین کن.
3. SSH را در شبکه خصوصی فعال کن؛ firewall را طوری تنظیم کن که فقط پورت لازم باز باشد.
4. تفاوت localhost، private LAN و public IP را در یک نمودار ساده توضیح بده.
5. برای سرویس آزمایشی، یک تصمیم‌نامه بنویس: local-only یا public endpoint؟ چه داده‌ای هرگز نباید بیرون برود؟

**Artifact عمومی:** `docs/lab-baseline.md` در مخزن پروژه؛ مشخصات سخت‌افزار را فقط در حد غیرحساس و بدون IP عمومی/نام کاربری واقعی بنویس.

**نقش AI:** معلم سقراطی درباره port, DNS, SSH, permissions و threat boundaries. از AI نخواه فرمان firewall یا SSH را کورکورانه اجرا کند.

**پنج سؤال تشخیصی**
1. فرق localhost و private IP چیست؟
2. چرا برنامه را با root اجرا نمی‌کنی؟
3. چه زمانی یک پورت باید public باشد؟
4. DNS چه چیزی را حل می‌کند و TLS چه چیزی را؟
5. اگر SSH از دسترس خارج شد، چگونه از کنسول محلی VM بازیابی می‌کنی؟

**آزمون بدون AI — ۱۰ دقیقه:** یک سرویس محلی را با `curl localhost` آزمایش کن، پورت listening را پیدا کن و تفاوت localhost و LAN را توضیح بده.

**معیار عبور:** بتوانی سرویس محلی را اجرا کنی، پورت آن را پیدا کنی و توضیح بدهی چرا لازم نیست از اینترنت عمومی قابل دسترس باشد.

## هفته ۲ — کانتینر و Compose

**مرتبط با مسیر:** 02 کانتینر

**هدف:** یک سرویس را در container با healthcheck و storage محدود اجرا کنی.

**کارها**
1. Podman rootless یا Docker Engine را انتخاب کن؛ لازم نیست هر دو را هم‌زمان نصب کنی.
2. image را با نام کامل و نسخه مشخص دریافت کن؛ digest را ثبت کن.
3. یک compose file با port binding محدود به host، volume، environment و healthcheck بساز.
4. resource limit و restart policy را تعریف کن.
5. container را stop/restart کن؛ رفتار داده volume و log را مشاهده کن.
6. دستور clean-up را مستند کن تا volume اشتباهی حذف نشود.

**Artifact عمومی:** `compose.yaml`، `README.md`، digest/image source و خروجی healthcheck؛ هیچ password یا token واقعی داخل آن نباشد.

**نقش AI:** reviewer پیکربندی؛ از مدل بخواه privilege اضافی، bind عمومی، volume ناامن و healthcheck ضعیف را پیدا کند. هر تغییر را دستی بررسی کن.

**پنج سؤال تشخیصی**
1. Image و container چه تفاوتی دارند؟
2. چرا tag ثابت یا digest مهم است؟
3. volume با container filesystem چه تفاوتی دارد؟
4. healthcheck دقیقاً چه چیزی را می‌سنجد؟
5. چرا bind کردن به `127.0.0.1` برای lab امن‌تر از `0.0.0.0` است؟

**آزمون بدون AI — ۱۰ دقیقه:** سرویس را از compose بالا بیاور، healthcheck را بررسی کن، آن را متوقف کن و بدون حذف داده دوباره اجرا کن.

**معیار عبور:** اجرای تمیز و تکرارپذیر، healthcheck قابل مشاهده، دسترسی محدود و داده پایدار.

## هفته ۳ — Registry، artifact و orchestration متناسب

**مرتبط با مسیر:** 03 آینه‌ها/رجیستری، 04 ارکستراسیون سبک

**هدف:** وابستگی به mirror عمومی ناشناخته نداشته باشی و تفاوت Compose، kind و K3s را بفهمی.

**کارها**
1. منبع image و نسخه آن را ثبت کن؛ digest را با منبع upstream تطبیق بده.
2. یک cache یا registry محلی برای lab بساز یا image را به‌صورت archive ذخیره کن.
3. یک سناریوی pull failure را با قطع دسترسی شبیه‌سازی کن؛ راه بازیابی را تمرین کن.
4. تصمیم بنویس: Compose برای یک host، kind برای Kubernetes محلی، K3s برای VM/edge یا چند node.
5. اگر منابع سخت‌افزاری کافی داری، K3s single-node یا دو VM را فقط به‌صورت optional اجرا کن؛ اگر نه، manifest را با kind یا حتی تحلیل ایستا تمرین کن.
6. نصب‌ها را version-pin و خروجی/دستورها را ثبت کن.

**Artifact عمومی:** `docs/registry-and-orchestration.md` با source/digest، انتخاب ابزار، سناریوی pull failure و fallback local.

**نقش AI:** منتقد تصمیم معماری و طراح سناریوی شکست. از آن بخواه دلیل انتخاب Compose یا K3s را به چالش بکشد؛ پاسخ باید با منابع رسمی و محدودیت RAM/CPU سنجیده شود.

**پنج سؤال تشخیصی**
1. چرا mirror عمومی را بدون بررسی اعتماد نمی‌کنی؟
2. چه تفاوتی بین tag و digest وجود دارد؟
3. چه زمانی Compose از K3s مناسب‌تر است؟
4. Air-gap image archive را چگونه آماده و به node منتقل می‌کنی؟
5. اگر registry در دسترس نبود، چگونه از artifact قبلاً verify‌شده استفاده می‌کنی؟

**آزمون بدون AI — ۱۰ دقیقه:** از روی یادداشت خود توضیح بده اگر registry در زمان deployment قطع شود چه مسیر جایگزینی داری.

**معیار عبور:** نسخه و digest مستند، fallback قابل اجرا و تصمیم orchestration متناسب با منابع داشته باشی.

## هفته ۴ — Observability، Backup/Restore و Incident Drill

**مرتبط با مسیر:** 05 CI/CD، 06 پایش/SLO، 07 بازیابی، 08 امنیت و هزینه، CAP

**هدف:** سرویس را از دید عملیات بسنجی و بازیابی واقعی را نشان بدهی.

**کارها**
1. یک workflow محلی نصب/تست/بررسی image را بنویس؛ GitHub Actions فقط گزینه انتشار/CI میزبانی‌شده است.
2. یک metric یا log برای availability/latency ثبت کن؛ Prometheus یا OpenTelemetry Collector را سبک نگه دار.
3. برای یک سناریو SLO ساده تعریف کن (مثلاً درصد پاسخ‌های موفق در یک بازه آزمایش).
4. با restic از داده نمونه backup رمزگذاری‌شده روی مسیر محلی یا SFTP بگیر.
5. backup را روی مسیر خالی restore کن؛ زمان واقعی و میزان داده قابل از دست‌رفتن را ثبت کن.
6. یک incident drill انجام بده: disk full، image pull failure یا سرویس down.
7. هزینه‌های واقعی مورد استفاده را بنویس: دیسک/برق/دامنه/VPS در صورت استفاده؛ صفر فرض نکن.

**Artifact عمومی:** `docs/runbook.md`، فایل compose، گزارش metric/health، دستورهای backup/restore و incident report. خروجی نباید حاوی secret باشد.

**نقش AI:** بازبین runbook و incident examiner. مدل باید یک سؤال در هر نوبت بپرسد و تا زمان ثبت فرضیه تو جواب کامل ندهد.

**پنج سؤال تشخیصی**
1. تفاوت metric، log و trace چیست؟
2. RPO و RTO چه تفاوتی دارند؟
3. چرا backup روی همان دیسک تنها نسخه پشتیبان کافی نیست؟
4. چگونه مطمئن می‌شوی restore واقعاً کار می‌کند؟
5. چرا SLO باید به اثر کاربر مربوط باشد، نه تعداد هشدارها؟

**آزمون بدون AI — ۱۰ دقیقه:** restore را از روی runbook انجام بده یا اگر زمان آزمایش محدود است، مراحل را با ترتیب و معیار موفقیت بدون نگاه به AI توضیح بده.

**معیار عبور:** restore موفق روی مسیر تمیز، یک metric قابل مشاهده، runbook قابل اجرا و یک incident analysis بدون راز/اطلاعات خصوصی.

## الگوی استفاده از AI در هر هفته

1. **بدون AI:** ۱۰ دقیقه فرضیه و اقدام اولیه را بنویس.
2. **Socratic:** فقط یک سؤال یا hint در هر نوبت.
3. **Critique:** از AI بخواه سه edge case یا failure mode پیدا کند.
4. **Verification:** command، config و ادعا را در lab اجرا یا با docs رسمی تطبیق بده.
5. **Recall:** مدل را ببند؛ همان مفهوم یا recovery path را خودت توضیح بده.

پرامپت ثابت:
> تو مربی زیرساخت هستی. راه‌حل کامل نده. اول از من بخواه فرضیه و تلاش خودم را بیان کنم. سپس فقط یک سؤال تشخیصی بپرس. فرمان‌های مخرب، firewall change، secret management یا restore را بدون هشدار و بررسی انسانی پیشنهاد نکن. هر ادعای فنی را با مستندات upstream و نسخه مشخص بررسی کن.

## اعلان استفاده از AI

برای هر artifact در PR/README ثبت کن:
- ابزار/مدل:
- آنچه پیش از استفاده خودم انجام دادم:
- پیشنهاد AI:
- موارد پذیرفته/ردشده:
- روش راستی‌آزمایی:
- چیزی که بدون AI می‌توانم اجرا یا توضیح بدهم:

**هیچ‌وقت** API key، password، SSH private key، token، فایل env، IP عمومی سرور واقعی یا config حاوی secret را در مدل عمومی نگذار. Incidentها را با داده ساختگی تمرین کن.

## منابع رسمی و تاریخ بررسی

- Podman documentation — https://podman.io/docs — بررسی ۲۰۲۶-۱۲-۲۵
- Docker Engine documentation — https://docs.docker.com/engine/ — بررسی ۲۰۲۶-۱۲-۲۵
- K3s air-gap installation — https://docs.k3s.io/installation/airgap — بررسی ۲۰۲۶-۱۲-۲۵
- OpenTofu state encryption — https://opentofu.org/docs/v1.13/language/state/encryption/ — بررسی ۲۰۲۶-۱۲-۲۵
- Prometheus overview — https://prometheus.io/docs/introduction/overview/ — بررسی ۲۰۲۶-۱۲-۲۵
- OpenTelemetry Collector — https://opentelemetry.io/docs/collector/ — بررسی ۲۰۲۶-۱۲-۲۵
- restic documentation — https://restic.readthedocs.io/en/stable/ — بررسی ۲۰۲۶-۱۲-۲۵
- SLSA 1.2 — https://slsa.dev/spec/v1.2/ — بررسی ۲۰۲۶-۱۲-۲۵
- OpenSSF Scorecard — https://github.com/ossf/scorecard — بررسی ۲۰۲۶-۱۲-۲۵

دسترسی از شبکه داخل ایران برای دریافت سرویس‌ها/باینری‌ها به‌صورت میدانی تست نشده؛ وضعیت آن OPEN است. مسیر آموزش پایه به cloud compute، domain، VPS، پرداخت یا KYC وابسته نیست.
