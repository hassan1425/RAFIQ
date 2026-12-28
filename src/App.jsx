import { useEffect, useRef, useState } from "react"
import { supabase } from "./lib/supabase"

const iconMap = {
  // الرموز الحالية
  landmark: "🏛️",
  graduation: "🎓",
  graduationCap: "🎓",
  "graduation-cap": "🎓",
  alert: "🚨",
  house: "🏠",
  home: "🏠",
  car: "🚕",
  book: "📚",
  clipboard: "📋",
  heart: "❤️",
  hospital: "🏥",
  info: "ℹ️",
  users: "👥",
  phone: "📞",
  globe: "🌐",
  link: "🔗",
  masseg: "💬",

  maleChef: "👨‍🍳",
  tailor: "🧵",
  farmer: "👨‍🌾",
  ram: "🐏",
  keys: "🔑",
  meat: "🥩",

  // التعليم والمدارس
  school: "🏫",
  teacher: "👨‍🏫",
  teachers: "👩‍🏫",
  student: "🧑‍🎓",
  students: "👨‍🎓",
  university: "🎓",
  college: "🏫",
  classroom: "📚",
  library: "📖",
  certificate: "📜",
  training: "💻",

  // الرياضة والملاعب
  stadium: "🏟️",
  football: "⚽",
  soccer: "⚽",
  basketball: "🏀",
  tennis: "🎾",
  volleyball: "🏐",
  sports: "🏆",
  gym: "🏋️",
  swimming: "🏊",
  running: "🏃‍♂️",

  // الحدائق والترفيه
  park: "🌳",
  garden: "🌷",
  trees: "🌲",
  playground: "🛝",
  camping: "🏕️",
  beach: "🏖️",
  mountain: "⛰️",
  entertainment: "🎡",

  // الصحة والطوارئ
  medical: "⚕️",
  clinic: "🩺",
  pharmacy: "💊",
  ambulance: "🚑",
  emergency: "🚨",
  firstAid: "🩹",
  dentist: "🦷",
  laboratory: "🔬",

  // الجهات والخدمات الحكومية
  government: "🏛️",
  ministry: "🏢",
  police: "👮",
  civilDefense: "🚒",
  fireStation: "🚒",
  municipality: "🏙️",
  court: "⚖️",

  // المواصلات
  transportation: "🚌",
  bus: "🚌",
  train: "🚆",
  metro: "🚇",
  airplane: "✈️",
  airport: "🛫",
  taxi: "🚕",
  parking: "🅿️",
  bicycle: "🚲",

  // السياحة والضيافة
  hotel: "🏨",
  tourism: "🗺️",
  restaurant: "🍽️",
  cafe: "☕",
  coffee: "☕",
  shopping: "🛍️",
  market: "🏪",

  // التقنية والخدمات الرقمية
  computer: "💻",
  technology: "🖥️",
  internet: "🌐",
  wifi: "📶",
  mobile: "📱",
  email: "📧",
  website: "🌍",
  settings: "⚙️",
  support: "🛠️",

  // المال والأعمال
  bank: "🏦",
  money: "💰",
  wallet: "👛",
  payment: "💳",
  business: "💼",
  work: "💼",
  briefcase: "💼",

  // المجتمع والخدمات العامة
  mosque: "🕌",
  prayer: "🤲",
  family: "👨‍👩‍👧‍👦",
  community: "🤝",
  volunteer: "❤️",
  charity: "🎁",
  accessibility: "♿",
  documents: "📄",
  calendar: "📅",
  location: "📍",
  map: "🗺️",
  news: "📰",
  announcement: "📢",
  event: "🎉",
  star: "⭐",
  favorite: "❤️",
  Shopping: "🛒",
}

const colorMap = {
  blue: {
    icon: "bg-blue-50",
    hover: "hover:border-blue-200",
    title: "group-hover:text-blue-800",
    link: "text-blue-700",
  },
  green: {
    icon: "bg-green-50",
    hover: "hover:border-green-200",
    title: "group-hover:text-green-800",
    link: "text-green-700",
  },
  red: {
    icon: "bg-red-50",
    hover: "hover:border-red-200",
    title: "group-hover:text-red-800",
    link: "text-red-700",
  },
  orange: {
    icon: "bg-orange-50",
    hover: "hover:border-orange-200",
    title: "group-hover:text-orange-800",
    link: "text-orange-700",
  },
  purple: {
    icon: "bg-purple-50",
    hover: "hover:border-purple-200",
    title: "group-hover:text-purple-800",
    link: "text-purple-700",
  },
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"

const buttonClass =
  "rounded-xl px-5 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50"

// تصنيفات نوع المصدر
const sourceTypes = [
  { value: "document", label: "مستند أو وثيقة رسمية" },
  { value: "official_website", label: "موقع إلكتروني رسمي" },
  { value: "portal", label: "منصة أو بوابة إلكترونية" },
  { value: "official_entity", label: "جهة أو مؤسسة رسمية" },
  { value: "academic", label: "مصدر أكاديمي أو بحثي" },
  { value: "regulation", label: "دليل أو لائحة تنظيمية" },
  { value: "manual", label: "إدخال يدوي للمعلومات" },
  { value: "other", label: "مصدر آخر" },
]

const sourceTypeLabel = (value) =>
  sourceTypes.find((item) => item.value === value)?.label || "غير محدد"

// ===== الإحصائيات والتحليلات =====
const analyticsRanges = {
  day: { label: "يومي", bucket: "day", days: 14 },
  week: { label: "أسبوعي", bucket: "week", days: 84 },
  month: { label: "شهري", bucket: "month", days: 365 },
}

function makeId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16)
  })
}

function getStoredId(kind, key) {
  try {
    const storage = window[kind]
    let id = storage.getItem(key)

    if (!id) {
      id = makeId()
      storage.setItem(key, id)
    }

    return id
  } catch {
    return makeId()
  }
}

// تسجيل حدث تلقائياً: معرّفات عشوائية مجهولة فقط، دون IP أو بيانات شخصية
function trackEvent(eventType, extra = {}) {
  try {
    supabase
      .from("analytics_events")
      .insert({
        event_type: eventType,
        visitor_id: getStoredId("localStorage", "rafiq_visitor_id"),
        session_id: getStoredId("sessionStorage", "rafiq_session_id"),
        section_id: extra.section_id || null,
        card_id: extra.card_id || null,
      })
      .then(({ error }) => {
        if (error) console.warn("Analytics error:", error.message)
      })
  } catch (error) {
    console.warn("Analytics error:", error)
  }
}

function ammanDateString(date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Amman" }).format(
    date
  )
}

function bucketLabel(bucket, kind) {
  const date = new Date(`${bucket}T00:00:00`)

  if (kind === "month") {
    return date.toLocaleDateString("ar", { month: "short", year: "2-digit" })
  }

  return date.toLocaleDateString("ar", { day: "numeric", month: "short" })
}

function changeLabel(current, previous) {
  const c = Number(current) || 0
  const p = Number(previous) || 0

  if (p === 0) {
    return c > 0 ? { text: "جديد", tone: "up" } : { text: "—", tone: "flat" }
  }

  const pct = Math.round(((c - p) / p) * 100)

  if (pct === 0) return { text: "0%", tone: "flat" }

  return {
    text: `${pct > 0 ? "+" : "−"}${Math.abs(pct)}%`,
    tone: pct > 0 ? "up" : "down",
  }
}

function AnalyticsStat({ label, value, previous, showChange = true }) {
  const change = showChange ? changeLabel(value, previous) : null
  const tone =
    change?.tone === "up"
      ? "text-green-700"
      : change?.tone === "down"
      ? "text-red-600"
      : "text-slate-400"

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-black text-green-800">
        {(Number(value) || 0).toLocaleString("en-US")}
      </p>
      {change && (
        <p className={`mt-1 text-xs font-bold ${tone}`} dir="ltr">
          {change.text}
        </p>
      )}
    </div>
  )
}

function AnalyticsChart({ rows, bucket }) {
  if (rows.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-slate-400">
        لا توجد بيانات في هذه الفترة.
      </p>
    )
  }

  const max = Math.max(1, ...rows.map((row) => row.visits))

  return (
    <div className="flex min-h-[200px] items-end gap-1 sm:gap-2">
      {rows.map((row) => (
        <div
          key={row.bucket}
          title={`${bucketLabel(row.bucket, bucket)}: ${row.visits} زيارة، ${row.unique_visitors} زائر فريد`}
          className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1"
        >
          <span className="text-[10px] font-bold text-slate-500">
            {row.visits}
          </span>
          <div
            className="w-full max-w-[28px] rounded-t-lg bg-green-600"
            style={{
              height: `${Math.max(4, Math.round((row.visits / max) * 140))}px`,
            }}
          />
          <span className="w-full truncate text-center text-[10px] text-slate-400">
            {bucketLabel(row.bucket, bucket)}
          </span>
        </div>
      ))}
    </div>
  )
}

