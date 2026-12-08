import { FormEvent, useEffect, useRef, useState } from 'react';
import { Check, Copy, Phone, Trash2 } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  JOB_OPTIONS,
  JobOptionId,
} from '../data/services';

export interface SavedJobRequest {
  id: string;
  jobType: JobOptionId;
  name: string;
  phone: string;
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'fers_studio_job_requests_v1';

interface RequestSectionProps {
  selectedJob: JobOptionId;
  onSelectJob: (job: JobOptionId) => void;
  focusTrigger: number;
}

export function RequestSection({
  selectedJob,
  onSelectJob,
  focusTrigger,
}: RequestSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState<SavedJobRequest | null>(null);
  const [savedRequests, setSavedRequests] = useState<SavedJobRequest[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedJobRequest[]) : [];
    } catch {
      return [];
    }
  });
  const [copiedPhone, setCopiedPhone] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const activeOption = JOB_OPTIONS.find((opt) => opt.id === selectedJob) ?? JOB_OPTIONS[0];

  useEffect(() => {
    if (focusTrigger > 0) {
      setSubmittedRequest(null);
      setErrorMsg('');
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const persistRequests = (next: SavedJobRequest[]) => {
    setSavedRequests(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Por favor escribe tu nombre y número de teléfono para poder contactarte.');
      return;
    }

    if (digitsOnly.length < 7) {
      setErrorMsg('Por favor escribe un número de teléfono válido (al menos 7 dígitos).');
      return;
    }

    setErrorMsg('');

    const newRequest: SavedJobRequest = {
      id: `${Date.now()}`,
      jobType: selectedJob,
      name: trimmedName,
      phone: trimmedPhone,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('es-MX', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    persistRequests([newRequest, ...savedRequests].slice(0, 5));
    setSubmittedRequest(newRequest);
  };

  const handleResetForm = () => {
    setName('');
    setPhone('');
    setNotes('');
    setErrorMsg('');
    setSubmittedRequest(null);
  };

  const handleDeleteSavedRequest = (id: string) => {
    persistRequests(savedRequests.filter((item) => item.id !== id));
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PHONE_DISPLAY);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <section id="request-form" className="max-w-6xl mx-auto px-gutter-lg py-gutter-xl md:py-section">
      <div className="hidden md:flex border-t border-light-outline-variant pt-gutter-lg mb-gutter-xl items-baseline justify-between gap-4">
        <span className="font-body text-label-sm uppercase text-light-on-surface-variant">
          03 · Agenda o llama
        </span>
        <span className="font-body text-label-sm text-light-on-surface-variant">
          Respuesta el mismo día por llamada o mensaje
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        {/* Request Form */}
        <div className="md:col-span-7 rounded-md bg-light-surface-container-low p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Solicitar un trabajo
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Elige abajo con qué necesitas ayuda y deja tu número. Te llamaré o te escribiré
              con una cotización exacta y un horario.
            </p>
          </div>

          {!submittedRequest ? (
            <>
              {/* Interactive Job-Type Selector */}
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-body text-label-lg text-light-on-surface">
                  1. Elige el tipo de trabajo
                </span>
                <div
                  className="flex flex-wrap gap-gutter-sm"
                  role="group"
                  aria-label="Opciones de tipo de trabajo"
                >
                  {JOB_OPTIONS.map((option) => {
                    const isSelected = option.id === selectedJob;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectJob(option.id)}
                        className={`inline-flex items-center gap-gutter-xs rounded-full border px-gutter-md py-2 font-body text-label-lg transition-colors duration-100 ease-out whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                          isSelected
                            ? 'border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        <span>
                          {option.mobileLabel ? (
                            <>
                              <span className="md:hidden">{option.mobileLabel}</span>
                              <span className="hidden md:inline">{option.label}</span>
                            </>
                          ) : (
                            option.label
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="font-body text-label-sm text-light-on-surface-variant pt-gutter-xs">
                  {activeOption.estimate}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-body text-label-lg text-light-on-surface">Tu nombre</span>
                    <input
                      ref={nameInputRef}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="p. ej. Juan Pérez"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-body text-label-lg text-light-on-surface">
                      Número de teléfono
                    </span>
                    <div className="relative flex items-center">
                      <Phone
                        className="w-[18px] h-[18px] absolute left-4 text-light-on-surface-variant pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="tel"
                        inputMode="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errorMsg) setErrorMsg('');
                        }}
                        placeholder="(555) 019-2834"
                        className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-11 pr-gutter-md py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary tabular-nums"
                      />
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-lg text-light-on-surface">
                    Detalles del trabajo y horario preferido
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={activeOption.notePlaceholder}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                {errorMsg && (
                  <p className="font-body text-body-md text-light-error" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-sm md:gap-gutter-md pt-gutter-xs">
                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3 font-body text-label-lg transition-colors duration-100 ease-out hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
                  >
                    Enviar solicitud
                  </button>
                  <span className="font-body text-label-sm text-light-on-surface-variant text-center md:text-right">
                    No pagas nada hasta que el trabajo esté terminado
                  </span>
                </div>
              </form>
            </>
          ) : (
            <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-success text-on-success shrink-0">
                  <Check className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Solicitud recibida
                </h3>
              </div>
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
                Gracias, {submittedRequest.name}. Tu solicitud de &ldquo;{submittedRequest.jobType}
                &rdquo; está lista. Hoy te llamaré o escribiré al {submittedRequest.phone} para
                confirmar el horario.
              </p>
              {submittedRequest.notes && (
                <p className="font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-gutter-sm">
                  Nota guardada: {submittedRequest.notes}
                </p>
              )}
              <div>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="w-full md:w-auto inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-gutter-lg py-2.5 font-body text-label-lg transition-colors duration-100 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
                >
                  Enviar otra solicitud
                </button>
              </div>
            </div>
          )}

          {savedRequests.length > 0 && (
            <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-body text-label-sm uppercase text-light-on-surface-variant">
                Solicitudes guardadas en este dispositivo
              </span>
              <ul className="flex flex-col divide-y divide-light-outline-variant">
                {savedRequests.map((req) => (
                  <li
                    key={req.id}
                    className="py-gutter-sm flex items-center justify-between gap-gutter-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-body text-label-lg text-light-on-surface truncate">
                        {req.jobType}
                      </p>
                      <p className="font-body text-label-sm text-light-on-surface-variant truncate tabular-nums">
                        {req.name} · {req.phone} · {req.submittedAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteSavedRequest(req.id)}
                      aria-label={`Eliminar solicitud guardada de ${req.jobType}`}
                      className="p-2 rounded-full text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container transition-colors duration-100 ease-out shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Direct Contact Sidebar */}
        <aside className="md:col-span-5 flex flex-col gap-gutter-lg">
          <article className="rounded-md bg-wash-mint p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-sm uppercase text-light-on-surface-variant">
                Contacto directo
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                ¿Prefieres llamar o escribir?
              </h3>
            </header>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
              Envía por mensaje una foto rápida de tu prenda o de la tarea en tu departamento, o llama
              directamente en horario del taller.
            </p>
            <div className="flex flex-col gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
              <div className="flex items-center justify-between gap-2 py-gutter-xs">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Teléfono y mensajes
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <a
                    href={CONTACT_PHONE_HREF}
                    className="font-body text-title-md text-light-on-surface tabular-nums underline underline-offset-4"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copiar número de teléfono"
                    className="inline-flex items-center gap-1 text-label-sm text-light-on-surface-variant hover:text-light-on-surface px-2 py-1 rounded-sm hover:bg-light-surface-container-lowest/60 transition-colors duration-100 ease-out"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                        <span className="text-success">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between py-gutter-xs">
                <span className="font-body text-body-md text-light-on-surface-variant">Horario</span>
                <span className="font-body text-body-md text-light-on-surface">
                  Lun–Sáb, 9 a. m. – 7 p. m.
                </span>
              </div>
              <div className="flex items-center justify-between py-gutter-xs">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Zona de servicio
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  Midtown y Westside
                </span>
              </div>
            </div>
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3 font-body text-label-lg transition-colors duration-100 ease-out hover:bg-light-secondary mt-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
            >
              <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Llamar al {CONTACT_PHONE_DISPLAY}</span>
            </a>
          </article>
        </aside>
      </div>
    </section>
  );
}
