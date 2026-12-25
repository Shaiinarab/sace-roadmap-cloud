# Cloud & Infrastructure Roadmap — Host It Yourself

نقشه‌راه ابر و زیرساخت SACE، با تاکید بر **self-hosting و مسیر قابل اجرا بدون پرداخت خارجی**: Linux، کانتینر، رجیستری قابل اعتماد، orchestration سبک، CI، پایش و بازیابی.

**وب‌سایت:** https://shaiinarab.github.io/sace-roadmap-cloud/

## ایده مرکزی

معماری خوب با «کدام سرویس ابری؟» شروع نمی‌شود؛ با **«اگر فردا قطع شد چه می‌کنم؟»** شروع می‌شود. هر تصمیم باید مسیر جایگزین، هزینه قابل محاسبه، محل داده و روش بازیابی داشته باشد.

## استاندارد مسیر

- مسیر پایه با Linux در دسترس، ترمینال و VM/localhost/private LAN قابل اجراست.
- دامنه، public IPv4، VPS و سرویس cloud فقط برای آزمایش عمومی/اختیاری لازم می‌شوند؛ پیش‌نیاز مسیر پایه نیستند.
- Podman/Docker Engine و Compose برای شروع؛ K3s فقط زمانی که هدف چند node یا orchestration واقعی است.
- mirror عمومی فقط پس از بررسی مالکیت، TLS، نگه‌داری و provenance؛ mirror ذکرشده در یک صفحه را خودکار قابل اعتماد فرض نکن.
- self-check کوتاه فقط نقطه شروع پیشنهادی می‌دهد؛ آزمون استاندارد مهارت یا مدرک proficiency نیست.
- `stages.html` نقشه کامل را در یک صفحه جدا ارائه می‌کند.

## نقشه کوتاه

شرایط ایران → Linux/شبکه/DNS → کانتینر → cache و رجیستری → Compose/K3s → CI و زنجیره تأمین → observability/SLO → backup/restore → امنیت، هزینه و compliance → پروژه پایانی.

## اجرا و بررسی

نیازمند Node.js 24+ و npm برای بررسی type و diagnostic؛ Python 3 برای پیش‌نمایش محلی.

```bash
npm ci
npm run check
python3 -m http.server 8000
```

سپس `http://localhost:8000/index.html` را باز کن. سایت همچنان static HTML/CSS/JavaScript است؛ TypeScript فقط JSDoc را بررسی می‌کند و runtime bundle ندارد.

## منابع آزاد و محلی

Podman · Docker Engine · K3s · OpenTofu · Ansible · Prometheus · OpenTelemetry Collector · restic · SLSA · OpenSSF Scorecard

نرم‌افزار آزاد/خودمیزبان به معنی رایگان بودن سخت‌افزار، برق، ذخیره‌سازی، دامنه، bandwidth یا VPS نیست. دسترسی سرویس‌های میزبانی‌شده از شبکه داخل ایران در این مخزن تضمین نشده است.

## یادگیری در عصر هوش مصنوعی

- `AI-LEARNING.md` — راهنمای استفاده از AI برای نقد معماری، runbook و incident practice با حفظ تلاش مستقل.
- `wants/README.md` — کارهای باز پژوهشی و محتوایی.
- `wants/wants.json` — همان کارها به شکل ماشین‌خوان.
- `wants/answers/deep-research-2026.md` — منابع و تغییرات فنی تا پایان ۲۰۲۶ و اصلاحات پیشنهادی مسیر.
- `llms.txt` — نقشه کوتاه سایت برای دستیارهای هوش مصنوعی.