function AnalyticsTopList({ title, items, emptyText }) {
  const max = Math.max(1, ...items.map((item) => Number(item.views) || 0))

  return (
    <div className="rounded-2xl border border-slate-100 p-5">
      <h4 className="mb-4 font-black text-slate-900">{title}</h4>

      {items.length === 0 ? (
        <p className="py-4 text-center text-sm text-slate-400">{emptyText}</p>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.item_id}>
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-bold text-slate-700">
                  {item.item_name}
                </span>
                <span className="shrink-0 text-slate-500">
                  {(Number(item.views) || 0).toLocaleString("en-US")}
                </span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-green-50">
                <div
                  className="h-2 rounded-full bg-green-600"
                  style={{
                    width: `${((Number(item.views) || 0) / max) * 100}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function buildSectionOptions(allSections, parentId = null, depth = 0) {
  return allSections
    .filter((section) => (section.parent_id || null) === parentId)
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
    .flatMap((section) => [
      { ...section, depth },
      ...buildSectionOptions(allSections, section.id, depth + 1),
    ])
}

function getSectionPath(allSections, sectionId) {
  const path = []
  let current = allSections.find((section) => section.id === sectionId)
  while (current) {
    path.unshift(current.name)
    current = allSections.find((section) => section.id === current.parent_id)
  }
  return path.join(" / ")
}

async function uploadRafiqImage(file, folder) {
  if (!file) return null
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"]
  if (!allowedTypes.includes(file.type)) {
    throw new Error("الصيغ المدعومة هي JPG وPNG وWebP وGIF فقط.")
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.")
  }

  const mimeExtensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
  }
  const namedExtension = file.name.includes(".")
    ? file.name.split(".").pop()
    : mimeExtensions[file.type]
  const extension = (namedExtension || mimeExtensions[file.type] || "jpg")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "") || "jpg"
  const filePath = `${folder}/${Date.now()}-${makeId()}.${extension}`
  const { error } = await supabase.storage
    .from("rafiq-images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    })

  if (error) throw error

  const { data } = supabase.storage
    .from("rafiq-images")
    .getPublicUrl(filePath)

  return data.publicUrl
}

const appointmentInputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"

function AppointmentBookingPage({ onBack }) {
  const [settings, setSettings] = useState(null)
  const [slots, setSlots] = useState([])
  const [selectedSlot, setSelectedSlot] = useState("")
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(null)
  const [form, setForm] = useState({
    full_name: "", email: "", phone: "", university: "", topic: "", details: "",
  })

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      const [settingsResult, slotsResult] = await Promise.all([
        supabase.from("appointment_settings").select("*").eq("id", true).maybeSingle(),
        supabase.rpc("get_available_appointment_slots"),
      ])
      if (!active) return
      if (settingsResult.error || slotsResult.error) {
        setError("تعذر تحميل المواعيد حاليًا. يرجى المحاولة لاحقًا.")
      } else {
        setSettings(settingsResult.data)
        setSlots(settingsResult.data?.is_enabled ? (slotsResult.data || []) : [])
      }
      setLoading(false)
    }
    load()
    return () => { active = false }
  }, [])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function submit(event) {
    event.preventDefault()
    setError("")
    if (!selectedSlot) return setError("يرجى اختيار موعد متاح.")
    setSending(true)
    try {
      const { data, error: bookingError } = await supabase.rpc("book_appointment", {
        p_slot_id: selectedSlot,
        p_full_name: form.full_name.trim(),
        p_email: form.email.trim(),
        p_phone: form.phone.trim() || null,
        p_university: form.university.trim() || null,
        p_topic: form.topic.trim(),
        p_details: form.details.trim(),
      })
      if (bookingError) throw bookingError
      const booking = data?.appointment || data
      if (!booking?.reference_code) throw new Error("لم يصل رقم الطلب من الخادم.")
      let emailWarning = ""
      const { error: emailError } = await supabase.functions.invoke("send-appointment-emails", {
        body: { reference_code: booking.reference_code },
      })
      if (emailError) {
        console.error("Appointment email error:", emailError)
        emailWarning = " تم تسجيل طلبك، لكن تعذر إرسال إشعار البريد حاليًا."
      }
      setSuccess({ reference_code: booking.reference_code, emailWarning })
      setSlots((current) => current.filter((slot) => slot.id !== selectedSlot))
      setSelectedSlot("")
      setForm({ full_name: "", email: "", phone: "", university: "", topic: "", details: "" })
    } catch (err) {
      console.error("Appointment booking error:", err)
      setError(err.message || "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.")
    } finally {
      setSending(false)
    }
  }

  const dateText = (value) => new Date(value).toLocaleString("ar-JO", {
    dateStyle: "full", timeStyle: "short", timeZone: "Asia/Amman",
  })

  return (
    <div dir="rtl" className="min-h-screen bg-[#f7faf7] px-4 py-8 text-slate-800 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <button onClick={onBack} className="mb-6 text-sm font-bold text-green-700 hover:text-green-900">← العودة إلى رفيق</button>
        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-7 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-3xl">🎥</div>
            <h1 className="mt-4 text-2xl font-black text-slate-900">طلب التواصل المرئي</h1>
            <p className="mt-3 text-sm leading-7 text-slate-500">اختر أحد المواعيد المتاحة وأرسل طلبك. ستصلك رسالة باستلام الطلب على بريدك الإلكتروني.</p>
          </div>
          {success ? (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
              <div className="text-3xl">✓</div>
              <h2 className="mt-3 text-xl font-black text-green-800">تم تسجيل طلبك بنجاح</h2>
              <p className="mt-2 text-sm text-slate-700">رقم الطلب المرجعي:</p>
              <p className="mt-2 select-all text-2xl font-black tracking-wider text-green-800">{success.reference_code}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">احتفظ بالرقم لمتابعة طلبك. {success.emailWarning}</p>
              <button onClick={() => setSuccess(null)} className="mt-5 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white">إرسال طلب آخر</button>
            </div>
          ) : loading ? (
            <p className="py-10 text-center text-slate-500">جارٍ تحميل المواعيد...</p>
          ) : error && !settings ? (
            <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>
          ) : !settings?.is_enabled ? (
            <div className="rounded-2xl bg-slate-50 p-6 text-center text-slate-600">خدمة التواصل المرئي غير متاحة حاليًا. يرجى المحاولة لاحقًا.</div>
          ) : slots.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 p-6 text-center text-slate-600">لا توجد مواعيد متاحة للحجز حاليًا. يرجى زيارة الصفحة لاحقًا.</div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold">الموعد المتاح *</label>
                <select required value={selectedSlot} onChange={(e) => setSelectedSlot(e.target.value)} className={appointmentInputClass}>
                  <option value="">اختر الموعد</option>
                  {slots.map((slot) => <option key={slot.id} value={slot.id}>{dateText(slot.starts_at)} — {new Date(slot.ends_at).toLocaleTimeString("ar-JO", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Amman" })}</option>)}
                </select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="mb-2 block text-sm font-bold">الاسم الكامل *</label><input required name="full_name" value={form.full_name} onChange={updateField} className={appointmentInputClass} maxLength={120} /></div>
                <div><label className="mb-2 block text-sm font-bold">البريد الإلكتروني *</label><input required type="email" name="email" value={form.email} onChange={updateField} className={appointmentInputClass} dir="ltr" maxLength={254} /></div>
                <div><label className="mb-2 block text-sm font-bold">رقم الهاتف (اختياري)</label><input name="phone" value={form.phone} onChange={updateField} className={appointmentInputClass} dir="ltr" maxLength={30} /></div>
                <div><label className="mb-2 block text-sm font-bold">الجامعة (اختياري)</label><input name="university" value={form.university} onChange={updateField} className={appointmentInputClass} maxLength={160} /></div>
              </div>
              <div><label className="mb-2 block text-sm font-bold">موضوع التواصل *</label><input required name="topic" value={form.topic} onChange={updateField} className={appointmentInputClass} maxLength={180} /></div>
              <div><label className="mb-2 block text-sm font-bold">شرح مختصر للطلب *</label><textarea required name="details" value={form.details} onChange={updateField} rows={4} className={appointmentInputClass} maxLength={3000} /></div>
              {error && <p className="rounded-xl bg-red-50 p-3 text-sm leading-6 text-red-700">{error}</p>}
              <button disabled={sending} className="w-full rounded-xl bg-green-700 px-5 py-4 text-sm font-bold text-white hover:bg-green-800 disabled:opacity-50">{sending ? "جارٍ إرسال الطلب..." : "إرسال طلب التواصل"}</button>
              <p className="text-xs leading-6 text-slate-400">إرسال الطلب لا يعني تأكيد الموعد؛ سيقوم المسؤول بمراجعة الطلب والتواصل معك.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

function AppointmentAdminPanel() {
  const [settings, setSettings] = useState({ id: true, is_enabled: false, min_days_ahead: 2, max_days_ahead: 60, default_capacity: 1 })
  const [slots, setSlots] = useState([])
  const [requests, setRequests] = useState([])
  const [form, setForm] = useState({ starts_at: "", ends_at: "", capacity: 1, is_published: true })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  async function load() {
  setLoading(true)
  setError("")

  const [settingsResult, slotsResult, requestsResult] = await Promise.all([
    supabase
      .from("appointment_settings")
      .select("*")
      .eq("id", true)
      .maybeSingle(),

    supabase
      .from("appointment_slots")
      .select("*")
      .order("starts_at", { ascending: false })
      .limit(100),

    supabase
      .from("appointments")
      .select("*, appointment_slots(starts_at,ends_at)")
      .order("created_at", { ascending: false })
      .limit(100),
  ])

  const errors = []

  if (settingsResult.error) {
    errors.push(`الإعدادات: ${settingsResult.error.message}`)
  }

  if (slotsResult.error) {
    errors.push(`المواعيد: ${slotsResult.error.message}`)
  }

  if (requestsResult.error) {
    errors.push(`الحجوزات: ${requestsResult.error.message}`)
  }

  if (errors.length > 0) {
    setError(errors.join(" | "))
  } else {
    if (settingsResult.data) {
      setSettings(settingsResult.data)
    }

    setSlots(slotsResult.data || [])
    setRequests(requestsResult.data || [])
  }

  setLoading(false)
}

useEffect(() => {
  load()
}, [])
  async function saveSettings(event) {
    event.preventDefault(); setSaving(true); setMessage(""); setError("")
    const { error: saveError } = await supabase.from("appointment_settings").upsert({
      id: true, is_enabled: settings.is_enabled,
      min_days_ahead: Number(settings.min_days_ahead),
      max_days_ahead: Number(settings.max_days_ahead),
      default_capacity: Number(settings.default_capacity), updated_at: new Date().toISOString(),
    }, { onConflict: "id" })
    if (saveError) setError(saveError.message)
    else setMessage("تم حفظ إعدادات الخدمة.")
    setSaving(false)
  }

  async function addSlot(event) {
    event.preventDefault(); setSaving(true); setMessage(""); setError("")
    const starts = new Date(form.starts_at)
    const ends = new Date(form.ends_at)
    if (!form.starts_at || !form.ends_at || ends <= starts) {
      setError("تأكد من إدخال تاريخ ووقت صحيحين، وأن وقت النهاية بعد البداية."); setSaving(false); return
    }
    const { error: insertError } = await supabase.from("appointment_slots").insert({
      starts_at: starts.toISOString(), ends_at: ends.toISOString(),
      capacity: Math.max(1, Number(form.capacity) || 1), is_published: form.is_published,
    })
    if (insertError) setError(insertError.message)
    else { setMessage("تمت إضافة الموعد."); setForm({ starts_at: "", ends_at: "", capacity: settings.default_capacity || 1, is_published: true }); await load() }
    setSaving(false)
  }

  async function toggleSlot(slot) {
    const { error: updateError } = await supabase.from("appointment_slots").update({ is_published: !slot.is_published }).eq("id", slot.id)
    if (updateError) setError(updateError.message)
    else await load()
  }

  const fmt = (value) => new Date(value).toLocaleString("ar-JO", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Amman" })
  const field = "w-full rounded-xl border border-white/70 bg-white px-4 py-3 text-sm text-slate-800 outline-none focus:border-green-700"

  if (loading) return <div className="rounded-2xl bg-white p-10 text-center text-slate-500">جارٍ تحميل إعدادات المواعيد...</div>
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-green-100 bg-green-50 p-5 sm:p-7">
        <h2 className="text-xl font-black text-green-900">إعدادات خدمة التواصل المرئي</h2>
        <p className="mt-2 text-sm leading-7 text-green-900/70">تحكم في إتاحة الخدمة وسياسة الحجز. لا تظهر المواعيد للطلاب إلا بعد نشرها.</p>
        <form onSubmit={saveSettings} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="flex items-center gap-3 rounded-xl bg-white p-4 text-sm font-bold"><input type="checkbox" checked={!!settings.is_enabled} onChange={(e) => setSettings((s) => ({ ...s, is_enabled: e.target.checked }))} className="h-5 w-5 accent-green-700" /> تفعيل استقبال الطلبات</label>
          <div><label className="mb-2 block text-sm font-bold text-green-950">أقل مدة قبل الموعد (بالأيام)</label><input type="number" min="0" max="365" value={settings.min_days_ahead} onChange={(e) => setSettings((s) => ({ ...s, min_days_ahead: e.target.value }))} className={field} /></div>
          <div><label className="mb-2 block text-sm font-bold text-green-950">أقصى مدة للحجز المسبق (بالأيام)</label><input type="number" min="1" max="730" value={settings.max_days_ahead} onChange={(e) => setSettings((s) => ({ ...s, max_days_ahead: e.target.value }))} className={field} /></div>
          <div><label className="mb-2 block text-sm font-bold text-green-950">السعة الافتراضية لكل موعد</label><input type="number" min="1" max="50" value={settings.default_capacity} onChange={(e) => setSettings((s) => ({ ...s, default_capacity: e.target.value }))} className={field} /></div>
          <div className="sm:col-span-2"><button disabled={saving} className="rounded-xl bg-green-800 px-6 py-3 text-sm font-bold text-white disabled:opacity-50">حفظ الإعدادات</button></div>
        </form>
      </section>
      <section className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-7">
        <h2 className="text-xl font-black text-slate-900">إضافة موعد جديد</h2>
        <form onSubmit={addSlot} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><label className="mb-2 block text-sm font-bold">بداية الموعد</label><input required type="datetime-local" value={form.starts_at} onChange={(e) => setForm((s) => ({ ...s, starts_at: e.target.value }))} className={appointmentInputClass} /></div>
          <div><label className="mb-2 block text-sm font-bold">نهاية الموعد</label><input required type="datetime-local" value={form.ends_at} onChange={(e) => setForm((s) => ({ ...s, ends_at: e.target.value }))} className={appointmentInputClass} /></div>
          <div><label className="mb-2 block text-sm font-bold">عدد الحجوزات المسموح بها</label><input required type="number" min="1" max="50" value={form.capacity} onChange={(e) => setForm((s) => ({ ...s, capacity: e.target.value }))} className={appointmentInputClass} /></div>
          <label className="flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm font-bold"><input type="checkbox" checked={form.is_published} onChange={(e) => setForm((s) => ({ ...s, is_published: e.target.checked }))} className="h-5 w-5 accent-green-700" /> نشر الموعد للطلاب مباشرة</label>
          <div className="sm:col-span-2"><button disabled={saving} className="rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white disabled:opacity-50">إضافة الموعد</button></div>
        </form>
      </section>
      {(message || error) && <p className={`rounded-xl p-4 text-sm ${error ? "bg-red-50 text-red-700" : "bg-green-50 text-green-800"}`}>{error || message}</p>}
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-center justify-between gap-3"><h2 className="text-xl font-black text-slate-900">المواعيد المنشأة</h2><button onClick={load} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold">تحديث</button></div>
        {slots.length === 0 ? <p className="py-8 text-center text-sm text-slate-500">لم تتم إضافة مواعيد بعد.</p> : <div className="mt-4 space-y-3">{slots.map((slot) => <div key={slot.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4"><div><p className="font-bold text-slate-800">{fmt(slot.starts_at)} إلى {new Date(slot.ends_at).toLocaleTimeString("ar-JO", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Amman" })}</p><p className="mt-1 text-xs text-slate-500">السعة: {slot.capacity} · {slot.is_published ? "منشور" : "غير منشور"}</p></div><button onClick={() => toggleSlot(slot)} className={`rounded-lg px-4 py-2 text-sm font-bold ${slot.is_published ? "bg-amber-50 text-amber-800" : "bg-green-50 text-green-800"}`}>{slot.is_published ? "إيقاف النشر" : "نشر الموعد"}</button></div>)}</div>}
      </section>
      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
        <h2 className="text-xl font-black text-slate-900">طلبات الطلاب المستلمة</h2>
        {requests.length === 0 ? <p className="py-8 text-center text-sm text-slate-500">لا توجد طلبات مسجلة حتى الآن.</p> : <div className="mt-4 space-y-3">{requests.map((request) => <article key={request.id} className="rounded-xl border border-slate-100 p-4"><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="font-black text-slate-900">{request.full_name}</p><p className="mt-1 text-xs text-slate-500">{request.reference_code} · {request.email}</p></div><span className="rounded-lg bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">طلب مستلم</span></div><p className="mt-3 text-sm font-bold text-slate-700">{request.topic}</p><p className="mt-1 whitespace-pre-wrap text-sm leading-7 text-slate-600">{request.details}</p><p className="mt-2 text-xs text-slate-500">الموعد: {request.appointment_slots?.starts_at ? fmt(request.appointment_slots.starts_at) : "غير متاح"} · الجامعة: {request.university || "غير محددة"} · الهاتف: {request.phone || "غير مذكور"}</p></article>)}</div>}
      </section>
    </div>
  )
}


function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)
  const [installPrompt, setInstallPrompt] = useState(null)
  const [isAppInstalled, setIsAppInstalled] = useState(false)
  const [installDismissed, setInstallDismissed] = useState(false)
  const [installingApp, setInstallingApp] = useState(false)

  useEffect(() => {
    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    const alreadyInstalled = localStorage.getItem("rafiq_app_installed") === "true"

    if (standalone || alreadyInstalled) setIsAppInstalled(true)

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }

    const handleAppInstalled = () => {
      localStorage.setItem("rafiq_app_installed", "true")
      setIsAppInstalled(true)
      setInstallPrompt(null)
      setInstallDismissed(false)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    window.addEventListener("appinstalled", handleAppInstalled)

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
      window.removeEventListener("appinstalled", handleAppInstalled)
    }
  }, [])

  const [activeSection, setActiveSection] = useState("home")
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState("")

  const [selectedSection, setSelectedSection] = useState(null)
  const [selectedCard, setSelectedCard] = useState(null)
  const [sectionTrail, setSectionTrail] = useState([])
  const [publicSubsections, setPublicSubsections] = useState([])
  const [publicCards, setPublicCards] = useState([])
  const [cardsLoading, setCardsLoading] = useState(false)
  const [cardsError, setCardsError] = useState("")

  const [session, setSession] = useState(null)
  const [authChecking, setAuthChecking] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState("")

  const [adminSections, setAdminSections] = useState([])
  const [cards, setCards] = useState([])
  const [knowledgeSources, setKnowledgeSources] = useState([])
  const [adminLoading, setAdminLoading] = useState(false)
  const [adminError, setAdminError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")
  // RAFIQ AI
const [chatOpen, setChatOpen] = useState(false)
const [pushSupported, setPushSupported] = useState(false)
const [pushPermission, setPushPermission] = useState("default")
const [pushLoading, setPushLoading] = useState(false)
const [pushMessage, setPushMessage] = useState("")
useEffect(() => {
  const supported =
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window

  setPushSupported(supported)

  if ("Notification" in window) {
    setPushPermission(Notification.permission)
  }
}, [])
const [chatMessages, setChatMessages] = useState([])
const [chatInput, setChatInput] = useState("")
const [chatLoading, setChatLoading] = useState(false)
const [chatError, setChatError] = useState("")

  const [activeTab, setActiveTab] = useState("sections")
  const [sectionForm, setSectionForm] = useState(null)
  const [cardForm, setCardForm] = useState(null)
  const [sectionImageFile, setSectionImageFile] = useState(null)
  const [cardImageFile, setCardImageFile] = useState(null)
  const [sourceForm, setSourceForm] = useState(null)
  const [saving, setSaving] = useState(false)

  const [analytics, setAnalytics] = useState(null)
  const [announcements, setAnnouncements] = useState([])
  const [publicAnnouncements, setPublicAnnouncements] = useState([])
  const [showAllAnnouncements, setShowAllAnnouncements] = useState(false)
  const [expandedAnnouncementIds, setExpandedAnnouncementIds] = useState([])
const [announcementForm, setAnnouncementForm] = useState({
  title: "",
  content: "",
  external_url: "",
  is_published: false,
})
const [announcementLoading, setAnnouncementLoading] = useState(false)
const [announcementSaving, setAnnouncementSaving] = useState(false)
const [editingAnnouncementId, setEditingAnnouncementId] = useState(null)
const [announcementFile, setAnnouncementFile] = useState(null)

// شريط الإعلانات النصّي المتحرك
const [tickerAnnouncements, setTickerAnnouncements] = useState([])
const [publicTickerAnnouncements, setPublicTickerAnnouncements] = useState([])
const [tickerForm, setTickerForm] = useState({ content: "", is_active: true, sort_order: 0 })
const [tickerLoading, setTickerLoading] = useState(false)
const [tickerSaving, setTickerSaving] = useState(false)
const [editingTickerId, setEditingTickerId] = useState(null)
const [tickerMessage, setTickerMessage] = useState("")

const [notificationTitle, setNotificationTitle] = useState("")
const [notificationBody, setNotificationBody] = useState("")
const [notificationUrl, setNotificationUrl] = useState("/")
const [notificationSending, setNotificationSending] = useState(false)
const [notificationMessage, setNotificationMessage] = useState("")
  const [analyticsLoading, setAnalyticsLoading] = useState(false)
  const [analyticsError, setAnalyticsError] = useState("")
  const [analyticsRange, setAnalyticsRange] = useState("day")
  const analyticsRequest = useRef(0)
  const pageViewTracked = useRef(false)
  const returnToSectionsRef = useRef(false)

  const sendPushNotification = async () => {
  if (!notificationTitle.trim() || !notificationBody.trim()) {
    setNotificationMessage("يرجى إدخال عنوان الإشعار ونصه.")
    return
  }

  setNotificationSending(true)
  setNotificationMessage("")

  try {
    const { data, error } = await supabase.functions.invoke("send-notification", {
      body: {
        title: notificationTitle.trim(),
        body: notificationBody.trim(),
        url: notificationUrl.trim() || "/",
      },
    })

    if (error) throw error

    if (data?.sent > 0) {
      setNotificationMessage(
        `تم إرسال الإشعار إلى ${data.sent} جهاز. والأجهزة التي تعذر إرسال الإشعار إليها: ${data.failed || 0}.`
      )
      setNotificationTitle("")
      setNotificationBody("")
    } else if (data?.message === "No subscribers") {
      setNotificationMessage("لا توجد أجهزة مفعّلة للإشعارات حاليًا.")
    } else {
      setNotificationMessage("لم ينجح الإرسال لأي جهاز.")
    }
  } catch (error) {
    console.error("Send notification error:", error)
    setNotificationMessage(error.message || "حدث خطأ أثناء إرسال الإشعار.")
  } finally {
    setNotificationSending(false)
  }
}
  const isAdminRoute =
    currentPath.replace(/\/+$/, "") === "/admin"

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname)
      setSelectedSection(null)
      setSelectedCard(null)
      setSectionTrail([])
      setPublicSubsections([])
    }

    window.addEventListener("popstate", handlePopState)

    return () => {
      window.removeEventListener("popstate", handlePopState)
    }
  }, [])

  function navigate(path) {
    window.history.pushState({}, "", path)
    setCurrentPath(path)
    setSelectedSection(null)
    setSelectedCard(null)
    setSectionTrail([])
    setPublicSubsections([])
    window.scrollTo(0, 0)
  }

  async function installRafiqApp() {
    if (!installPrompt || installingApp) return

    setInstallingApp(true)
    try {
      installPrompt.prompt()
      const choice = await installPrompt.userChoice
      if (choice?.outcome === "dismissed") {
        // إخفاء الزر لهذه الزيارة فقط؛ يظهر مجددًا عند زيارة الموقع لاحقًا.
        setInstallDismissed(true)
      }
      setInstallPrompt(null)
    } catch (error) {
      console.error("RAFIQ app installation error:", error)
    } finally {
      setInstallingApp(false)
    }
  }

  function dismissInstallButton() {
    setInstallDismissed(true)
  }

  function goHome() {
    setSelectedSection(null)
    setSelectedCard(null)
    setSectionTrail([])
    setPublicSubsections([])
    setActiveSection("home")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function openSection(section) {
    if (!session) trackEvent("section_view", { section_id: section.id })
    if (selectedSection) {
      setSectionTrail((current) => [...current, selectedSection])
    } else {
      setSectionTrail([])
    }
    setSelectedSection(section)
    setSelectedCard(null)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function openCard(card) {
    if (!session) {
      trackEvent("card_view", {
        section_id: selectedSection?.id,
        card_id: card.id,
      })
    }
    setSelectedCard(card)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function goBackFromDetails() {
    if (selectedCard) {
      setSelectedCard(null)
    } else if (sectionTrail.length > 0) {
      const previousSection = sectionTrail[sectionTrail.length - 1]
      setSelectedSection(previousSection)
      setSectionTrail((current) => current.slice(0, -1))
    } else {
      setSelectedSection(null)
      setPublicCards([])
      setPublicSubsections([])
      // عند الخروج من القسم العام، نرجع إلى موضع قائمة الأقسام في الصفحة الرئيسية.
      returnToSectionsRef.current = true
      return
    }

    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  useEffect(() => {
    if (!selectedSection && returnToSectionsRef.current) {
      returnToSectionsRef.current = false
      document.getElementById("services")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }, [selectedSection])

  useEffect(() => {
    let mounted = true

    async function checkSession() {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) {
        console.error(error)
      }

      setSession(data?.session || null)
      setAuthChecking(false)
    }

    checkSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (!mounted) return

      setSession(newSession)
      setIsAdmin(false)
      setAuthChecking(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])
  useEffect(() => {
  loadPublicAnnouncements()
  loadPublicTickerAnnouncements()
}, [])

  useEffect(() => {
    let mounted = true

    async function verifyAdmin() {
      setIsAdmin(false)

      if (!session?.user?.id) return

      const { data, error } = await supabase
        .from("admin_users")
        .select("user_id, is_active")
        .eq("user_id", session.user.id)
        .eq("is_active", true)
        .maybeSingle()

      if (!mounted) return

      if (error) {
        console.error("Admin verification error:", error)
        setAdminError("تعذر التحقق من صلاحيات المدير.")
        return
      }

      setIsAdmin(Boolean(data))
    }

    verifyAdmin()

    return () => {
      mounted = false
    }
  }, [session])

  useEffect(() => {
    if (isAdminRoute) return

    let mounted = true

    async function loadSections() {
      setLoading(true)
      setLoadError("")

      const { data, error } = await supabase
        .from("sections")
        .select("*")
        .eq("is_published", true)
        .is("parent_id", null)
        .order("sort_order", { ascending: true })

      if (!mounted) return

      if (error) {
        console.error(error)
        setLoadError("تعذر تحميل الأقسام حالياً. يرجى المحاولة لاحقاً.")
        setSections([])
      } else {
        setSections(data || [])
      }

      setLoading(false)
    }

    loadSections()

    return () => {
      mounted = false
    }
  }, [isAdminRoute])

  useEffect(() => {
    if (isAdminRoute || !selectedSection) return

    let mounted = true

    async function loadPublicCards() {
      setCardsLoading(true)
      setCardsError("")
      setPublicCards([])
      setPublicSubsections([])

      const [cardsResult, sectionsResult] = await Promise.all([
        supabase
          .from("service_cards")
          .select("*")
          .eq("section_id", selectedSection.id)
          .eq("is_published", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("sections")
          .select("*")
          .eq("parent_id", selectedSection.id)
          .eq("is_published", true)
          .order("sort_order", { ascending: true }),
      ])

      if (!mounted) return

      if (cardsResult.error || sectionsResult.error) {
        console.error("Public section content error:", cardsResult.error || sectionsResult.error)
        setCardsError("تعذر تحميل محتويات هذا القسم.")
      } else {
        setPublicCards(cardsResult.data || [])
        setPublicSubsections(sectionsResult.data || [])
      }

      setCardsLoading(false)
    }

    loadPublicCards()

    return () => {
      mounted = false
    }
  }, [selectedSection, isAdminRoute])

  async function loadAdminData() {
    setAdminLoading(true)
    setAdminError("")

    const [sectionsResult, cardsResult, sourcesResult] = await Promise.all([
      supabase
        .from("sections")
        .select("*")
        .order("sort_order", { ascending: true }),

      supabase
        .from("service_cards")
        .select("*")
        .order("sort_order", { ascending: true }),

      supabase
        .from("knowledge_sources")
        .select("*")
        .order("created_at", { ascending: false }),
    ])

    if (sectionsResult.error || cardsResult.error || sourcesResult.error) {
      console.error(
        sectionsResult.error || cardsResult.error || sourcesResult.error
      )
      setAdminError(
        "تعذر تحميل بيانات الإدارة أو مصادر المعرفة. تحقق من صلاحيات الجداول."
      )
    } else {
      setAdminSections(sectionsResult.data || [])
      setCards(cardsResult.data || [])
      setKnowledgeSources(sourcesResult.data || [])
    }

    setAdminLoading(false)
  }

  useEffect(() => {
    if (isAdminRoute && isAdmin) {
      loadAdminData()
    }
  }, [isAdminRoute, isAdmin])

  // تسجيل الزيارة تلقائياً مرة واحدة لكل تحميل للموقع (دون المدير)
  useEffect(() => {
    if (authChecking || isAdminRoute || session) return
    if (pageViewTracked.current) return

    pageViewTracked.current = true
    trackEvent("page_view")
  }, [authChecking, isAdminRoute, session])

  async function loadAnalytics(rangeKey, silent = false) {
    const requestId = ++analyticsRequest.current
    const config = analyticsRanges[rangeKey]

    if (!silent) setAnalyticsLoading(true)
    setAnalyticsError("")

    const now = new Date()
    const to = new Date(now.getTime() + 60 * 1000)
    const from = new Date(now.getTime() - config.days * 86400000)
    const previousFrom = new Date(from.getTime() - config.days * 86400000)

    const [current, previous, active, series, topSections, topCards] =
      await Promise.all([
        supabase.rpc("analytics_summary", {
          p_from: from.toISOString(),
          p_to: to.toISOString(),
        }),
        supabase.rpc("analytics_summary", {
          p_from: previousFrom.toISOString(),
          p_to: from.toISOString(),
        }),
        supabase.rpc("analytics_active_now"),
        supabase.rpc("analytics_timeseries", {
          p_from: from.toISOString(),
          p_to: to.toISOString(),
          p_bucket: config.bucket,
        }),
        supabase.rpc("analytics_top", {
          p_from: from.toISOString(),
          p_to: to.toISOString(),
          p_kind: "section",
          p_limit: 5,
        }),
        supabase.rpc("analytics_top", {
          p_from: from.toISOString(),
          p_to: to.toISOString(),
          p_kind: "card",
          p_limit: 5,
        }),
      ])

    if (requestId !== analyticsRequest.current) return

    const firstError =
      current.error ||
      previous.error ||
      active.error ||
      series.error ||
      topSections.error ||
      topCards.error

    if (firstError) {
      console.error("Analytics load error:", firstError)
      setAnalyticsError(
        "تعذر تحميل الإحصائيات. تأكد من تشغيل ملف SQL الخاص بالإحصائيات في Supabase."
      )
      setAnalyticsLoading(false)
      return
    }

    let rows = (series.data || []).map((row) => ({
      bucket: String(row.bucket),
      visits: Number(row.visits) || 0,
      unique_visitors: Number(row.unique_visitors) || 0,
    }))

    if (config.bucket === "day") {
      const byDay = new Map(rows.map((row) => [row.bucket, row]))
      rows = []

      for (let i = config.days - 1; i >= 0; i--) {
        const key = ammanDateString(new Date(now.getTime() - i * 86400000))
        rows.push(
          byDay.get(key) || { bucket: key, visits: 0, unique_visitors: 0 }
        )
      }
    }

    setAnalytics({
      rangeKey,
      current: current.data || {},
      previous: previous.data || {},
      active: Number(active.data) || 0,
      rows,
      topSections: topSections.data || [],
      topCards: topCards.data || [],
      updatedAt: new Date(),
    })
    setAnalyticsLoading(false)
  }

  // تحميل الإحصائيات وتحديثها تلقائياً كل دقيقة أثناء فتح التبويب
  useEffect(() => {
    if (!(isAdminRoute && isAdmin && activeTab === "analytics")) return

    loadAnalytics(analyticsRange, false)

    const timer = setInterval(() => {
      loadAnalytics(analyticsRange, true)
    }, 60000)

    return () => clearInterval(timer)
  }, [isAdminRoute, isAdmin, activeTab, analyticsRange])

  async function handleLogin(event) {
    event.preventDefault()

    setLoginLoading(true)
    setLoginError("")
    setAdminError("")

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) {
      setLoginError(
        "تعذر تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور."
      )
      setLoginLoading(false)
      return
    }

    const { data: adminData, error: adminCheckError } = await supabase
      .from("admin_users")
      .select("user_id, is_active")
      .eq("user_id", data.user.id)
      .eq("is_active", true)
      .maybeSingle()

    if (adminCheckError || !adminData) {
      await supabase.auth.signOut()
      setLoginError(
        "هذا الحساب لا يملك صلاحية الدخول إلى لوحة الإدارة."
      )
      setLoginLoading(false)
      return
    }

    setSession(data.session)
    setIsAdmin(true)
    setPassword("")
    setLoginLoading(false)
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setAdminError("تعذر تسجيل الخروج. حاول مرة أخرى.")
      return
    }

    setSession(null)
    setIsAdmin(false)
    setEmail("")
    setPassword("")
    setSectionForm(null)
    setCardForm(null)
    navigate("/")
  }

  function newSection(parentId = null) {
    setSectionForm({
      id: null,
      name: "",
      slug: "",
      description: "",
      icon: "landmark",
      color: "green",
      parent_id: parentId || null,
      image_url: null,
      sort_order: adminSections.length + 1,
      is_published: true,
    })
    setSectionImageFile(null)
  }

  function editSection(section) {
    setSectionForm({ ...section, parent_id: section.parent_id || null })
    setSectionImageFile(null)
  }

  function getSectionDescendantIds(sectionId) {
    const descendants = new Set()
    const visit = (parentId) => {
      adminSections
        .filter((item) => item.parent_id === parentId)
        .forEach((child) => {
          if (!descendants.has(child.id)) {
            descendants.add(child.id)
            visit(child.id)
          }
        })
    }
    visit(sectionId)
    return descendants
  }

  async function saveSection(event) {
    event.preventDefault()
    if (!sectionForm) return

    setSaving(true)
    setAdminError("")
    setSuccessMessage("")

    try {
      const payload = {
        name: sectionForm.name.trim(),
        slug: sectionForm.slug.trim(),
        description: sectionForm.description || "",
        icon: sectionForm.icon || "info",
        color: sectionForm.color || "green",
        parent_id: sectionForm.parent_id || null,
        image_url: sectionForm.image_url || null,
        sort_order: Number(sectionForm.sort_order) || 0,
        is_published: Boolean(sectionForm.is_published),
      }

      if (!payload.name || !payload.slug) {
        throw new Error("يرجى إدخال اسم القسم والمعرّف المختصر.")
      }
      if (sectionForm.id && payload.parent_id === sectionForm.id) {
        throw new Error("لا يمكن جعل القسم أبًا لنفسه.")
      }
      if (sectionForm.id && getSectionDescendantIds(sectionForm.id).has(payload.parent_id)) {
        throw new Error("لا يمكن نقل القسم إلى أحد أقسامه الفرعية.")
      }

      if (sectionImageFile) {
        payload.image_url = await uploadRafiqImage(sectionImageFile, "sections")
      }

      const result = sectionForm.id
        ? await supabase
            .from("sections")
            .update(payload)
            .eq("id", sectionForm.id)
        : await supabase.from("sections").insert(payload)

      if (result.error) throw result.error

      setSuccessMessage("تم حفظ القسم بنجاح.")
      setSectionForm(null)
      setSectionImageFile(null)
      await loadAdminData()
    } catch (error) {
      console.error("Save section error:", error)
      setAdminError(error.message || "تعذر حفظ القسم. تحقق من البيانات والصلاحيات.")
    } finally {
      setSaving(false)
    }
  }

  async function deleteSection(section) {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف قسم "${section.name}"؟`
    )

    if (!confirmed) return

    setAdminError("")
    setSuccessMessage("")

    const { error } = await supabase
      .from("sections")
      .delete()
      .eq("id", section.id)

    if (error) {
      console.error(error)
      setAdminError("تعذر حذف القسم. قد توجد بطاقات مرتبطة به.")
    } else {
      setSuccessMessage("تم حذف القسم.")
      await loadAdminData()
    }
  }

  function newCard(sectionId = null) {
    const availableSections = buildSectionOptions(adminSections)
    setCardForm({
      id: null,
      section_id: sectionId || availableSections[0]?.id || "",
      title: "",
      description: "",
      icon: "info",
      color: "green",
      content_type: "text",
      content: "",
      source_url: "",
      image_url: null,
      sort_order: cards.length + 1,
      is_published: true,
      verified_at: null,
    })
    setCardImageFile(null)
  }

  function editCard(card) {
    setCardForm({
      ...card,
      content:
        typeof card.content === "string"
          ? card.content
          : JSON.stringify(card.content ?? "", null, 2),
    })
    setCardImageFile(null)
  }

  async function saveCard(event) {
    event.preventDefault()
    if (!cardForm) return

    setSaving(true)
    setAdminError("")
    setSuccessMessage("")

    try {
      const payload = {
        section_id: cardForm.section_id,
        title: cardForm.title.trim(),
        description: cardForm.description || "",
        icon: cardForm.icon || "info",
        color: cardForm.color || "green",
        content_type: cardForm.content_type || "text",
        content: cardForm.content,
        source_url: cardForm.source_url || null,
        image_url: cardForm.image_url || null,
        sort_order: Number(cardForm.sort_order) || 0,
        is_published: Boolean(cardForm.is_published),
        verified_at: cardForm.verified_at || null,
      }

      if (!payload.section_id || !payload.title) {
        throw new Error("يرجى اختيار القسم وإدخال عنوان البطاقة.")
      }

      if (cardImageFile) {
        payload.image_url = await uploadRafiqImage(cardImageFile, "cards")
      }

      const result = cardForm.id
        ? await supabase
            .from("service_cards")
            .update(payload)
            .eq("id", cardForm.id)
        : await supabase.from("service_cards").insert(payload)

      if (result.error) throw result.error

      setSuccessMessage("تم حفظ البطاقة بنجاح.")
      setCardForm(null)
      setCardImageFile(null)
      await loadAdminData()
    } catch (error) {
      console.error("Save card error:", error)
      setAdminError(error.message || "تعذر حفظ البطاقة. تحقق من البيانات والصلاحيات.")
    } finally {
      setSaving(false)
    }
  }

  async function deleteCard(card) {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف بطاقة "${card.title}"؟`
    )

    if (!confirmed) return

    setAdminError("")
    setSuccessMessage("")

    const { error } = await supabase
      .from("service_cards")
      .delete()
      .eq("id", card.id)

    if (error) {
      console.error(error)
      setAdminError("تعذر حذف البطاقة.")
    } else {
      setSuccessMessage("تم حذف البطاقة.")
      await loadAdminData()
    }
  }

  function newSource() {
    setSourceForm({
      id: null,
      title: "",
      source_type: "document",
      source_url: "",
      content: "",
      language: "ar",
      is_active: true,
      last_verified_at: new Date().toISOString().slice(0, 10),
    })
  }

  function editSource(source) {
    setSourceForm({
      ...source,
      last_verified_at: source.last_verified_at
        ? source.last_verified_at.slice(0, 10)
        : "",
    })
  }

  async function saveSource(event) {
    event.preventDefault()
    if (!sourceForm) return

    setSaving(true)
    setAdminError("")
    setSuccessMessage("")

    const payload = {
      title: sourceForm.title.trim(),
      source_type: sourceForm.source_type || "other",
      source_url: sourceForm.source_url.trim() || null,
      content: sourceForm.content || "",
      language: sourceForm.language || "ar",
      is_active: Boolean(sourceForm.is_active),
      last_verified_at: sourceForm.last_verified_at
        ? new Date(`${sourceForm.last_verified_at}T00:00:00`).toISOString()
        : null,
    }

    if (!payload.title) {
      setAdminError("يرجى إدخال عنوان المصدر.")
      setSaving(false)
      return
    }

    const result = sourceForm.id
      ? await supabase
          .from("knowledge_sources")
          .update(payload)
          .eq("id", sourceForm.id)
      : await supabase.from("knowledge_sources").insert(payload)

    if (result.error) {
      console.error("Knowledge source save error:", result.error)
      setAdminError("تعذر حفظ مصدر المعرفة. تحقق من البيانات والصلاحيات.")
    } else {
      setSuccessMessage("تم حفظ مصدر المعرفة بنجاح.")
      setSourceForm(null)
      await loadAdminData()
    }

    setSaving(false)
  }

  async function deleteSource(source) {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف مصدر "${source.title}"؟`
    )

    if (!confirmed) return

    setAdminError("")
    setSuccessMessage("")

    const { error } = await supabase
      .from("knowledge_sources")
      .delete()
      .eq("id", source.id)

    if (error) {
      console.error("Knowledge source delete error:", error)
      setAdminError("تعذر حذف مصدر المعرفة.")
    } else {
      setSuccessMessage("تم حذف مصدر المعرفة.")
      await loadAdminData()
    }
  }
  async function subscribeToPush() {
  if (pushLoading) return

  setPushLoading(true)
  setPushMessage("")

  try {
    if (!pushSupported) {
      throw new Error("المتصفح لا يدعم الإشعارات.")
    }

    const publicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY

    if (!publicKey) {
      throw new Error("مفتاح الإشعارات العام غير موجود.")
    }

    const permission = await Notification.requestPermission()
    setPushPermission(permission)

    if (permission !== "granted") {
      throw new Error("لم يتم السماح بالإشعارات.")
    }

    const registration = await navigator.serviceWorker.ready

    const applicationServerKey = Uint8Array.from(
      atob(publicKey.replace(/-/g, "+").replace(/_/g, "/")),
      (char) => char.charCodeAt(0)
    )

   /*let subscription = await registration.pushManager.getSubscription()

    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey,
      })
    }*/ 
   let subscription = await registration.pushManager.getSubscription()

if (subscription) await subscription.unsubscribe()

subscription = await registration.pushManager.subscribe({
  userVisibleOnly: true,
  applicationServerKey,
})

    const { error } = await supabase.functions.invoke("subscribe-push", {
      body: subscription.toJSON(),
    })

    if (error) throw error

    setPushMessage("تم تفعيل الإشعارات بنجاح.")
  } catch (error) {
    console.error("Push subscription error:", error)
    setPushMessage(
      error?.message || "تعذر تفعيل الإشعارات حالياً."
    )
  } finally {
    setPushLoading(false)
  }
}
async function loadAnnouncements() {
  setAnnouncementLoading(true)

  try {
    const { data, error } = await supabase
      .from("announcements")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error

    setAnnouncements(data || [])
  } catch (error) {
    console.error("Load announcements error:", error)
    alert("تعذر تحميل الإعلانات.")
  } finally {
    setAnnouncementLoading(false)
  }
}
async function loadPublicAnnouncements() {
  try {
    const { data, error } = await supabase
      .from("announcements")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false })

    if (error) throw error

    setPublicAnnouncements(data || [])
  } catch (error) {
    console.error("Load public announcements error:", error)
  }
}
async function saveAnnouncement() {
  if (!announcementForm.title.trim()) {
    alert("اكتب عنوان الإعلان أولاً.")
    return
  }

  setAnnouncementSaving(true)

  try {
    let mediaUrl = null
    let mediaType = null

    if (announcementFile) {
      const fileExtension = announcementFile.name.split(".").pop()
      const filePath = `announcements/${crypto.randomUUID()}.${fileExtension}`

      const { error: uploadError } = await supabase.storage
        .from("rafiq-media")
        .upload(filePath, announcementFile)

      if (uploadError) throw uploadError

      const { data } = supabase.storage
        .from("rafiq-media")
        .getPublicUrl(filePath)

      mediaUrl = data.publicUrl
      mediaType = announcementFile.type.startsWith("video/") ||
  /\.(mp4|webm|ogg|mov|m4v)$/i.test(announcementFile.name)
    ? "video"
    : "image"
    }

    const announcementData = {
  ...announcementForm,
}

if (announcementFile) {
  announcementData.media_url = mediaUrl
  announcementData.media_type = mediaType
}

let query

if (editingAnnouncementId) {
  query = supabase
    .from("announcements")
    .update(announcementData)
    .eq("id", editingAnnouncementId)
} else {
  query = supabase
    .from("announcements")
    .insert({
      ...announcementData,
      media_url: mediaUrl,
      media_type: mediaType,
    })
}

const { error } = await query

if (error) throw error

//if (!editingAnnouncementId && announcementData.is_published) {
  //const { data: notificationData, error: notificationError } =
   // await supabase.functions.invoke("send-notification", {
     // body: {
       // title: announcementData.title,
        //body: announcementData.content,
        //url: "/",
    //  },
   // })


 // if (notificationError) {
  //  console.error("Push notification error:", notificationError)
  //} else {
   // console.log("Push notification result:", notificationData)
  //}
//} 
  }
  catch (error) {
    console.error("Save announcement error:", error)
    alert("تعذر حفظ الإعلان. راجع صلاحيات التخزين والجدول.")
  } finally {
    setAnnouncementSaving(false)
  }
}
async function deleteAnnouncement(id) {
  const confirmed = window.confirm("هل أنت متأكد من حذف هذا الإعلان؟")
  if (!confirmed) return

  try {
    const { error } = await supabase
      .from("announcements")
      .delete()
      .eq("id", id)

    if (error) throw error

    await loadAnnouncements()
    alert("تم حذف الإعلان بنجاح.")
  } catch (error) {
    console.error("Delete announcement error:", error)
    alert("تعذر حذف الإعلان.")
  }
}


