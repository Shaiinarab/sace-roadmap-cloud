# Cloud & Infrastructure در ۲۰۲۶ — مسیر self-hosted و کم‌هزینه برای ایران

**Task:** deep-research-2026  
**تاریخ بررسی منابع:** ۲۰۲۶-۱۲-۲۵  
**مخاطب:** دانشجوی ایرانی با بودجه محدود، بدون کارت بین‌المللی و بدون تمایل به KYC

## خلاصه اجرایی

برای یادگیری زیرساخت لازم نیست با AWS/Azure یا خرید VPS شروع کنی. مسیر قابل اتکا:

**Linux + شبکه → کانتینر rootless → Compose → رجیستری/cache محلی → K3s در آزمایشگاه چندنودی → CI و supply-chain → observability → backup/restore → امنیت و هزینه.**

پیشنهاد اصلی من برای شروع روی لپ‌تاپ: **Podman rootless یا Docker Engine روی Linux، سپس Compose و در مرحله بعد K3s روی VMهای محلی.** Docker Desktop و free tierهای cloud را پیش‌نیاز نکن. Podman برای مسیر کم‌امتیاز دسترسی/rootless مناسب است؛ Docker Engine برای سازگاری اکوسیستم گسترده‌تر است. K3s را زمانی اضافه کن که مسئله orchestration داری، نه به‌عنوان جایگزین Compose در هر پروژه.

**محدودیت دسترسی:** صفحات رسمی و release notes در ۲۰۲۶-۱۲-۲۵ بررسی شدند؛ دسترسی از شبکه داخل ایران، دانلود باینری‌ها، ثبت‌نام در سرویس‌های میزبانی‌شده و کیفیت mirrorها به‌صورت میدانی آزمایش نشده‌اند. برای همه این موارد وضعیت OPEN است. نرم‌افزار self-hosted به کارت و KYC احتیاج ندارد، اما هزینه سخت‌افزار، برق، ذخیره‌سازی، اینترنت، دامنه و نگه‌داری همچنان وجود دارد.

## الف) ده منبع/ابزار ارزشمند و کم‌هزینه

