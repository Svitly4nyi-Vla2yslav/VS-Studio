import { useEffect, useRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import styled, { keyframes } from 'styled-components';

const labels: Record<string, readonly [string, string, string, string, string, string, string]> = {
  de: [
    'Schritt',
    'Zurück',
    'Weiter',
    'Zusammenfassung',
    'Bitte füllen Sie die erforderlichen Felder aus.',
    'Projektdetails',
    'Kontaktdaten',
  ],
  en: [
    'Step',
    'Back',
    'Next',
    'Review',
    'Please complete the required fields.',
    'Project details',
    'Contact details',
  ],
  uk: [
    'Крок',
    'Назад',
    'Далі',
    'Підсумок',
    'Заповніть обов’язкові поля.',
    'Деталі проєкту',
    'Контактні дані',
  ],
  tr: [
    'Adım',
    'Geri',
    'İleri',
    'Özet',
    'Lütfen zorunlu alanları doldurun.',
    'Proje detayları',
    'İletişim bilgileri',
  ],
  ar: [
    'الخطوة',
    'رجوع',
    'التالي',
    'ملخص',
    'يرجى إكمال الحقول المطلوبة.',
    'تفاصيل المشروع',
    'بيانات الاتصال',
  ],
  pl: [
    'Krok',
    'Wstecz',
    'Dalej',
    'Podsumowanie',
    'Uzupełnij wymagane pola.',
    'Szczegóły projektu',
    'Dane kontaktowe',
  ],
  ku: [
    'Gav',
    'Paş',
    'Pêş',
    'Kurte',
    'Ji kerema xwe qadên pêwîst dagirin.',
    'Agahiyên projeyê',
    'Agahiyên têkiliyê',
  ],
  fa: [
    'مرحله',
    'بازگشت',
    'بعدی',
    'خلاصه',
    'لطفاً فیلدهای الزامی را تکمیل کنید.',
    'جزئیات پروژه',
    'اطلاعات تماس',
  ],
  it: [
    'Passaggio',
    'Indietro',
    'Avanti',
    'Riepilogo',
    'Compila i campi obbligatori.',
    'Dettagli del progetto',
    'Dati di contatto',
  ],
  es: [
    'Paso',
    'Atrás',
    'Siguiente',
    'Resumen',
    'Completa los campos obligatorios.',
    'Detalles del proyecto',
    'Datos de contacto',
  ],
  el: [
    'Βήμα',
    'Πίσω',
    'Επόμενο',
    'Σύνοψη',
    'Συμπληρώστε τα υποχρεωτικά πεδία.',
    'Στοιχεία έργου',
    'Στοιχεία επικοινωνίας',
  ],
  ro: [
    'Pas',
    'Înapoi',
    'Înainte',
    'Rezumat',
    'Completați câmpurile obligatorii.',
    'Detalii proiect',
    'Date de contact',
  ],
  bg: [
    'Стъпка',
    'Назад',
    'Напред',
    'Обобщение',
    'Попълнете задължителните полета.',
    'Детайли за проекта',
    'Данни за контакт',
  ],
};

export const useWizardLabels = () => {
  const { i18n } = useTranslation();
  const [step, back, next, review, required, project, contact] =
    labels[i18n.resolvedLanguage || i18n.language] ?? labels.de;
  return { step, back, next, review, required, project, contact };
};

const enter = keyframes`
  from { opacity: 0; transform: translateX(var(--wizard-offset)); }
  to { opacity: 1; transform: translateX(0); }
`;

const Shell = styled.div`
  position: relative;
  min-width: 0;
  display: grid;
  gap: 16px;
  .wizard-progress {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .wizard-progress span {
    display: grid;
    place-items: center;
    flex: 1;
    min-width: 0;
    height: 32px;
    border-radius: 9px;
    color: #b7b2a7;
    background: rgba(255, 255, 255, 0.045);
    border: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 13px;
    font-weight: 700;
    transition:
      background 0.25s ease,
      color 0.25s ease,
      border-color 0.25s ease;
  }
  .wizard-progress .done {
    color: #f6d365;
    border-color: #8c733c;
  }
  .wizard-progress .current {
    color: #17120a;
    background: linear-gradient(110deg, #b8862d, #f9df97);
    border-color: #f6d365;
    box-shadow: 0 0 18px rgba(246, 211, 101, 0.22);
  }
  .wizard-heading {
    display: grid;
    gap: 5px;
  }
  .wizard-heading small {
    color: #f6d365;
    font-weight: 650;
  }
  .wizard-heading h3 {
    margin: 0;
    font-size: clamp(19px, 2.5vw, 26px);
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .wizard-heading h3:focus {
    outline: none;
  }
  .wizard-heading h3:focus-visible {
    outline: 2px solid #f6d365;
    outline-offset: 4px;
    border-radius: 3px;
  }
  .wizard-screen {
    min-width: 0;
    display: grid;
    gap: 12px;
    animation: ${enter} 320ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  }
  @media (prefers-reduced-motion: reduce) {
    .wizard-screen {
      animation: none;
    }
    .wizard-progress span {
      transition: none;
    }
  }
`;

export const WizardActions = styled.div`
  position: relative;
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
  > * {
    flex: 1 1 120px;
    min-height: 44px;
    margin: 0;
  }
  .wizard-back {
    background: rgba(255, 255, 255, 0.06);
    color: #f5dfac;
    border: 1px solid rgba(246, 211, 101, 0.35);
    box-shadow: none;
  }
  button:focus-visible,
  a:focus-visible {
    outline: 2px solid #f6d365;
    outline-offset: 3px;
  }
  button:disabled {
    opacity: 0.48;
    cursor: not-allowed;
    transform: none;
  }
`;

export const WizardReview = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  gap: 8px;
  margin: 0;
  min-width: 0;
  > div {
    background: rgba(255, 255, 255, 0.045);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 10px 12px;
    min-width: 0;
  }
  dt {
    color: #e6ca82;
    font-size: 12px;
    font-weight: 650;
  }
  dd {
    margin: 5px 0 0;
    font-size: 14px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
`;

type Props = { step: number; total: number; title: string; direction: number; children: ReactNode };

export const WizardStep = ({ step, total, title, direction, children }: Props) => {
  const copy = useWizardLabels();
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(step);
  useEffect(() => {
    if (previous.current !== step) heading.current?.focus();
    previous.current = step;
  }, [step]);

  return (
    <Shell>
      <div
        className='wizard-progress'
        role='progressbar'
        aria-label={copy.step}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={step}
      >
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            aria-hidden='true'
            className={index + 1 === step ? 'current' : index + 1 < step ? 'done' : ''}
          >
            {index + 1 < step ? '✓' : index + 1}
          </span>
        ))}
      </div>
      <div className='wizard-heading'>
        <small>
          {copy.step} {step} / {total}
        </small>
        <h3 ref={heading} tabIndex={-1}>
          {title}
        </h3>
      </div>
      <div
        key={step}
        className='wizard-screen'
        style={{ '--wizard-offset': direction < 0 ? '-18px' : '18px' } as React.CSSProperties}
      >
        {children}
      </div>
    </Shell>
  );
};