// تحميل إعلانات الشريط للزوار: الإعلانات المفعّلة فقط
async function loadPublicTickerAnnouncements() {
  const { data, error } = await supabase
    .from("announcement_ticker")
    .select("id, content, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Load public ticker error:", error)
    return
  }

  setPublicTickerAnnouncements(data || [])
}

// تحميل جميع إعلانات الشريط للمدير
async function loadTickerAnnouncements() {
  setTickerLoading(true)

  const { data, error } = await supabase
    .from("announcement_ticker")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Load ticker announcements error:", error)
    setTickerMessage("تعذر تحميل إعلانات الشريط: " + error.message)
  } else {
    setTickerAnnouncements(data || [])
  }

  setTickerLoading(false)
}

function resetTickerForm() {
  setTickerForm({ content: "", is_active: true, sort_order: tickerAnnouncements.length })
  setEditingTickerId(null)
}

async function saveTickerAnnouncement(event) {
  event?.preventDefault()
  const content = tickerForm.content.trim()

  if (!content) {
    setTickerMessage("اكتب نص الإعلان أولاً.")
    return
  }

  setTickerSaving(true)
  setTickerMessage("")

  const payload = {
    content,
    is_active: Boolean(tickerForm.is_active),
    sort_order: Number(tickerForm.sort_order) || 0,
    updated_at: new Date().toISOString(),
  }

  const result = editingTickerId
    ? await supabase.from("announcement_ticker").update(payload).eq("id", editingTickerId)
    : await supabase.from("announcement_ticker").insert(payload)

  if (result.error) {
    console.error("Save ticker announcement error:", result.error)
    setTickerMessage("تعذر حفظ الإعلان: " + result.error.message)
  } else {
    setTickerMessage(editingTickerId ? "تم تحديث الإعلان بنجاح." : "تمت إضافة الإعلان بنجاح.")
    resetTickerForm()
    await Promise.all([loadTickerAnnouncements(), loadPublicTickerAnnouncements()])
  }

  setTickerSaving(false)
}