| منبع | بهترین کاربرد | هزینه/حساب | ایران | بررسی |
|---|---|---|---|---|
| [Podman](https://podman.io/docs) | کانتینر daemonless، اجرای rootless و مدیریت container/pod؛ انتخاب خوب برای لپ‌تاپ و آزمایش امن‌تر | پروژه متن‌باز؛ اجرای local بدون حساب/کارت؛ Podman Desktop اختیاری است | دانلود و repo دسترسی OPEN | 2026-12-25 |
| [Docker Engine](https://docs.docker.com/engine/) | runtime شناخته‌شده، image/build/network/volume و Docker Compose | Docker Engine متن‌باز Apache-2.0؛ Docker Desktop محصول جدا با شرایط مجوز تجاری متفاوت است؛ Docker Hub rate limit/دسترسی را تضمین نکن | OPEN | 2026-12-25 |
| [K3s](https://docs.k3s.io/) | Kubernetes سبک برای آزمایشگاه کوچک؛ single-server و چند agent | توزیع متن‌باز؛ می‌توان روی VM/دستگاه محلی اجرا کرد؛ hosting لازم نیست | OPEN | 2026-12-25 |
| [K3s Air-Gap Install](https://docs.k3s.io/installation/airgap) | نصب در شبکه جدا از اینترنت با image archive، رجیستری خصوصی یا imageهای preload شده | مستندات عمومی و ابزار متن‌باز؛ یک سیستم متصل برای آماده‌سازی artifactها لازم است، نه یک cloud subscription | سند رسمی است؛ امکان دریافت فایل از ایران OPEN | 2026-12-25 |
| [OpenTofu](https://opentofu.org/docs/) | Infrastructure as Code برای تعریف منابع؛ ابتدا local state و local providerها | متن‌باز MPL-2.0؛ CLI محلی بدون حساب. State ممکن است secret داشته باشد و باید محافظت شود | OPEN برای دانلود | 2026-12-25 |
| [Ansible](https://docs.ansible.com/projects/ansible/latest/) | خودکارسازی نصب، پیکربندی و نگه‌داری Linux از طریق SSH؛ بدون agent روی target در روش رایج | Ansible Core و مستندات Community برای خودمیزبانی رایگان؛ Red Hat Automation Platform محصول جداگانه است | OPEN | 2026-12-25 |
| [Prometheus](https://prometheus.io/docs/introduction/overview/) | metrics، query با PromQL و alerting برای سرویس self-hosted | متن‌باز Apache-2.0؛ می‌توان به‌صورت local اجرا کرد | OPEN | 2026-12-25 |
| [OpenTelemetry Collector](https://opentelemetry.io/docs/collector/) | جمع‌آوری traces، metrics و logs و export به backend محلی/سازگار | متن‌باز و vendor-neutral؛ برای آزمایش و محیط کوچک می‌توان ابتدا بدون Collector نیز کار کرد | OPEN | 2026-12-25 |
| [restic](https://restic.readthedocs.io/en/stable/) | backup رمزگذاری‌شده و deduplicated به مسیر local یا SFTP؛ restore و بررسی صحت | متن‌باز؛ repository محلی یا SFTP کافی است؛ سرویس cloud لازم نیست | OPEN برای دریافت ابزار | 2026-12-25 |
| [SLSA 1.2](https://slsa.dev/spec/v1.2/) + [OpenSSF Scorecard](https://github.com/ossf/scorecard) | شناخت provenance، زنجیره تأمین و بررسی امنیت مخزن/وابستگی‌ها | مشخصات و ابزار عمومی؛ Scorecard heuristic است، نه گواهی امنیت یا نتیجه قطعی | OPEN برای اجرای CI/دانلود | 2026-12-25 |

### چه چیزی را برای شروع انتخاب نکنیم

- **Kubernetes کامل، قبل از Linux/containers/Compose:** پیچیدگی زیاد و بازخورد آموزشی کم برای پروژه تک‌سرویسی.
- **Cloud free tiers به‌عنوان پیش‌نیاز:** حساب، کارت، منطقه پشتیبانی‌شده، سهمیه و قواعد استفاده ممکن است تغییر کند؛ هیچ یک را معادل «بدون کارت و بدون KYC» فرض نکن.
- **VPS به‌عنوان الزام:** یک ماشین مجازی محلی برای اکثر تمرین‌ها کافی است. هزینه VPS فقط وقتی توجیه دارد که دسترسی عمومی، DNS/TLS واقعی یا آزمایش از شبکه بیرون لازم باشد.
- **Public mirrors نامشخص:** نام یک mirror در README، اعتبار آن را ثابت نمی‌کند. اگر mirror عمومی را استفاده می‌کنی، مالک، TLS، تاریخ آخرین نگه‌داری، digest/signature و سیاست retention را بررسی کن. برای مسیر اصلی، cache/registry خودمیزبان یا artifactهای دانلودشده و verifyشده بهترند.

## ب) تغییرهای مهم از ۲۰۲۴ تا پایان ۲۰۲۶

### ۱. کانتینر و اجرا به سمت rootless و local-first

- صفحه رسمی Podman در ۲۵ دسامبر ۲۰۲۶ نسخه پایدار **6.2.1** را معرفی می‌کرد. Podman daemonless و rootless است؛ این مزیت به معنی مصونیت خودکار از آسیب‌پذیری نیست. مجوزها، user namespace، mountها و capabilityها همچنان باید درست تنظیم شوند.
- **Docker Engine 29.10.2** در ۱۰ دسامبر ۲۰۲۶ منتشر شده است. Engine پروژه متن‌باز Apache-2.0 است؛ Docker Desktop محصول جداگانه‌ای است و شرایط تجاری/اشتراک خودش را دارد. Docker Docs برای مشتقات Linux می‌گوید نصب ممکن است کار کند اما همه مشتقات را آزمایش و پشتیبانی رسمی نمی‌کند؛ نصب Docker در Linux Mint را بدون تست نسخه/مخزن قطعی فرض نکن.
- نتیجه مسیر آموزشی: Docker و Podman را در سطح مفاهیم OCI/volume/network مقایسه کن؛ انتخاب runtime را به نیاز host و سطح دسترسی وابسته کن، نه به برند.

### ۲. Kubernetes سبک‌تر شده، اما lifecycle مهم‌تر از انتخاب «آخرین نسخه» است

- **K3s v1.35.12+k3s1** در ۱۶ دسامبر ۲۰۲۶ release شده است.
- Kubernetes **1.35.12** در ۸ دسامبر ۲۰۲۶ آخرین patch نسخه 1.35 بود؛ maintenance mode آن از **۲۸ دسامبر ۲۰۲۶** شروع می‌شود و EOL آن **۲۸ فوریه ۲۰۲۷** اعلام شده است. بنابراین در ۲۵ دسامبر، صرفاً به خاطر latest بودن 1.35 را برای یک deployment طولانی‌مدت جدید انتخاب نکن؛ نسخه پشتیبانی‌شده و lifecycle را در روز اجرا بررسی کن.
- مستندات رسمی K3s در ۲۲ دسامبر ۲۰۲۶ راهنمای air-gap را به‌روزرسانی کرده‌اند: image archive، رجیستری OCI خصوصی، انتقال offline و حتی بارگذاری archive روی هر node. این یک مسیر عملی برای شبکه‌های ناپایدار است، اما artifactها باید از منبع معتبر و با digest/version مشخص تهیه شوند.

### ۳. Infrastructure as Code و state امنیتی

- **OpenTofu 1.13.13** در ۲۲ دسامبر ۲۰۲۶ منتشر شده است. backend پیش‌فرض local است و state در فایل محلی ذخیره می‌شود.
- state می‌تواند شناسه منابع، password یا مقدار حساس داشته باشد؛ آن را به Git commit نکن. مستندات OpenTofu امکان رمزگذاری state/plan را حتی برای local storage توضیح می‌دهند، اما از دست دادن کلید رمزگذاری، داده را غیرقابل بازیابی می‌کند. پیش از فعال‌سازی، backup و restore کلید را تمرین کن.
- آموزش باید ابتدا local backend، plan/apply و مدیریت فایل state را پوشش دهد؛ backend ابری/remote locking بعداً و فقط با محیط آزمایشی.

### ۴. پایش به جای «فقط لاگ»

- **Prometheus 3.17.0** در ۱۰ دسامبر ۲۰۲۶ منتشر شده؛ نسخه **3.13.7** نیز در مسیر LTS به‌عنوان release هم‌زمان درج شده است. Prometheus Apache-2.0 و self-hostable است.
- **OpenTelemetry Collector v0.167.0** در مستندات جاری دسامبر ۲۰۲۶ ثبت شده است. Collector vendor-neutral است و traces، metrics و logs را دریافت، پردازش و export می‌کند. در محیط کوچک و تمرینی، می‌توان اول مستقیماً از SDK به backend فرستاد؛ Collector را وقتی اضافه کن که retry، batching، filtering یا چند مقصد لازم شود.

### ۵. Backup باید قابل restore باشد

- **restic 0.20.0** در ۱۹ نوامبر ۲۰۲۶ منتشر شده است. مستندات رسمی repositoryهای local و SFTP را پوشش می‌دهند و داده backup را رمزگذاری می‌کنند.
- فایل backup تنها evidence نیست؛ restore واقعی، بررسی صحت repository و نگه‌داری امن password کلیدند. اگر password را از دست بدهی، دسترسی به داده backup می‌تواند برای همیشه از بین برود.

### ۶. زنجیره تأمین نرم‌افزار

- **SLSA 1.2** مدل provenance و اعتماد به source/build را گسترش داده است؛ Source Track هم وارد مشخصات شده است.
- **OpenSSF Scorecard** برای بررسی رفتارهای امنیتی repository مفید است اما خود پروژه هشدار می‌دهد که score، heuristic است و false positive/negative دارد. نمره کلی را گواهی امن بودن پروژه معرفی نکن.
- برای مسیر مبتدی، pinned dependencies، checksum/digest verification، secret hygiene و least-privilege CI از یادگیری همه frameworkهای supply-chain مهم‌ترند.

## پ) بررسی سایت و وضعیت لینک‌ها

### آنچه واقعاً بررسی شد

- صفحه اصلی live: https://shaiinarab.github.io/sace-roadmap-cloud/ — در ۲۰۲۶-۱۲-۲۵ از طریق Exa قابل دریافت بود.
- صفحه مراحل live: https://shaiinarab.github.io/sace-roadmap-cloud/stages.html — در همان بررسی قابل دریافت بود.
- فایل font stylesheet: https://shaiinarab.github.io/sace-roadmap-cloud/assets/fonts.css — دریافت شد و به فونت‌های Vazirmatn self-hosted اشاره می‌کند.
- آخرین Pages deployment در GitHub Actions روی main موفق بوده است (commit afb59c797ceb549a7612c1504490162fee382617).
- این موارد فقط زنده‌بودن سه URL را در زمان بررسی ثابت می‌کنند؛ دسترسی از شبکه داخل ایران و HTTP status همه linkهای خروجی به‌صورت کامل آزمایش نشده است.

### اشکال‌های محتوایی قابل اثبات

1. **index.html و stages.html:** متن کارت شروع و مقدمه می‌گوید آزمون «دقیقاً» جایگاه را مشخص می‌کند. بیشتر مراحل فقط یک سؤال دارند؛ این ابزار تشخیص استاندارد مهارت نیست و باید فقط نقطه شروع پیشنهادی بدهد.
2. **assets/sace-diag.js:** محتوای سوال، گزینه، نام مرحله و متن تنظیم‌شده با innerHTML وارد DOM می‌شود. از createElement و textContent استفاده شود؛ لینک بیرونی فقط HTTPS مجاز باشد.
3. **stages.html:** پیکربندی window.SACE_DIAG و اسکریپت renderer تکرار شده‌اند، در حالی که این صفحه هیچ container به نام sace-diag ندارد و لینک ناوبری به خود صفحه اصلی می‌رود. config و engine فقط در index باقی بمانند.
4. **index.html:** «VPS ارزان» و «دامنه رایگان» در کارت شروع، هزینه عمومی را بیش از حد ساده می‌کنند. دامنه، IPv4، برق، ذخیره‌سازی، bandwidth و VPS ممکن است هزینه داشته باشند؛ برای مراحل local دامنه و VPS پیش‌نیاز نیستند.
5. **index.html مرحله ۳:** نام hub.hamdocker.ir به‌عنوان mirror مشخص شده است، اما repo هیچ شواهدی درباره مالک، uptime، TLS، نگه‌داری یا integrity آن ارائه نمی‌کند. آن را از پیش‌نیاز/توصیه قطعی خارج کن؛ mirror عمومی را فقط پس از بررسی مستقل به‌صورت optional ذکر کن.
6. **index.html مرحله ۴:** kind و k3s کنار هم آمده‌اند اما مرز انتخابشان توضیح داده نشده است. kind برای cluster محلی روی container runtime و تمرین API/manifest مناسب است؛ K3s برای lab روی VM/edge یا چند node، با نیاز منابع و عملیات بیشتر.
7. **index.html مرحله ۵:** CI/CD روی GitHub Actions و SBOM/امضای image معرفی شده‌اند، اما مسیر اجرای محلی و self-hosted runner به‌عنوان جایگزین کامل بیان نشده است.
8. **index.html مرحله ۷:** backup برای PostgreSQL/Redis نام برده شده، ولی برنامه restore، encryption، نگه‌داری کلید، RPO/RTO و آزمون فساد/خرابی به acceptance criteria تبدیل نشده‌اند.
9. **SIDEWAYS.md:** لینک‌های ../../hub/sace-hub/... و ../special-ops-roadmap/ فقط در workspace چندمخزنی resolve می‌شوند؛ در clone مستقل کاربر شکسته‌اند. به URLهای canonical GitHub منتقل شوند.
10. **AGENTS.md:** دستورالعمل‌های اصلی به ../../AGENTS.md، skill داخل .agents/skills/ و فایل‌های خارج از مخزن ارجاع دارند؛ clone تازه این‌ها را ندارد. بخش‌های لازم باید داخل همین repo نوشته شوند.
11. **llms.txt:** SACE را «Zand CE association» و سایت را متعلق به انجمن رسمی مؤسسه معرفی می‌کند. این ادعا باید به هویت مستقل SACE تغییر کند.
12. **AI-LEARNING.md:** چند ادعای پژوهشی با اثر اندازه/تعمیم قطعی آورده شده‌اند؛ باید نمونه، طراحی، محدودیت و وضعیت منبع برای هر مطالعه جداگانه نوشته شود.

## ت) حداقل portfolio زیرساخت قابل دفاع

| پروژه | خروجی | معیار پذیرش |
|---|---|---|
| ۱. سرویس local-first | اپلیکیشن ساده با Podman/Docker Compose روی لپ‌تاپ | اجرای clean، healthcheck، volume، resource limit و دستور توقف/پاک‌سازی |
| ۲. رجیستری/cache | رجیستری OCI محلی با تصویر version-pinned و digest | pull/push از شبکه محلی، TLS یا توضیح محدودیت محیط lab، checksum/digest ثبت‌شده، عدم تکیه بر mirror ناشناس |
| ۳. K3s lab | یک control node و یک worker روی VMها؛ یا K3s single-node اگر سخت‌افزار محدود است | version-pinned، نصب/upgrade/rollback مستند، image archive یا private registry، resource usage ثبت‌شده |
| ۴. بازیابی واقعی | backup رمزگذاری‌شده restic به دیسک دوم یا SFTP و runbook | restore روی دایرکتوری تمیز، ثبت RPO/RTO واقعی در lab، بررسی صحت repository و نگه‌داری password خارج از Git |
| ۵. CI و observability | pipeline محلی/Actions + Prometheus یا OTel Collector | تست شکست، metric/trace قابل مشاهده، یک SLO و هشدار قابل تکرار؛ no secrets in logs |

پروژه باید با **داده ساختگی** یا سرویس بی‌خطر انجام شود. از قرار دادن دیتابیس واقعی، token، SSH private key و اطلاعات اشخاص در مخزن عمومی خودداری کن.

## ث) پنج روش استفاده از AI بدون واگذاری تفکر

1. **Architectural decision challenger:** طرح Compose/K3s یا cloud/local را بده؛ از مدل بخواه failure mode، هزینه پنهان، نقطه single failure و وابستگی منطقه‌ای را پیدا کند. انتخاب نهایی را با آزمایش کوچک انجام بده.
2. **Runbook examiner:** runbook restore را بدون دسترسی به سرور بخواند و مراحل مبهم/گمشده را پیدا کند. سپس خودت restore را در محیط lab اجرا کن.
3. **Log/metric tutor:** log و metric ساختگی یا پاک‌سازی‌شده بده و از AI بخواه سه فرضیه علت مشکل پیشنهاد کند؛ هر فرضیه باید با command یا metric قابل آزمون باشد.
4. **Threat-model sparring partner:** از AI بخواه trust boundary، secrets، container privilege، network exposure و backup-key risk را فهرست کند؛ هیچ secret یا config واقعی حساس را upload نکن.
5. **AI-free incident drill:** هفته‌ای یک سناریو (DNS خراب، image pull fail، disk full، restore fail) بگیر؛ اول خودت تشخیص و recovery را بنویس، سپس از AI برای نقد و طراحی آزمون استفاده کن.

## پیشنهادهای مشخص برای این مخزن

1. **AGENTS.md:** دستورالعمل‌های مورد نیاز را self-contained کن؛ ارجاع به ../../AGENTS.md و skill بیرون از مخزن فقط optional background باشد.
2. **llms.txt:** «Zand CE association» و ادعای نمایندگی رسمی را حذف و SACE را مستقل توصیف کن.
3. **SIDEWAYS.md:** لینک نقشه چهارساله و Special Ops را به URL canonical GitHub تغییر بده.
4. **AI-LEARNING.md:** شواهد را با caveat و اثرهای تعدیل‌شده بازنویسی کن؛ AI را ابزار نقد/تمرین incident معرفی کن.
5. **index.html:** وعده «دقیقاً می‌گوید کجایی» حذف شود؛ خروجی به‌عنوان نقطه شروع پیشنهادی معرفی شود.
6. **assets/sace-diag.js:** innerHTML حذف، textContent استفاده، HTTPS-only link validation، aria-live و keyboard focus اضافه شود.
7. **stages.html:** config و engine تکراری حذف؛ لینک تشخیصی فقط به index.html#sace-diag برود.
8. **index.html مرحله ۰:** دامنه/VPS را اختیاری کن و local-first path با localhost/private LAN را توضیح بده.
9. **index.html مرحله ۳:** mirror عمومی نام‌برده را از توصیه قطعی خارج کن؛ self-hosted registry/cache، digest pinning و verify امضا را توضیح بده.
10. **index.html مرحله ۴:** معیار انتخاب Compose/kind/K3s اضافه شود؛ K3s برای هر پروژه تک‌نودی لازم نیست.
11. **index.html مرحله ۵–۸:** local CI/self-hosted runner، SBOM/provenance، OpenTelemetry/Prometheus، encryption و restore test را به acceptance criteria تبدیل کن.
12. **wants/:** link-audit و stage-plan را مستقل نگه دار؛ این گزارش آن‌ها را تکمیل‌شده علامت نمی‌زند.

## منابع اولیه و نسخه‌ها

همه منابع در ۲۰۲۶-۱۲-۲۵ بازبینی شدند؛ این تاریخ تضمین دسترسی از ایران نیست.

- Docker Engine installation/licensing — https://docs.docker.com/engine/install/
- Docker Engine 29 release notes — https://docs.docker.com/engine/release-notes/29
- Podman documentation — https://podman.io/docs
- Podman installation — https://podman.io/docs/installation
- Podman releases — https://github.com/containers/podman/releases
- K3s air-gap install — https://docs.k3s.io/installation/airgap
- K3s v1.35 releases — https://docs.k3s.io/release-notes/v1.35.X
- Kubernetes 1.35 lifecycle — https://kubernetes.io/releases/1.35/
- OpenTofu v1.13.13 release — https://github.com/opentofu/opentofu/releases/tag/v1.13.13
- OpenTofu local backend — https://opentofu.org/docs/v1.13/language/settings/backends/local/
- OpenTofu state encryption — https://opentofu.org/docs/v1.13/language/state/encryption/
- Ansible documentation — https://docs.ansible.com/projects/ansible/latest/
- Prometheus 3.17.0 downloads — https://prometheus.io/download/
- OpenTelemetry Collector — https://opentelemetry.io/docs/collector/
- OpenTelemetry Collector quick start — https://opentelemetry.io/docs/collector/quick-start/
- restic 0.20.0 docs — https://restic.readthedocs.io/en/stable/
- restic repository/encryption — https://restic.readthedocs.io/en/stable/030_preparing_a_new_repo.html
- SLSA 1.2 — https://slsa.dev/spec/v1.2/
- SLSA 1.2 announcement — https://slsa.dev/blog/2025/11/announce-slsa-v1.2
- OpenSSF Scorecard — https://github.com/ossf/scorecard

**وضعیت:** گزارش پژوهشی تکمیل است. Full outbound HTTP audit، تست دریافت فایل از شبکه داخل ایران، stage-plan refresh و generator یا ساخت محتوای ساختاریافته برای صفحات، کارهای جداگانه‌اند.
