import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, LoaderCircle, Minus, Pencil, Plus, Users } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { format } from "date-fns";
import { ca, enGB, es, fr } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { MAX_GUESTS, reservationFlowCopy, reservationSlots } from "@/data/reservation-flow";
import { siteCopy } from "@/data/translations-site";
import { LocalizedLink, useLanguage } from "@/lib/i18n";
import { reservationSchema } from "@/lib/reservation-schema";

const locales = { es, ca, en: enGB, fr };
const emptyDetails = { name: "", email: "", phone: "", allergies: "" };
const fieldClass = "h-12 w-full rounded-sm border border-primary-foreground/40 bg-transparent px-3 text-sm outline-none transition-colors focus:border-primary-foreground focus:ring-1 focus:ring-primary-foreground";

export function ReservationWidget() {
  const { lang } = useLanguage();
  const t = siteCopy[lang].reservation;
  const c = reservationFlowCopy[lang];
  const [step, setStep] = useState(0);
  const [date, setDate] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState("");
  const [period, setPeriod] = useState<"lunch" | "dinner">("lunch");
  const [details, setDetails] = useState(emptyDetails);
  const [hasAllergies, setHasAllergies] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    heading.current?.focus({ preventScroll: true });
  }, [step, sent]);

  const dateLabel = date ? format(date, "EEEE d MMMM yyyy", { locale: locales[lang] }) : c.chooseDate;
  function reset() {
    setStep(0); setDate(undefined); setGuests(2); setTime(""); setPeriod("lunch");
    setDetails(emptyDetails); setHasAllergies(false); setPrivacyAccepted(false); setPrivacyError(false); setFailed(false); setSent(false);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!privacyAccepted) { setPrivacyError(true); return; }
    if (step === 2) { setStep(3); return; }
    if (step !== 3 || !date || !time || busy) return;
    const payload = { ...details, allergies: hasAllergies ? details.allergies : "", visit_date: format(date, "yyyy-MM-dd"), visit_time: time, guests, privacy_accepted: privacyAccepted };
    const parsed = reservationSchema.safeParse(payload);
    if (!parsed.success) { setFailed(true); setStep(2); return; }
    setBusy(true); setFailed(false);
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json() as { ok?: boolean };
      if (result.ok) setSent(true);
      else setFailed(true);
    } catch { setFailed(true); }
    finally { setBusy(false); }
  }
  const summary = <>
    <p className="mb-5 font-display text-2xl">{c.summary}</p>
    <div className="space-y-4 text-sm">
      <p className="flex items-start gap-3"><Users className="mt-0.5 size-4 shrink-0" /><span>{guests} {t.guests.toLowerCase()}</span></p>
      <p className="flex items-start gap-3"><CalendarDays className="mt-0.5 size-4 shrink-0" /><span className="capitalize">{dateLabel}</span></p>
      <p className="flex items-center gap-3"><Clock3 className="size-4 shrink-0" /><span>{time || c.chooseTime}</span></p>
    </div>
  </>;

  return <div id="reserva" className="mx-auto w-full min-w-0 max-w-4xl scroll-mt-6 bg-primary text-primary-foreground">
    <div className="px-5 pt-6 text-center sm:px-9"><h2 className="font-display text-4xl">{t.title}</h2></div>
    {sent ? <div className="mx-auto max-w-lg px-6 py-10 text-center" role="status">
      <Check className="mx-auto mb-5 size-10" />
      <h3 ref={heading} tabIndex={-1} className="font-display text-3xl outline-none">{c.received}</h3>
      <div className="my-6 border-y border-primary-foreground/25 py-6 text-left">{summary}</div>
      <p className="text-sm">{c.pending}</p>
      <p className="mt-3 text-xs">{t.sentPrefix} <a className="underline" href="tel:+34935005585">935 005 585</a> {t.sentSuffix}</p>
      <Button variant="secondary" className="mt-7 h-12 rounded-sm" onClick={reset}>{t.newReservation}<ArrowRight /></Button>
    </div> : <>
      <nav aria-label={c.progress} className="mx-5 mt-5 grid grid-cols-4 border-b border-primary-foreground/25 sm:mx-9">
        {c.steps.map((label, index) => <Button key={label} variant="ghost" disabled={index > step || busy} onClick={() => setStep(index)} aria-current={step === index ? "step" : undefined} className={`h-auto min-h-16 flex-col gap-2 whitespace-normal rounded-none border-b-2 px-1 pb-4 text-[10px] sm:flex-row sm:text-xs ${step === index ? "border-primary-foreground" : "border-transparent"}`}>
          <span className={`flex size-6 shrink-0 items-center justify-center rounded-full border border-primary-foreground/50 ${index < step ? "bg-secondary text-secondary-foreground" : ""}`}>{index < step ? <Check className="size-3" /> : index + 1}</span>{label}
        </Button>)}
      </nav>
      <div className="grid md:grid-cols-[1fr_240px]">
        <form onSubmit={submit} className="min-w-0 px-5 py-6 sm:px-9">
          <h3 ref={heading} tabIndex={-1} className="mb-5 font-display text-3xl outline-none">{c.headings[step]}</h3>
          <div key={step} className="reservation-step min-w-0 md:min-h-[310px]">
            {step === 0 && <>
              <div className="flex items-center justify-between border-b border-primary-foreground/25 pb-3">
                <p className="flex items-center gap-2 text-sm"><Users className="size-4" />{t.guests}</p>
                <div className="flex items-center gap-3">
                  <Button type="button" size="icon" variant="ghost" className="rounded-full border border-primary-foreground/40" aria-label={c.less} disabled={guests <= 1} onClick={() => setGuests((value) => Math.max(1, value - 1))}><Minus /></Button>
                  <output aria-live="polite" className="w-6 text-center text-lg tabular-nums">{guests}</output>
                  <Button type="button" size="icon" variant="ghost" className="rounded-full border border-primary-foreground/40" aria-label={c.more} disabled={guests >= MAX_GUESTS} onClick={() => setGuests((value) => Math.min(MAX_GUESTS, value + 1))}><Plus /></Button>
                </div>
              </div>
              <Calendar mode="single" selected={date} onSelect={setDate} locale={locales[lang]} className="reservation-calendar mx-auto mt-3 max-w-full bg-transparent p-0 [--cell-size:2rem]" classNames={{ month: "flex w-full flex-col gap-2", week: "mt-1 flex w-full" }} />
            </>}
            {step === 1 && <>
              <div role="group" className="mb-6 flex border-b border-primary-foreground/30" aria-label={t.time}>
                {(["lunch", "dinner"] as const).map((value) => <Button key={value} type="button" variant="ghost" aria-pressed={period === value} onClick={() => setPeriod(value)} className={`h-12 flex-1 whitespace-normal rounded-none border-b-2 px-2 text-xs ${period === value ? "border-primary-foreground" : "border-transparent opacity-70"}`}>{c[value]}</Button>)}
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6" role="group" aria-label={t.time}>
                {reservationSlots.filter((slot) => period === "lunch" ? slot < "19:00" : slot >= "19:00").map((slot) => <Button key={slot} type="button" variant={time === slot ? "secondary" : "ghost"} aria-pressed={time === slot} onClick={() => setTime(slot)} className="h-10 min-w-0 rounded-sm border border-primary-foreground/40 px-1 text-xs tabular-nums">{slot}</Button>)}
              </div>
            </>}
            {step === 2 && <div className="grid gap-5 sm:grid-cols-2">
              {(["name", "email", "phone"] as const).map((field) => <label key={field} className={`text-xs ${field === "name" ? "sm:col-span-2" : ""}`}><span className="mb-2 block">{t[field]}</span><input required name={field} type={field === "email" ? "email" : field === "phone" ? "tel" : "text"} autoComplete={field === "phone" ? "tel" : field} minLength={field === "phone" ? 3 : 1} maxLength={field === "name" ? 100 : field === "email" ? 255 : 20} value={details[field]} onChange={(event) => setDetails({ ...details, [field]: event.target.value })} className={fieldClass} /></label>)}
              <label className="flex cursor-pointer items-center gap-3 text-xs sm:col-span-2"><Checkbox checked={hasAllergies} onCheckedChange={(value) => setHasAllergies(value === true)} className="border-primary-foreground/60 data-[state=checked]:bg-secondary data-[state=checked]:text-secondary-foreground" />{c.allergyToggle}</label>
              {hasAllergies && <label className="text-xs sm:col-span-2"><span className="mb-2 block">{t.allergies}</span><textarea name="allergies" maxLength={1000} rows={3} value={details.allergies} onChange={(event) => setDetails({ ...details, allergies: event.target.value })} placeholder={t.allergiesPlaceholder} className={`${fieldClass} h-auto py-3 placeholder:text-primary-foreground/60`} /></label>}
              <div className="sm:col-span-2">
                <div className="flex items-start gap-3 text-xs leading-relaxed">
                  <Checkbox id="reservation-privacy" name="privacy_accepted" required checked={privacyAccepted} onCheckedChange={(value) => { setPrivacyAccepted(value === true); setPrivacyError(false); }} aria-describedby={privacyError ? "reservation-privacy-error" : undefined} className="mt-0.5 shrink-0 border-primary-foreground/60 data-[state=checked]:bg-secondary data-[state=checked]:text-secondary-foreground" />
                  <span><label htmlFor="reservation-privacy" className="cursor-pointer">{c.acceptPrivacy} </label><LocalizedLink page="politica-privacidad" target="_blank" className="underline underline-offset-4">{c.privacy.toLowerCase()}</LocalizedLink>.</span>
                </div>
                {privacyError && <p id="reservation-privacy-error" role="alert" className="mt-2 text-xs">{c.privacyRequired}</p>}
              </div>
            </div>}
            {step === 3 && <div className="space-y-5 text-sm">
              <div className="flex items-start justify-between gap-3 border-b border-primary-foreground/25 pb-5"><div className="space-y-2"><p>{guests} {t.guests.toLowerCase()}</p><p className="capitalize">{dateLabel}</p><p>{time}</p></div><Button type="button" variant="ghost" size="icon" aria-label={`${c.edit}: ${c.steps[0]}`} title={c.edit} onClick={() => setStep(0)}><Pencil /></Button></div>
              <div className="flex items-start justify-between gap-3 border-b border-primary-foreground/25 pb-5"><div className="min-w-0 space-y-2 break-words"><p>{details.name}</p><p>{details.email}</p><p>{details.phone}</p><p className="pt-2 text-xs">{hasAllergies && details.allergies ? details.allergies : c.noAllergies}</p></div><Button type="button" variant="ghost" size="icon" aria-label={`${c.edit}: ${c.steps[2]}`} title={c.edit} onClick={() => setStep(2)}><Pencil /></Button></div>
              <p className="text-xs leading-relaxed">{c.pending}</p>
            </div>}
          </div>
          {failed && <p role="alert" className="mt-4 text-sm">{t.error}</p>}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-primary-foreground/25 pt-4">
            {step > 0 ? <Button type="button" variant="ghost" disabled={busy} onClick={() => setStep(step - 1)} className="px-2"><ArrowLeft />{c.back}</Button> : <span />}
            {step < 2 ? <Button type="button" variant="secondary" disabled={step === 0 ? !date : !time} onClick={() => setStep(step + 1)} className="h-12 rounded-sm px-6">{c.next}<ArrowRight /></Button> : <Button type="submit" variant="secondary" disabled={busy} className="h-auto min-h-12 max-w-full whitespace-normal rounded-sm px-4 py-3 text-xs">{busy ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}{busy ? c.sending : step === 2 ? c.next : t.submit}</Button>}
          </div>
        </form>
        <aside className="hidden border-l border-primary-foreground/25 px-6 py-8 md:block">{summary}<p className="mt-8 border-t border-primary-foreground/25 pt-5 text-xs leading-relaxed">C/ Ferran 24-26<br />Barcelona</p></aside>
      </div>
    </>}
  </div>;
}