async function toggleTickerAnnouncement(item) {
  const { error } = await supabase
    .from("announcement_ticker")
    .update({ is_active: !item.is_active, updated_at: new Date().toISOString() })
    .eq("id", item.id)

  if (error) {
    console.error("Toggle ticker announcement error:", error)
    setTickerMessage("تعذر تغيير حالة الإعلان: " + error.message)
    return
  }

  setTickerMessage(item.is_active ? "تم إيقاف الإعلان." : "تم تفعيل الإعلان.")
  await Promise.all([loadTickerAnnouncements(), loadPublicTickerAnnouncements()])
}

async function deleteTickerAnnouncement(id) {
  if (!window.confirm("هل أنت متأكد من حذف هذا الإعلان النصّي؟")) return

  const { error } = await supabase
    .from("announcement_ticker")
    .delete()
    .eq("id", id)

  if (error) {
    console.error("Delete ticker announcement error:", error)
    setTickerMessage("تعذر حذف الإعلان: " + error.message)
    return
  }

  if (editingTickerId === id) resetTickerForm()
  setTickerMessage("تم حذف الإعلان بنجاح.")
  await Promise.all([loadTickerAnnouncements(), loadPublicTickerAnnouncements()])
}
  async function sendChatMessage(event) {
  event?.preventDefault()

  const question = chatInput.trim()
  if (!question || chatLoading) return

  const nextMessages = [
    ...chatMessages,
    { role: "user", content: question },
  ]

  setChatMessages(nextMessages)
  setChatInput("")
  setChatLoading(true)
  setChatError("")

  try {
    const { data, error } = await supabase.functions.invoke("rafiq-ai", {
      body: { messages: nextMessages },
    })

    if (error) throw error

    if (!data?.answer) {
      throw new Error(data?.error || "لم تصل إجابة من المساعد.")
    }

    setChatMessages([
      ...nextMessages,
      { role: "assistant", content: data.answer },
    ])
  } catch (error) {
    console.error("RAFIQ AI error:", error)
    setChatError(
      error?.message || "تعذر الاتصال بالمساعد حالياً. حاول مرة أخرى."
    )
  } finally {
    setChatLoading(false)
  }
}

  if (isAdminRoute && authChecking) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-slate-50"
      >
        <p className="font-semibold text-slate-500">
          جارٍ التحقق من الجلسة...
        </p>
      </div>
    )
  }

  if (isAdminRoute && !isAdmin) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#f8faf8] px-4 py-10"
      >
        <div className="w-full max-w-md rounded-3xl border border-green-100 bg-white p-7 shadow-xl sm:p-9">
          <button
            onClick={() => navigate("/")}
            className="mb-8 text-sm font-bold text-green-700 hover:text-green-900"
          >
            ← العودة إلى رفيق
          </button>

          <div className="mb-7 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-3xl">
              🔐
            </div>

            <h1 className="mt-5 text-2xl font-black text-slate-900">
              لوحة إدارة رفيق
            </h1>

            <p className="mt-2 text-sm leading-7 text-slate-500">
              سجّل الدخول باستخدام حساب المدير المعتمد.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                البريد الإلكتروني
              </label>

              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="admin@example.com"
                dir="ltr"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                كلمة المرور
              </label>

              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                placeholder="••••••••"
                dir="ltr"
              />
            </div>

            {loginError && (
              <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm leading-7 text-red-700">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className={`${buttonClass} w-full bg-green-700 text-white hover:bg-green-800`}
            >
              {loginLoading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
            </button>
          </form>

          <p className="mt-7 text-center text-xs text-slate-400">
            رفيق — لوحة الإدارة الخاصة
          </p>
        </div>
      </div>
    )
  }

  if (currentPath.replace(/\/+$/, "") === "/appointments") {
    return <AppointmentBookingPage onBack={() => navigate("/")} />
  }

  if (isAdminRoute && isAdmin) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#f4f8f7] text-slate-800">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
            <div>
              <h1 className="text-2xl font-black text-green-800">
                لوحة إدارة رفيق
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                إدارة محتوى المنصة ومصادر المعلومات
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate("/")}
                className={`${buttonClass} bg-green-700 text-white hover:bg-green-800`}
              >
                تصفح الموقع
              </button>

              <button
                onClick={handleLogout}
                className={`${buttonClass} bg-red-50 text-red-700 hover:bg-red-100`}
              >
                تسجيل الخروج
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">إجمالي الأقسام</p>
              <p className="mt-2 text-3xl font-black text-green-800">
                {adminSections.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">إجمالي البطاقات</p>
              <p className="mt-2 text-3xl font-black text-green-800">
                {cards.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">مصادر المعرفة</p>
              <p className="mt-2 text-3xl font-black text-green-800">
                {knowledgeSources.length}
              </p>
            </div>

            <div className="col-span-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:col-span-1">
              <p className="text-sm text-slate-500">حالة الحساب</p>
              <p className="mt-2 font-bold text-green-700">مدير مفعّل</p>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => {
                setActiveTab("sections")
                setSectionForm(null)
                setCardForm(null)
                setSourceForm(null)
              }}
              className={`${buttonClass} ${
                activeTab === "sections"
                  ? "bg-green-700 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              إدارة الأقسام
            </button>

            <button
              onClick={() => {
                setActiveTab("cards")
                setSectionForm(null)
                setCardForm(null)
                setSourceForm(null)
              }}
              className={`${buttonClass} ${
                activeTab === "cards"
                  ? "bg-green-700 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              إدارة البطاقات
            </button>

            <button
              onClick={() => {
                setActiveTab("sources")
                setSectionForm(null)
                setCardForm(null)
                setSourceForm(null)
              }}
              className={`${buttonClass} ${
                activeTab === "sources"
                  ? "bg-green-700 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              مصادر المعلومات
            </button>

            <button
              onClick={() => {
                setActiveTab("analytics")
                setSectionForm(null)
                setCardForm(null)
                setSourceForm(null)
              }}
              className={`${buttonClass} ${
                activeTab === "analytics"
                  ? "bg-green-700 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              الإحصائيات
            </button>
            <button
  onClick={() => {
    setActiveTab("announcements")
    loadAnnouncements()
    setSectionForm(null)
    setCardForm(null)
    setSourceForm(null)
  }}
  className={`${buttonClass} ${
    activeTab === "announcements"
      ? "bg-green-700 text-white"
      : "border border-slate-200 bg-white text-slate-600"
  }`}
>
  إدارة الإعلانات
</button>
<button
  type="button"
  onClick={() => {
    setActiveTab("ticker")
    setTickerMessage("")
    loadTickerAnnouncements()
    setSectionForm(null)
    setCardForm(null)
    setSourceForm(null)
  }}
  className={`${buttonClass} ${
    activeTab === "ticker"
      ? "bg-green-700 text-white"
      : "border border-slate-200 bg-white text-slate-600"
  }`}
>
  شريط الإعلانات
</button>
<button
  type="button"
  onClick={() => {
    setActiveTab("notifications")
    setSectionForm(null)
    setCardForm(null)
    setSourceForm(null)
  }}
  className="rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
>
  🔔 إرسال الإشعارات
</button>
<button
  type="button"
  onClick={() => {
    setActiveTab("appointments")
    setSectionForm(null)
    setCardForm(null)
    setSourceForm(null)
  }}
  className={`${buttonClass} ${activeTab === "appointments" ? "bg-green-700 text-white" : "border border-slate-200 bg-white text-slate-600"}`}
>
  🎥 مواعيد التواصل المرئي
</button>

            <button
              onClick={loadAdminData}
              className={`${buttonClass} border border-slate-200 bg-white text-slate-600 hover:bg-slate-50`}
            >
              تحديث البيانات ↻
            </button>
          </div>

          {adminError && (
            <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm leading-7 text-red-700">
              {adminError}
            </div>
          )}

          {successMessage && (
            <div className="mb-5 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-800">
              {successMessage}
            </div>
          )}

          {adminLoading ? (
            <div className="rounded-2xl bg-white p-12 text-center text-slate-500">
              جارٍ تحميل البيانات...
            </div>
          ) : (
            <>
              {activeTab === "sections" && (
                <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-black text-slate-900">
                        الأقسام
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        إضافة الأقسام وتعديلها وإدارة ظهورها.
                      </p>
                    </div>

                    <button
                      onClick={newSection}
                      className={`${buttonClass} bg-green-700 text-white hover:bg-green-800`}
                    >
                      + إضافة قسم
                    </button>
                  </div>

                  {sectionForm && (
                    <form
                      onSubmit={saveSection}
                      className="mb-7 rounded-2xl border border-green-100 bg-green-50/50 p-5"
                    >
                      <h4 className="mb-5 font-black text-slate-900">
                        {sectionForm.id ? "تعديل القسم" : "إضافة قسم جديد"}
                      </h4>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="text-sm font-bold text-slate-700">
                          اسم القسم
                          <input
                            required
                            className={`${inputClass} mt-2`}
                            value={sectionForm.name}
                            onChange={(e) =>
                              setSectionForm({
                                ...sectionForm,
                                name: e.target.value,
                              })
                            }
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          المعرّف المختصر (slug)
                          <input
                            required
                            dir="ltr"
                            className={`${inputClass} mt-2`}
                            value={sectionForm.slug}
                            onChange={(e) =>
                              setSectionForm({
                                ...sectionForm,
                                slug: e.target.value,
                              })
                            }
                            placeholder="official_entities"
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          القسم الأب
                          <select
                            className={`${inputClass} mt-2`}
                            value={sectionForm.parent_id || ""}
                            onChange={(e) =>
                              setSectionForm({
                                ...sectionForm,
                                parent_id: e.target.value || null,
                              })
                            }
                          >
                            <option value="">قسم رئيسي (بدون قسم أب)</option>
                            {buildSectionOptions(adminSections)
                              .filter((item) =>
                                item.id !== sectionForm.id &&
                                (!sectionForm.id ||
                                  !getSectionDescendantIds(sectionForm.id).has(item.id))
                              )
                              .map((item) => (
                                <option key={item.id} value={item.id}>
                                  {"— ".repeat(item.depth)}{item.name}
                                </option>
                              ))}
                          </select>
                        </label>

                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          صورة القسم (اختياري)
                          <input
                            type="file"
                            accept="image/*"
                            className={`${inputClass} mt-2`}
                            onChange={(e) => {
                              const file = e.target.files?.[0] || null
                              if (file && file.size > 5 * 1024 * 1024) {
                                setAdminError("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.")
                                e.target.value = ""
                                return
                              }
                              setAdminError("")
                              setSectionImageFile(file)
                            }}
                          />
                          <span className="mt-1 block text-xs font-normal text-slate-500">
                            JPG أو PNG أو WebP أو GIF، بحد أقصى 5 ميجابايت.
                          </span>
                          {sectionImageFile && (
                            <span className="mt-2 block text-xs text-green-700">
                              الصورة المختارة: {sectionImageFile.name}
                            </span>
                          )}
                          {!sectionImageFile && sectionForm.image_url && (
                            <img
                              src={sectionForm.image_url}
                              alt="صورة القسم الحالية"
                              className="mt-3 h-28 w-40 rounded-xl object-cover"
                            />
                          )}
                          {(sectionImageFile || sectionForm.image_url) && (
                            <button
                              type="button"
                              onClick={() => {
                                setSectionImageFile(null)
                                setSectionForm({ ...sectionForm, image_url: null })
                              }}
                              className="mt-2 block text-xs font-bold text-red-600"
                            >
                              إزالة الصورة
                            </button>
                          )}
                        </label>

                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          الوصف
                          <textarea
                            className={`${inputClass} mt-2`}
                            rows="3"
                            value={sectionForm.description || ""}
                            onChange={(e) =>
                              setSectionForm({
                                ...sectionForm,
                                description: e.target.value,
                              })
                            }
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          الأيقونة
                          <input
                            className={`${inputClass} mt-2`}
                            value={sectionForm.icon || ""}
                            onChange={(e) =>
                              setSectionForm({
                                ...sectionForm,
                                icon: e.target.value,
                              })
                            }
                            placeholder="landmark"
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          اللون
                          <select
                            className={`${inputClass} mt-2`}
                            value={sectionForm.color || "green"}
                            onChange={(e) =>
                              setSectionForm({
                                ...sectionForm,
                                color: e.target.value,
                              })
                            }
                          >
                            <option value="green">أخضر</option>
                            <option value="blue">أزرق</option>
                            <option value="red">أحمر</option>
                            <option value="orange">برتقالي</option>
                            <option value="purple">بنفسجي</option>
                          </select>
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          الترتيب
                          <input
                            type="number"
                            className={`${inputClass} mt-2`}
                            value={sectionForm.sort_order ?? 0}
                            onChange={(e) =>
                              setSectionForm({
                                ...sectionForm,
                                sort_order: e.target.value,
                              })
                            }
                          />
                        </label>

                        <label className="flex items-center gap-3 text-sm font-bold text-slate-700">
                          <input
                            type="checkbox"
                            checked={Boolean(sectionForm.is_published)}
                            onChange={(e) =>
                              setSectionForm({
                                ...sectionForm,
                                is_published: e.target.checked,
                              })
                            }
                            className="h-5 w-5 accent-green-700"
                          />
                          القسم منشور
                        </label>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <button
                          disabled={saving}
                          className={`${buttonClass} bg-green-700 text-white`}
                        >
                          {saving ? "جارٍ الحفظ..." : "حفظ القسم"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSectionForm(null)
                            setSectionImageFile(null)
                          }}
                          className={`${buttonClass} border border-slate-200 bg-white text-slate-600`}
                        >
                          إلغاء
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {buildSectionOptions(adminSections).map((section) => (
                      <div
                        key={section.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 p-4"
                        style={{ marginRight: `${section.depth * 22}px` }}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {section.image_url ? (
                            <img
                              src={section.image_url}
                              alt={section.name}
                              className="h-12 w-12 shrink-0 rounded-xl object-cover"
                            />
                          ) : (
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xl">
                              {iconMap[section.icon] || "📌"}
                            </span>
                          )}

                          <div className="min-w-0">
                            <p className="font-bold text-slate-800">
                              {section.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {section.slug} · الترتيب {section.sort_order}
                            </p>
                            <p className="mt-1 text-xs text-green-700">
                              {section.parent_id
                                ? `قسم فرعي داخل: ${getSectionPath(adminSections, section.parent_id)}`
                                : "قسم رئيسي"}
                            </p>

                            <span
                              className={`mt-2 inline-block text-xs font-bold ${
                                section.is_published
                                  ? "text-green-700"
                                  : "text-slate-400"
                              }`}
                            >
                              {section.is_published ? "منشور" : "مخفي"}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => newSection(section.id)}
                            className={`${buttonClass} bg-blue-50 text-blue-700 hover:bg-blue-100`}
                          >
                            + قسم فرعي
                          </button>
                          <button
                            onClick={() => {
                              newCard(section.id)
                              setActiveTab("cards")
                            }}
                            className={`${buttonClass} bg-purple-50 text-purple-700 hover:bg-purple-100`}
                          >
                            + بطاقة
                          </button>
                          <button
                            onClick={() => editSection(section)}
                            className={`${buttonClass} bg-green-50 text-green-700 hover:bg-green-100`}
                          >
                            تعديل
                          </button>

                          <button
                            onClick={() => deleteSection(section)}
                            className={`${buttonClass} bg-red-50 text-red-700`}
                          >
                            حذف
                          </button>
                        </div>
                      </div>
                    ))}

                    {adminSections.length === 0 && (
                      <p className="py-8 text-center text-sm text-slate-400">
                        لا توجد أقسام.
                      </p>
                    )}
                  </div>
                </section>
              )}

              {activeTab === "cards" && (
                <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-black text-slate-900">
                        بطاقات الخدمات
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        إدارة محتوى البطاقات وربطها بالأقسام.
                      </p>
                    </div>

                    <button
                      onClick={newCard}
                      disabled={adminSections.length === 0}
                      className={`${buttonClass} bg-green-700 text-white hover:bg-green-800`}
                    >
                      + إضافة بطاقة
                    </button>
                  </div>

                  {cardForm && (
                    <form
                      onSubmit={saveCard}
                      className="mb-7 rounded-2xl border border-green-100 bg-green-50/50 p-5"
                    >
                      <h4 className="mb-5 font-black text-slate-900">
                        {cardForm.id ? "تعديل البطاقة" : "إضافة بطاقة جديدة"}
                      </h4>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          القسم
                          <select
                            required
                            className={`${inputClass} mt-2`}
                            value={cardForm.section_id || ""}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                section_id: e.target.value,
                              })
                            }
                          >
                            <option value="">اختر القسم</option>
                            {buildSectionOptions(adminSections).map((section) => (
                              <option key={section.id} value={section.id}>
                                {"— ".repeat(section.depth)}{section.name}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          عنوان البطاقة
                          <input
                            required
                            className={`${inputClass} mt-2`}
                            value={cardForm.title}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                title: e.target.value,
                              })
                            }
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          نوع المحتوى
                          <select
                            className={`${inputClass} mt-2`}
                            value={cardForm.content_type || "text"}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                content_type: e.target.value,
                              })
                            }
                          >
                            <option value="text">نص</option>
                            <option value="phone">رقم هاتف</option>
                            <option value="link">رابط</option>
                            <option value="contact">جهة اتصال</option>
                            <option value="info">معلومات</option>
                          </select>
                        </label>

                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          الوصف
                          <textarea
                            rows="2"
                            className={`${inputClass} mt-2`}
                            value={cardForm.description || ""}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                description: e.target.value,
                              })
                            }
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          صورة البطاقة (اختياري)
                          <input
                            type="file"
                            accept="image/*"
                            className={`${inputClass} mt-2`}
                            onChange={(e) => {
                              const file = e.target.files?.[0] || null
                              if (file && file.size > 5 * 1024 * 1024) {
                                setAdminError("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.")
                                e.target.value = ""
                                return
                              }
                              setAdminError("")
                              setCardImageFile(file)
                            }}
                          />
                          <span className="mt-1 block text-xs font-normal text-slate-500">
                            JPG أو PNG أو WebP أو GIF، بحد أقصى 5 ميجابايت.
                          </span>
                          {cardImageFile && (
                            <span className="mt-2 block text-xs text-green-700">
                              الصورة المختارة: {cardImageFile.name}
                            </span>
                          )}
                          {!cardImageFile && cardForm.image_url && (
                            <img
                              src={cardForm.image_url}
                              alt="صورة البطاقة الحالية"
                              className="mt-3 h-28 w-40 rounded-xl object-cover"
                            />
                          )}
                          {(cardImageFile || cardForm.image_url) && (
                            <button
                              type="button"
                              onClick={() => {
                                setCardImageFile(null)
                                setCardForm({ ...cardForm, image_url: null })
                              }}
                              className="mt-2 block text-xs font-bold text-red-600"
                            >
                              إزالة الصورة
                            </button>
                          )}
                        </label>

                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          المحتوى
                          <textarea
                            rows="4"
                            className={`${inputClass} mt-2`}
                            value={
                              typeof cardForm.content === "string"
                                ? cardForm.content
                                : JSON.stringify(cardForm.content ?? "", null, 2)
                            }
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                content: e.target.value,
                              })
                            }
                            placeholder="أدخل نص البطاقة أو رقم الهاتف أو المعلومات..."
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          رابط المصدر
                          <input
                            type="url"
                            dir="ltr"
                            className={`${inputClass} mt-2`}
                            value={cardForm.source_url || ""}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                source_url: e.target.value,
                              })
                            }
                            placeholder="https://"
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          الأيقونة
                          <input
                            className={`${inputClass} mt-2`}
                            value={cardForm.icon || ""}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                icon: e.target.value,
                              })
                            }
                            placeholder="phone"
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          اللون
                          <select
                            className={`${inputClass} mt-2`}
                            value={cardForm.color || "green"}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                color: e.target.value,
                              })
                            }
                          >
                            <option value="green">أخضر</option>
                            <option value="blue">أزرق</option>
                            <option value="red">أحمر</option>
                            <option value="orange">برتقالي</option>
                            <option value="purple">بنفسجي</option>
                          </select>
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          الترتيب
                          <input
                            type="number"
                            className={`${inputClass} mt-2`}
                            value={cardForm.sort_order ?? 0}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                sort_order: e.target.value,
                              })
                            }
                          />
                        </label>

                        <label className="flex items-center gap-3 text-sm font-bold text-slate-700">
                          <input
                            type="checkbox"
                            checked={Boolean(cardForm.is_published)}
                            onChange={(e) =>
                              setCardForm({
                                ...cardForm,
                                is_published: e.target.checked,
                              })
                            }
                            className="h-5 w-5 accent-green-700"
                          />
                          البطاقة منشورة
                        </label>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <button
                          disabled={saving}
                          className={`${buttonClass} bg-green-700 text-white`}
                        >
                          {saving ? "جارٍ الحفظ..." : "حفظ البطاقة"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setCardForm(null)
                            setCardImageFile(null)
                          }}
                          className={`${buttonClass} border border-slate-200 bg-white text-slate-600`}
                        >
                          إلغاء
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {cards.map((card) => {
                      const section = adminSections.find(
                        (item) => item.id === card.section_id
                      )

                      return (
                        <div
                          key={card.id}
                          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 p-4"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {card.image_url ? (
                              <img
                                src={card.image_url}
                                alt={card.title}
                                className="h-12 w-12 shrink-0 rounded-xl object-cover"
                              />
                            ) : (
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xl">
                                {iconMap[card.icon] || "📌"}
                              </span>
                            )}

                            <div className="min-w-0">
                              <p className="font-bold text-slate-800">
                                {card.title}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                {section ? getSectionPath(adminSections, section.id) : "قسم غير معروف"} ·{" "}
                                {card.content_type || "نص"}
                              </p>

                              <span
                                className={`mt-2 inline-block text-xs font-bold ${
                                  card.is_published
                                    ? "text-green-700"
                                    : "text-slate-400"
                                }`}
                              >
                                {card.is_published ? "منشورة" : "مخفية"}
                              </span>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => editCard(card)}
                              className={`${buttonClass} bg-green-50 text-green-700 hover:bg-green-100`}
                            >
                              تعديل
                            </button>

                            <button
                              onClick={() => deleteCard(card)}
                              className={`${buttonClass} bg-red-50 text-red-700`}
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      )
                    })}

                    {cards.length === 0 && (
                      <p className="py-8 text-center text-sm text-slate-400">
                        لا توجد بطاقات حالياً.
                      </p>
                    )}
                  </div>
                </section>
              )}

              {activeTab === "sources" && (
                <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-black text-green-800">
                        مصادر المعلومات
                      </h3>
                      <p className="mt-1 text-sm leading-7 text-slate-500">
                        إدارة مصادر المعرفة المحفوظة في جدول knowledge_sources.
                      </p>
                    </div>

                    <button
                      onClick={newSource}
                      className={`${buttonClass} bg-green-700 text-white hover:bg-green-800`}
                    >
                      + إضافة مصدر
                    </button>
                  </div>

                  {sourceForm && (
                    <form
                      onSubmit={saveSource}
                      className="mb-7 rounded-2xl border border-green-100 bg-green-50/50 p-5"
                    >
                      <h4 className="mb-5 font-black text-green-800">
                        {sourceForm.id ? "تعديل مصدر المعلومات" : "إضافة مصدر معلومات"}
                      </h4>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          عنوان المصدر
                          <input
                            required
                            className={`${inputClass} mt-2`}
                            value={sourceForm.title}
                            onChange={(e) =>
                              setSourceForm({ ...sourceForm, title: e.target.value })
                            }
                            placeholder="أدخل عنوان المصدر"
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          نوع المصدر
                          <select
                            className={`${inputClass} mt-2`}
                            value={sourceForm.source_type || "other"}
                            onChange={(e) =>
                              setSourceForm({ ...sourceForm, source_type: e.target.value })
                            }
                          >
                            {sourceTypes.map((type) => (
                              <option key={type.value} value={type.value}>
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          لغة المصدر
                          <select
                            className={`${inputClass} mt-2`}
                            value={sourceForm.language || "ar"}
                            onChange={(e) =>
                              setSourceForm({ ...sourceForm, language: e.target.value })
                            }
                          >
                            <option value="ar">العربية</option>
                            <option value="en">الإنجليزية</option>
                            <option value="both">العربية والإنجليزية</option>
                            <option value="other">أخرى</option>
                          </select>
                        </label>

                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          رابط المصدر
                          <input
                            type="url"
                            dir="ltr"
                            className={`${inputClass} mt-2`}
                            value={sourceForm.source_url || ""}
                            onChange={(e) =>
                              setSourceForm({ ...sourceForm, source_url: e.target.value })
                            }
                            placeholder="https://"
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                          محتوى المصدر
                          <textarea
                            rows="6"
                            className={`${inputClass} mt-2`}
                            value={sourceForm.content || ""}
                            onChange={(e) =>
                              setSourceForm({ ...sourceForm, content: e.target.value })
                            }
                            placeholder="أدخل محتوى المصدر أو المعلومات المستخلصة منه..."
                          />
                        </label>

                        <label className="text-sm font-bold text-slate-700">
                          تاريخ آخر تحقق
                          <input
                            type="date"
                            className={`${inputClass} mt-2`}
                            value={sourceForm.last_verified_at || ""}
                            onChange={(e) =>
                              setSourceForm({
                                ...sourceForm,
                                last_verified_at: e.target.value,
                              })
                            }
                          />
                        </label>

                        <label className="flex items-center gap-3 text-sm font-bold text-slate-700">
                          <input
                            type="checkbox"
                            checked={Boolean(sourceForm.is_active)}
                            onChange={(e) =>
                              setSourceForm({ ...sourceForm, is_active: e.target.checked })
                            }
                            className="h-5 w-5 accent-green-700"
                          />
                          المصدر نشط
                        </label>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <button
                          disabled={saving}
                          className={`${buttonClass} bg-green-700 text-white hover:bg-green-800`}
                        >
                          {saving ? "جارٍ الحفظ..." : "حفظ المصدر"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSourceForm(null)}
                          className={`${buttonClass} border border-slate-200 bg-white text-slate-600`}
                        >
                          إلغاء
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="space-y-3">
                    {knowledgeSources.map((source) => (
                      <div
                        key={source.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 p-4"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-slate-800">{source.title}</p>
                          <p className="mt-1 text-xs text-slate-500">
                            {sourceTypeLabel(source.source_type)} · {source.language || "لغة غير محددة"}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            المعرّف: {source.id} · آخر تحقق: {source.last_verified_at
                              ? new Date(source.last_verified_at).toLocaleDateString("ar")
                              : "غير محدد"}
                          </p>
                          <span
                            className={`mt-2 inline-block text-xs font-bold ${
                              source.is_active ? "text-green-700" : "text-slate-400"
                            }`}
                          >
                            {source.is_active ? "نشط" : "غير نشط"}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => editSource(source)}
                            className={`${buttonClass} bg-green-50 text-green-700 hover:bg-green-100`}
                          >
                            تعديل
                          </button>
                          <button
                            onClick={() => deleteSource(source)}
                            className={`${buttonClass} bg-red-50 text-red-700`}
                          >
                            حذف
                          </button>
                        </div>
                      </div>
                    ))}

                    {knowledgeSources.length === 0 && (
                      <p className="py-8 text-center text-sm text-slate-400">
                        لا توجد مصادر معلومات حالياً.
                      </p>
                    )}
                  </div>
                </section>
              )}

              {activeTab === "analytics" && (
                <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-black text-slate-900">
                        الإحصائيات والتحليلات
                      </h3>
                      <p className="mt-1 text-sm leading-7 text-slate-500">
                        تُسجَّل زيارات الطلاب وتفاعلهم تلقائياً، وتتحدث الأرقام
                        كل دقيقة.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {Object.entries(analyticsRanges).map(([key, config]) => (
                        <button
                          key={key}
                          onClick={() => setAnalyticsRange(key)}
                          className={`${buttonClass} ${
                            analyticsRange === key
                              ? "bg-green-700 text-white"
                              : "border border-slate-200 bg-white text-slate-600"
                          }`}
                        >
                          {config.label}
                        </button>
                      ))}

                      <button
                        onClick={() => loadAnalytics(analyticsRange, false)}
                        className={`${buttonClass} border border-slate-200 bg-white text-slate-600 hover:bg-slate-50`}
                      >
                        تحديث ↻
                      </button>
                    </div>
                  </div>

                  {analyticsError && (
                    <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm leading-7 text-red-700">
                      {analyticsError}
                    </div>
                  )}

                  {analyticsLoading && !analytics && (
                    <div className="py-12 text-center text-slate-500">
                      جارٍ تحميل الإحصائيات...
                    </div>
                  )}

                  {analytics && (
                    <>
                      <p className="mb-4 text-xs text-slate-400">
                        آخر {analyticsRanges[analytics.rangeKey].days} يوماً،
                        مع المقارنة بالفترة السابقة لها مباشرة.
                      </p>

                      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
                        <AnalyticsStat
                          label="الزيارات"
                          value={analytics.current.visits}
                          previous={analytics.previous.visits}
                        />
                        <AnalyticsStat
                          label="الزوار الفريدون"
                          value={analytics.current.unique_visitors}
                          previous={analytics.previous.unique_visitors}
                        />
                        <AnalyticsStat
                          label="الجلسات"
                          value={analytics.current.sessions}
                          previous={analytics.previous.sessions}
                        />
                        <AnalyticsStat
                          label="مشاهدات الأقسام"
                          value={analytics.current.section_views}
                          previous={analytics.previous.section_views}
                        />
                        <AnalyticsStat
                          label="مشاهدات البطاقات"
                          value={analytics.current.card_views}
                          previous={analytics.previous.card_views}
                        />
                        <AnalyticsStat
                          label="نشطون الآن (آخر 5 دقائق)"
                          value={analytics.active}
                          showChange={false}
                        />
                      </div>

                      <div className="mb-6 rounded-2xl border border-slate-100 p-5">
                        <h4 className="mb-1 font-black text-slate-900">
                          الزيارات عبر الزمن
                        </h4>
                        <p className="mb-5 text-xs text-slate-400">
                          {analyticsRanges[analytics.rangeKey].bucket === "week"
                            ? "كل عمود يمثل أسبوعاً، والتاريخ هو بداية الأسبوع."
                            : analyticsRanges[analytics.rangeKey].bucket ===
                              "month"
                            ? "كل عمود يمثل شهراً."
                            : "كل عمود يمثل يوماً."}
                        </p>

                        <AnalyticsChart
                          rows={analytics.rows}
                          bucket={analyticsRanges[analytics.rangeKey].bucket}
                        />
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <AnalyticsTopList
                          title="أكثر الأقسام زيارة"
                          items={analytics.topSections}
                          emptyText="لا توجد مشاهدات للأقسام بعد."
                        />
                        <AnalyticsTopList
                          title="أكثر الخدمات استخداماً"
                          items={analytics.topCards}
                          emptyText="لا توجد مشاهدات للبطاقات بعد."
                        />
                      </div>

                      <p className="mt-6 text-xs leading-6 text-slate-400">
                        يعتمد التتبع على معرّف عشوائي مجهول فقط، دون جمع عناوين
                        IP أو أي بيانات شخصية. زيارات المدير لا تُحتسب. آخر
                        تحديث: {analytics.updatedAt.toLocaleTimeString("ar")}
                      </p>
                    </>
                  )}
                </section>
              )}
              {activeTab === "announcements" && (
  <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
    <div className="mb-6">
      <h3 className="text-xl font-bold text-slate-800">
        إدارة الإعلانات
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        أضف إعلاناً جديداً وانشره لزوار رفيق.
      </p>
    </div>

    <div className="space-y-4 rounded-xl bg-slate-50 p-4">
      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          عنوان الإعلان
        </label>
        <input
          type="text"
          value={announcementForm.title}
          onChange={(e) =>
            setAnnouncementForm({
              ...announcementForm,
              title: e.target.value,
            })
          }
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          placeholder="اكتب عنوان الإعلان"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          محتوى الإعلان
        </label>
        <textarea
          value={announcementForm.content}
          onChange={(e) =>
            setAnnouncementForm({
              ...announcementForm,
              content: e.target.value,
            })
          }
          rows={4}
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          placeholder="اكتب تفاصيل الإعلان..."
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          صورة أو فيديو
        </label>
        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) =>
            setAnnouncementFile(e.target.files?.[0] || null)
          }
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          رابط خارجي (اختياري)
        </label>
        <input
          type="url"
          value={announcementForm.external_url}
          onChange={(e) =>
            setAnnouncementForm({
              ...announcementForm,
              external_url: e.target.value,
            })
          }
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          placeholder="https://..."
        />
      </div>

      <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
        <input
          type="checkbox"
          checked={announcementForm.is_published}
          onChange={(e) =>
            setAnnouncementForm({
              ...announcementForm,
              is_published: e.target.checked,
            })
          }
        />
        نشر الإعلان مباشرة
      </label>

      <button
        type="button"
        onClick={saveAnnouncement}
        disabled={announcementSaving}
        className="rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white hover:bg-green-800 disabled:opacity-60"
      >
        {announcementSaving
  ? "جارٍ الحفظ..."
  : editingAnnouncementId
    ? "حفظ التعديلات"
    : "حفظ الإعلان"}
      </button>
      {editingAnnouncementId && (
  <button
    type="button"
    onClick={() => {
      setEditingAnnouncementId(null)
      setAnnouncementForm({
        title: "",
        content: "",
        external_url: "",
        is_published: false,
      })
      setAnnouncementFile(null)
    }}
    className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-600"
  >
    إلغاء التعديل
  </button>
)}
    </div>

    <div className="mt-8">
      <h4 className="mb-4 text-lg font-bold text-slate-800">
        الإعلانات السابقة
      </h4>

      {announcementLoading ? (
        <p className="text-sm text-slate-500">جارٍ تحميل الإعلانات...</p>
      ) : announcements.length === 0 ? (
        <p className="text-sm text-slate-500">لا توجد إعلانات حتى الآن.</p>
      ) : (
        <div className="space-y-3">
          {announcements.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="font-bold text-slate-800">
                  {
                  item.title}
                </h5>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                  {item.is_published ? "منشور" : "مسودة"}
                </span>
                <div className="flex gap-2">
  <button
    type="button"
    onClick={() => {
      setEditingAnnouncementId(item.id)
      setAnnouncementForm({
        title: item.title || "",
        content: item.content || "",
        external_url: item.external_url || "",
        is_published: item.is_published,
      })
      setAnnouncementFile(null)
    }}
    className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700"
  >
    تعديل
  </button>

  <button
    type="button"
    onClick={() => deleteAnnouncement(item.id)}
    className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700"
  >
    حذف
  </button>
</div>
              </div>

              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
                {item.content}
              </p>

              {item.media_url && item.media_type === "image" && (
                <img
                  src={item.media_url}
                  alt={item.title}
                  className="mt-3 max-h-64 rounded-xl object-contain"
                />
              )}

        

              {item.media_url && item.media_type === "video" && (
                <video
                  src={item.media_url}
                  controls
                  className="mt-3 max-h-64 w-full rounded-xl"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
)}
{activeTab === "ticker" && (
  <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
    <div className="mb-6">
      <h3 className="text-xl font-bold text-slate-800">إدارة شريط الإعلانات</h3>
      <p className="mt-2 text-sm leading-7 text-slate-500">
        أضف رسائل نصية قصيرة تظهر بشكل متحرك أسفل الواجهة الرئيسية. يمكنك تفعيل الإعلان أو إيقافه أو تعديله أو حذفه.
      </p>
    </div>

    <form onSubmit={saveTickerAnnouncement} className="space-y-4 rounded-xl bg-slate-50 p-4">
      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">نص الإعلان</label>
        <textarea
          value={tickerForm.content}
          onChange={(e) => setTickerForm((current) => ({ ...current, content: e.target.value }))}
          rows={3}
          maxLength={500}
          required
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-green-600"
          placeholder="اكتب نص الإعلان الذي سيظهر في الشريط..."
        />
        <p className="mt-1 text-xs text-slate-400">حتى 500 حرف.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex items-center gap-3 rounded-xl bg-white p-4 text-sm font-bold text-slate-700">
          <input
            type="checkbox"
            checked={tickerForm.is_active}
            onChange={(e) => setTickerForm((current) => ({ ...current, is_active: e.target.checked }))}
            className="h-5 w-5 accent-green-700"
          />
          تفعيل الإعلان وإظهاره للزوار
        </label>
        <div>
          <label className="mb-2 block text-sm font-bold text-slate-700">ترتيب الظهور</label>
          <input
            type="number"
            min="0"
            value={tickerForm.sort_order}
            onChange={(e) => setTickerForm((current) => ({ ...current, sort_order: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={tickerSaving} className="rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white hover:bg-green-800 disabled:opacity-60">
          {tickerSaving ? "جارٍ الحفظ..." : editingTickerId ? "حفظ التعديلات" : "إضافة الإعلان"}
        </button>
        {editingTickerId && (
          <button type="button" onClick={resetTickerForm} className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-600">
            إلغاء التعديل
          </button>
        )}
      </div>
    </form>

    {tickerMessage && <p className="mt-4 rounded-xl bg-green-50 p-3 text-sm leading-6 text-green-800">{tickerMessage}</p>}

    <div className="mt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-lg font-bold text-slate-800">الإعلانات النصية</h4>
        <button type="button" onClick={loadTickerAnnouncements} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50">تحديث القائمة</button>
      </div>
      {tickerLoading ? (
        <p className="py-6 text-center text-sm text-slate-500">جارٍ تحميل الإعلانات...</p>
      ) : tickerAnnouncements.length === 0 ? (
        <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">لا توجد إعلانات نصية حتى الآن.</p>
      ) : (
        <div className="space-y-3">
          {tickerAnnouncements.map((item) => (
            <article key={item.id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="min-w-0 flex-1 whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">{item.content}</p>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${item.is_active ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                  {item.is_active ? "مفعّل ويظهر للزوار" : "متوقف"}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={() => { setEditingTickerId(item.id); setTickerForm({ content: item.content || "", is_active: item.is_active, sort_order: item.sort_order ?? 0 }); setTickerMessage(""); }} className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">تعديل</button>
                <button type="button" onClick={() => toggleTickerAnnouncement(item)} className={`rounded-lg px-3 py-2 text-xs font-bold ${item.is_active ? "bg-amber-50 text-amber-800" : "bg-green-50 text-green-800"}`}>
                  {item.is_active ? "إيقاف" : "تفعيل"}
                </button>
                <button type="button" onClick={() => deleteTickerAnnouncement(item.id)} className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700">حذف</button>
                <span className="self-center text-xs text-slate-400">الترتيب: {item.sort_order}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  </section>
)}

{activeTab === "notifications" && (
  <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
    <div className="mb-6">
      <h3 className="text-xl font-bold text-slate-800">
        إرسال الإشعارات
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        أرسل إشعارًا فوريًا للأجهزة التي فعّلت إشعارات رفيق.
      </p>
    </div>

    <div className="space-y-4 rounded-xl bg-slate-50 p-4">
      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          عنوان الإشعار
        </label>
        <input
          type="text"
          maxLength={120}
          value={notificationTitle}
          onChange={(e) => setNotificationTitle(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          placeholder="مثال: إعلان مهم من رفيق"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          نص الإشعار
        </label>
        <textarea
          rows={4}
          maxLength={500}
          value={notificationBody}
          onChange={(e) => setNotificationBody(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          placeholder="اكتب نص الإشعار..."
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          الرابط عند الضغط على الإشعار (اختياري)
        </label>
        <input
          type="text"
          value={notificationUrl}
          onChange={(e) => setNotificationUrl(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm"
          placeholder="/"
        />
      </div>

      <button
        type="button"
        onClick={sendPushNotification}
        disabled={notificationSending}
        className="rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white hover:bg-green-800 disabled:opacity-60"
      >
        {notificationSending ? "جارٍ الإرسال..." : "إرسال الإشعار"}
      </button>

      {notificationMessage && (
        <p className="rounded-xl bg-white p-3 text-sm font-bold text-slate-700">
          {notificationMessage}
        </p>
      )}
    </div>
  </section>
)}
              {activeTab === "appointments" && <AppointmentAdminPanel />}

            </>
          )}
        </main>
      </div>
    )
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8faf8] text-slate-800">
      <header className="sticky top-0 z-50 border-b border-green-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-5 lg:px-8">
          <button
            type="button"
            onClick={goHome}
            className="shrink-0 text-3xl font-black tracking-tight text-green-800"
          >
            رفيق
          </button>

          <nav className="hidden items-center gap-5 text-sm font-semibold text-slate-600 md:flex lg:gap-8">
            <button
              type="button"
              onClick={goHome}
              className={`border-b-2 pb-2 transition ${
                activeSection === "home"
                  ? "border-green-700 text-green-800"
                  : "border-transparent hover:text-green-700"
              }`}
            >
              الرئيسية
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedSection(null)
                setSelectedCard(null)
                setActiveSection("services")
                document.getElementById("services")?.scrollIntoView({
                  behavior: "smooth",
                })
              }}
              className={`border-b-2 pb-2 transition ${
                activeSection === "services"
                  ? "border-green-700 text-green-800"
                  : "border-transparent hover:text-green-700"
              }`}
            >
              الخدمات
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedSection(null)
                setSelectedCard(null)
                setActiveSection("about")
                document.getElementById("about")?.scrollIntoView({
                  behavior: "smooth",
                })
              }}
              className={`border-b-2 pb-2 transition ${
                activeSection === "about"
                  ? "border-green-700 text-green-800"
                  : "border-transparent hover:text-green-700"
              }`}
            >
              عن رفيق
            </button>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
  <button
  type="button"
  onClick={subscribeToPush}
  disabled={!pushSupported || pushLoading}
  aria-label="تفعيل الإشعارات"
  title="تفعيل الإشعارات"
  //"rounded-xl border border-green-200 bg-white px-3 py-3 text-xs font-bold text-green-800 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
  className="rounded-xl bg-green-700 px-3 py-3 text-xs font-bold text-white transition hover:bg-green-800 sm:text-sm"
>
  {pushLoading
    ? "جارٍ التفعيل..."
    : !pushSupported
    ? "الإشعارات غير مدعومة"
    : pushPermission === "denied"
    ? "الإشعارات محظورة"
    : "🔔"}
</button>
  <button
  type="button"
  onClick={() => navigate("/appointments")}
  aria-label="خدمة التواصل المرئي مع الملحقية"
  title="خدمة التواصل المرئي مع الملحقية"
  className="inline-flex items-center justify-center rounded-xl bg-green-700 p-3 text-white transition hover:bg-green-800"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="white"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="6" width="13" height="12" rx="2" />
    <path d="m16 10 5-3v10l-5-3" />
  </svg>
</button>
  

  <button
    type="button"
    onClick={() => setChatOpen(true)}
    className="rounded-xl bg-green-700 px-3 py-3 text-xs font-bold text-white transition hover:bg-green-800 sm:px-5 sm:text-sm"
  >
    مساعد رفيق الذكي
  </button>
</div>

{pushMessage && (
  <p className="absolute left-4 top-full z-50 mt-2 max-w-xs rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 shadow-lg">
    {pushMessage}
  </p>
)}
        </div>
        {pushMessage && (
  <p className="mt-2 text-xs font-medium text-green-700">
    {pushMessage}
  </p>
)}
      </header>

      <main>
        {selectedSection ? (
          <section className="min-h-[75vh] bg-[#f8faf8] px-4 py-12 sm:px-6">
            <div className="mx-auto max-w-7xl">
              <button
                onClick={goBackFromDetails}
                className="mb-8 rounded-xl border border-slate-100 bg-white px-5 py-3 text-sm font-bold text-green-800 shadow-sm transition hover:bg-green-50"
              >
                ←{" "}
                {selectedCard
                  ? "العودة إلى الخدمات"
                  : "العودة إلى الأقسام"}
              </button>

              {!selectedCard ? (
                <>
                  <div className="mb-8 flex items-start gap-4 sm:gap-6">
                    {selectedSection.image_url ? (
                      <img
                        src={selectedSection.image_url}
                        alt={selectedSection.name}
                        className="h-28 w-28 shrink-0 rounded-2xl object-cover sm:h-52 sm:w-72"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-3xl">
                        {iconMap[selectedSection.icon] || "📌"}
                      </div>
                    )}

                    <div className="min-w-0 flex-1 break-words">
                      <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                        {selectedSection.name}
                      </h1>

                      <p className="mt-3 max-w-2xl leading-8 text-slate-500">
                        {selectedSection.description ||
                          "تصفح الخدمات والمعلومات المتاحة في هذا القسم."}
                      </p>
                    </div>
                  </div>

                  {publicSubsections.length > 0 && (
                    <div className="mb-8">
                      <h2 className="mb-4 text-xl font-black text-slate-900">
                        الأقسام الفرعية
                      </h2>
                      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {publicSubsections.map((subsection) => {
                          const style =
                            colorMap[subsection.color?.toLowerCase()] || colorMap.green
                          return (
                            <button
                              type="button"
                              key={subsection.id}
                              onClick={() => openSection(subsection)}
                              className={`group flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 text-right shadow-[0_4px_16px_rgba(15,23,42,0.10)] transition duration-300 hover:-translate-y-1 ${style.hover} hover:shadow-xl`}
                            >
                              {subsection.image_url ? (
                                <img
                                  src={subsection.image_url}
                                  alt={subsection.name}
                                  className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28"
                                  loading="lazy"
                                />
                              ) : (
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${style.icon} text-2xl`}>
                                  {iconMap[subsection.icon] || "📌"}
                                </div>
                              )}
                              <div className="min-w-0 flex-1 break-words">
                                <h3 className={`text-lg font-bold text-slate-800 ${style.title}`}>
                                  {subsection.name}
                                </h3>
                                {subsection.description && (
                                  <p className="mt-2 text-sm leading-7 text-slate-500">
                                    {subsection.description}
                                  </p>
                                )}
                                <span className={`mt-4 block text-sm font-bold ${style.link}`}>
                                  استعراض القسم ←
                                </span>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {cardsLoading && (
                    <div className="py-12 text-center text-slate-500">
                      <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-green-100 border-t-green-700" />
                      جارٍ تحميل الخدمات...
                    </div>
                  )}

                  {cardsError && (
                    <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center text-sm text-red-700">
                      {cardsError}
                    </div>
                  )}

                  {!cardsLoading &&
                    !cardsError &&
                    publicCards.length === 0 &&
                    publicSubsections.length === 0 && (
                      <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center text-slate-500">
                        لا توجد خدمات منشورة في هذا القسم حالياً.
                      </div>
                    )}

                  {!cardsLoading &&
                    !cardsError &&
                    publicCards.length > 0 && (
                      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {publicCards.map((card) => {
                          const style =
                            colorMap[card.color?.toLowerCase()] ||
                            colorMap.green

                          return (
                            <button
                              type="button"
                              key={card.id}
                              onClick={() => openCard(card)}
                              className={`group flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-6 text-right shadow-[0_4px_16px_rgba(15,23,42,0.10)] transition duration-300 hover:-translate-y-1 ${style.hover} hover:shadow-xl`}
                            >
                              {card.image_url ? (
                                <img
                                  src={card.image_url}
                                  alt={card.title}
                                  className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28"
                                  loading="lazy"
                                />
                              ) : (
                                <div
                                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${style.icon} text-2xl`}
                                >
                                  {iconMap[card.icon] || "📌"}
                                </div>
                              )}
                              <div className="min-w-0 flex-1 break-words">
                                <h2
                                  className={`text-lg font-bold text-slate-800 ${style.title}`}
                                >
                                  {card.title}
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-slate-500">
                                  {card.description ||
                                    "اضغط لعرض تفاصيل الخدمة."}
                                </p>

                                <span
                                  className={`mt-5 block text-sm font-bold ${style.link}`}
                                >
                                  عرض التفاصيل ←
                                </span>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    )}
                </>
              ) : (
                <article className="mx-auto flex max-w-5xl flex-col items-start gap-6 md:flex-row rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_4px_16px_rgba(15,23,42,0.10)] sm:p-10">
                  {selectedCard.image_url ? (
                    <img
                      src={selectedCard.image_url}
                      alt={selectedCard.title}
                      className="max-h-72 w-full rounded-2xl object-cover md:h-64 md:max-h-none md:w-80 md:shrink-0"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-3xl">
                      {iconMap[selectedCard.icon] || "📌"}
                    </div>
                  )}

                  <div className="w-full min-w-0 flex-1 break-words">
                    <h1 className="text-2xl font-black text-slate-900">
                      {selectedCard.title}
                    </h1>

                    {selectedCard.description && (
                      <p className="mt-4 leading-8 text-slate-500">
                        {selectedCard.description}
                      </p>
                    )}

                    {selectedCard.content_type !== "phone" && (
                      <div className="mt-8 whitespace-pre-wrap break-words text-base leading-9 text-slate-700">
                        {typeof selectedCard.content === "string"
                          ? selectedCard.content
                          : JSON.stringify(selectedCard.content ?? "", null, 2)}
                      </div>
                    )}

                    {selectedCard.content_type === "phone" &&
                      typeof selectedCard.content === "string" &&
                      selectedCard.content.trim() && (
                        <a
                          href={`tel:${selectedCard.content.replace(
                            /[^\d+*#]/g,
                            ""
                          )}`}
                          className="mt-6 inline-flex rounded-xl bg-green-700 px-6 py-3 font-bold text-white transition hover:bg-green-800"
                        >
                          <span dir="ltr">
                            اتصال: {selectedCard.content}
                          </span>
                        </a>
                      )}

                    {selectedCard.content_type === "link" &&
                      typeof selectedCard.content === "string" &&
                      /^https?:\/\//i.test(selectedCard.content.trim()) && (
                        <a
                          href={selectedCard.content.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex rounded-xl bg-green-700 px-6 py-3 font-bold text-white transition hover:bg-green-800"
                        >
                          زيارة الرابط
                        </a>
                      )}

                    {selectedCard.source_url && (
                      <div className="mt-8 border-t border-slate-100 pt-5">
                        <a
                          href={selectedCard.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-green-700 underline"
                        >
                          مصدر المعلومات
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              )}
            </div>
          </section>
        ) : (
          <>
            {publicTickerAnnouncements.length > 0 && (
              <section dir="rtl" className="mx-auto max-w-7xl px-4 pb-8 sm:px-5 lg:px-8">
                <style>{`
                  @keyframes rafiq-ticker-scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                  }
                  .rafig-ticker-track {
                    display: flex;
                    width: max-content;
                    animation: rafiq-ticker-scroll 32s linear infinite;
                  }
                  .rafig-ticker:hover .rafig-ticker-track {
                    animation-play-state: paused;
                  }
                  @media (prefers-reduced-motion: reduce) {
                    .rafig-ticker-track { animation: none; }
                  }
                `}</style>
                <div className="rafig-ticker overflow-hidden rounded-2xl border border-green-200 bg-green-800 text-white shadow-sm">
                  <div className="flex items-center gap-3 px-3 py-3 sm:px-5">
                    <span className="shrink-0 rounded-lg bg-white/15 px-3 py-2 text-xs font-black sm:text-sm">تنويهات رفيق</span>
                    <div className="min-w-0 flex-1 overflow-hidden">
                      <div className="rafig-ticker-track">
                        {[0, 1].map((copy) => (
                          <div key={copy} className="flex shrink-0 items-center gap-8 pl-8" aria-hidden={copy === 1}>
                            {publicTickerAnnouncements.map((item) => (
                              <span key={`${copy}-${item.id}`} className="inline-flex items-center gap-3 whitespace-nowrap text-sm font-semibold leading-7 sm:text-base">
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-200" />
                                {item.content}
                              </span>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

           <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-5 md:pt-12 lg:px-8 lg:pb-16 lg:pt-16">
  <div className="rafeeq-hero-bg relative overflow-hidden rounded-[2rem] border border-green-100 px-5 py-10 shadow-sm sm:px-8 sm:py-12 lg:px-16 lg:py-14">

    {/* خلفية زخرفية */}
    <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-100/50 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-emerald-50 blur-3xl" />

    <div className="relative mx-auto max-w-4xl text-center">

      {/* الشارة التعريفية */}
      <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/25 px-4 py-2 text-sm font-bold text-white backdrop-blur-sm">
        رفيق الطالب السعودي في الأردن
      </span>

      {/* العنوان الرئيسي */}
      <h1 className="mt-7 text-4xl font-black leading-[1.4] tracking-tight text-white sm:text-5xl lg:text-6xl">
        رحلتك الدراسية
        <span className="block text-[#86EFAC]">
          أصبحت أسهل.
        </span>
      </h1>

      {/* العبارة التعريفية */}
      <h2 className="mt-5 text-xl font-extrabold leading-relaxed text-white sm:text-2xl">
        مع رفيق، أنت أقرب لما تحتاج إليه.
      </h2>

      {/* النص التعريفي */}
      <p className="mx-auto mt-4 max-w-3xl text-base leading-9 text-white sm:text-lg">
        وجهتك للوصول إلى المعلومات الموثوقة والخدمات والجهات المهمة التي تحتاج إليها خلال دراستك وحياتك في الأردن، لتجد احتياجاتك في مكان واحد وبكل سهولة.
      </p>

      {!isAppInstalled && !installDismissed && installPrompt && (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={installRafiqApp}
            disabled={installingApp}
            className="rounded-xl bg-white px-7 py-3.5 text-sm font-black text-green-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-green-50 disabled:cursor-wait disabled:opacity-70 sm:text-base"
          >
            {installingApp ? "جارٍ فتح التثبيت..." : "📲 تثبيت تطبيق رفيق"}
          </button>
          <button
            type="button"
            onClick={dismissInstallButton}
            className="rounded-xl border border-white/50 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
          >
            ليس الآن
          </button>
        </div>
      )}

      {/* مجالات رفيق */}
      <div className="mx-auto mt-9 grid max-w-2xl grid-cols-3 gap-3 sm:gap-5">

        <div className="rounded-2xl border border-white/60 bg-white/90 px-2 py-5 text-center shadow-sm backdrop-blur-sm transition-colors">
          <div className="text-3xl"></div>
          <p className="mt-3 text-sm font-bold text-slate-700 sm:text-base">
            الجهات الرسمية
          </p>
        </div>

        <div className="rounded-2xl border border-white/60 bg-white/90 px-2 py-5 text-center shadow-sm backdrop-blur-sm transition-colors">
        <div className="text-3xl"></div>
          <p className="mt-3 text-sm font-bold text-slate-700 sm:text-base">
           الدراسة
          </p>
        </div>

        <div className="rounded-2xl border border-white/60 bg-white/90 px-2 py-5 text-center shadow-sm backdrop-blur-sm transition-colors">
          <div className="text-3xl"></div>
          <p className="mt-3 text-sm font-bold text-slate-700 sm:text-base">
          الخدمات
          </p>
        </div>

        <div className="rounded-2xl border border-white/60 bg-white/90 px-2 py-5 text-center shadow-sm backdrop-blur-sm transition-colors">
          <div className="text-3xl"></div>
          <p className="mt-3 text-sm font-bold text-slate-700 sm:text-base">
          الترفيه
          </p>
          </div>

          <div className="rounded-2xl border border-white/60 bg-white/90 px-2 py-5 text-center shadow-sm backdrop-blur-sm transition-colors">
          <div className="text-3xl"></div>
          <p className="mt-3 text-sm font-bold text-slate-700 sm:text-base">
          الرياضة
          </p>
          </div> 

          <div className="rounded-2xl border border-white/60 bg-white/90 px-2 py-5 text-center shadow-sm backdrop-blur-sm transition-colors">
          <div className="text-3xl"></div>
          <p className="mt-3 text-sm font-bold text-slate-700 sm:text-base">
          التواصل
          </p>
          </div>

          

      </div>

      {/* العبارة الختامية */}
      <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/60 bg-white/90 px-5 py-3 shadow-sm backdrop-blur-sm">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
          ✓
        </span>
        <span className="text-sm font-bold text-green-800 sm:text-base">
          كل ما تحتاجه في مكان واحد
        </span>
      </div>

    </div>
  </div>
</section>
            {publicAnnouncements.length > 0 && (
  <section className="bg-slate-50 px-4 py-12 sm:px-6">
    <div className="mx-auto max-w-7xl">

      <div className="mb-8 text-center">
        <span className="text-sm font-bold text-green-700">
          جديد رفيق
        </span>

        <h2 className="mt-2 text-2xl font-black text-slate-800">
          الإعلانات والأخبار
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          تابع آخر الإعلانات والمستجدات
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {publicAnnouncements
          .slice(
            0,
            showAllAnnouncements ? publicAnnouncements.length : 2
          )
          .map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_16px_rgba(15,23,42,0.10)]"
            >
              {item.media_url && item.media_type === "image" && (
                <a
  href={item.media_url}
  target="_blank"
  rel="noopener noreferrer"
  className="block cursor-zoom-in"
>
  <img
    src={item.media_url}
    alt={item.title}
    className="max-h-80 w-full object-cover"
  />
</a>
              )}

              {item.media_url && item.media_type === "video" && (
                <video
                  src={item.media_url}
                  controls
                  className="max-h-80 w-full bg-black"
                />
              )}

              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-800 hover:text-green-700 transition-colors">
                  {item.title}
                </h3>

               {item.content && (
  <div className="mt-3">
    <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 hover:text-green-700 transition-colors">
      {item.content.length > 180 &&
      !expandedAnnouncementIds.includes(item.id)
        ? `${item.content.slice(0, 180)}...`
        : item.content}
    </p>

    {item.content.length > 180 && (
      <button
        type="button"
        onClick={() =>
          setExpandedAnnouncementIds((current) =>
            current.includes(item.id)
              ? current.filter((id) => id !== item.id)
              : [...current, item.id]
          )
        }
        className="mt-2 text-sm font-bold text-green-700"
      >
        {expandedAnnouncementIds.includes(item.id)
          ? "عرض أقل"
          : "تعرّف على المزيد"}
      </button>
    )}
  </div>
)}

                {item.external_url && (
                  <a
                    href={item.external_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block rounded-xl bg-green-700 px-5 py-2 text-sm font-bold text-white hover:bg-green-800"
                  >
                    عرض التفاصيل
                  </a>
                )}
              </div>
            </article>
          ))}
      </div>

      {publicAnnouncements.length > 2 && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() =>
              setShowAllAnnouncements(!showAllAnnouncements)
            }
            className="rounded-xl border border-green-700 px-6 py-3 text-sm font-bold text-green-700 hover:bg-green-50"
          >
            {showAllAnnouncements
              ? "عرض أقل"
              : "عرض جميع الإعلانات"}
          </button>
        </div>
      )}

    </div>
  </section>
)}

            <section
              id="services"
              className="scroll-mt-24 bg-white py-16 lg:py-20"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
                <div className="mb-11 text-center">
                  <span className="text-sm font-bold text-green-700">
                    خدمات رفيق
                  </span>

                  <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
                    خدمات تهمك في مكان واحد
                  </h2>

                  <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-slate-500 md:text-base">
                    تصفح الأقسام واكتشف المعلومات التي تساعدك في حياتك
                    الدراسية واليومية.
                  </p>
                </div>

                {loading && (
                  <div className="py-12 text-center text-slate-500">
                    <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-green-100 border-t-green-700"></div>
                    جارٍ تحميل الأقسام...
                  </div>
                )}

                {!loading && loadError && (
                  <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center text-sm text-red-700">
                    {loadError}
                  </div>
                )}

                {!loading && !loadError && sections.length === 0 && (
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-8 text-center text-slate-500">
                    لا توجد أقسام منشورة حالياً.
                  </div>
                )}

                {!loading && !loadError && sections.length > 0 && (
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {sections.map((section) => {
                      const style =
                        colorMap[section.color?.toLowerCase()] ||
                        colorMap.green

                      const icon = iconMap[section.icon] || "📌"

                      return (
                        <button
                          type="button"
                          key={section.id}
                          onClick={() => openSection(section)}
                          className={`group flex items-start gap-4 rounded-2xl border border-slate-100 bg-[#fcfdfc] p-6 text-right shadow-[0_4px_16px_rgba(15,23,42,0.10)] transition duration-300 hover:-translate-y-1 ${style.hover} hover:bg-white hover:shadow-xl`}
                        >
                          {section.image_url ? (
                            <img
                              src={section.image_url}
                              alt={section.name}
                              className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28"
                              loading="lazy"
                            />
                          ) : (
                            <div
                              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${style.icon} text-2xl transition`}
                            >
                              {icon}
                            </div>
                          )}
                          <div className="min-w-0 flex-1 break-words">
                            <h3
                              className={`text-lg font-bold text-slate-800 ${style.title}`}
                            >
                              {section.name}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                              {section.description ||
                                "اكتشف المعلومات والخدمات المتاحة في هذا القسم."}
                            </p>

                            <div
                              className={`mt-5 text-sm font-bold ${style.link}`}
                            >
                              عرض التفاصيل ←
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </section>

            <section
              id="about"
              className="scroll-mt-24 border-t border-green-100 bg-[#f7faf7] py-16 lg:py-20"
            >
              <div className="mx-auto max-w-4xl px-5 text-center">
                <span className="text-sm font-bold text-green-700">
                  نبذة عن المبادرة
                </span>

                <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
                  عن رفيق
                </h2>

                <p className="mx-auto mt-6 max-w-3xl text-base leading-9 text-slate-600">
                  رفيق مبادرة تقنية مستقلة تهدف إلى تسهيل رحلة الطالب السعودي
                  في الأردن، من خلال جمع المعلومات والخدمات المهمة في منصة
                  رقمية واحدة، وتوفير تجربة سهلة تساعد الطالب على الوصول إلى
                  ما يحتاج إليه.
                </p>

                <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-green-100 bg-white px-5 py-3 text-xs font-medium text-slate-500">
                  <span className="text-green-700">✓</span>
                  مبادرة مستقلة لا تمثل جهة حكومية أو رسمية
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      {/* RAFIQ AI CHAT WINDOW */}
      {chatOpen && (
        <div
          dir="rtl"
          className="fixed bottom-5 left-5 z-[100] flex h-[520px] w-[calc(100%-40px)] max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-green-700 px-4 py-4 text-white">
            <div>
              <h3 className="font-bold">مساعد رفيق الذكي</h3>
              <p className="text-xs text-green-100">
                كيف يمكنني مساعدتك؟
              </p>
            </div>

            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="rounded-lg px-3 py-2 text-xl hover:bg-green-800"
            >
              ×
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {chatMessages.length === 0 && (
              <div className="mt-10 text-center text-sm text-slate-500">
                أهلاً بك في رفيق، اكتب سؤالك وسأساعدك.
              </div>
            )}

            {chatMessages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${
                  message.role === "user"
                    ? "justify-start"
                    : "justify-end"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 ${
                    message.role === "user"
                      ? "bg-green-700 text-white"
                      : "border border-slate-200 bg-white text-slate-800"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {chatLoading && (
              <div className="text-sm text-slate-500">
                رفيق يكتب الآن...
              </div>
            )}

            {chatError && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {chatError}
              </div>
            )}
          </div>

          <form
            onSubmit={sendChatMessage}
            className="flex items-end gap-2 border-t border-slate-200 bg-white p-3"
          >
            <textarea
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              placeholder="اكتب رسالتك هنا..."
              rows={2}
              className="min-w-0 flex-1 resize-none rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-green-600"
            />

            <button
              type="submit"
              disabled={chatLoading || !chatInput.trim()}
              className="rounded-xl bg-green-700 px-4 py-3 text-sm font-bold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              إرسال
            </button>
          </form>
        </div>
      )}

      <footer className="bg-slate-900 px-5 py-8 text-center text-sm text-slate-400">
        <p className="text-xl font-extrabold text-white">رفيق</p>
        <p className="mt-2">رفيقك في رحلتك الدراسية في الأردن</p>
        <div className="mx-auto my-5 h-px max-w-xs bg-white/10"></div>
        <p className="text-xs">
          ©️ {new Date().getFullYear()} جميع الحقوق محفوظة.
        </p>
      </footer>
    </div>
  )
}

export default App