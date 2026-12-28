import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, type FieldError } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { whatsappUrl } from '../components/layout/WhatsAppButton.tsx';
import { Button } from '../components/ui/Button.tsx';
import { SelectField, TextAreaField, TextField } from '../components/ui/FormFields.tsx';
import { PageHeader } from '../components/ui/PageHeader.tsx';
import { Photo } from '../components/ui/Photo.tsx';
import { site } from '../data/site.ts';
import { useLocale } from '../hooks/useLocale.ts';
import { useSeo } from '../hooks/useSeo.ts';
import type { Messages } from '../i18n/locales/fr.ts';
import { contactSchema, projectTypes, toNumber, type ContactValues } from './contactSchema.ts';

export default function Contact() {
  const { t } = useTranslation();
  const { lang, formatNumber } = useLocale();
  const [status, setStatus] = useState<'openedEmail' | 'openedWhatsapp' | null>(null);
  useSeo({ title: t('contact.seoTitle'), description: t('contact.seoDescription') });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', surface: '', budget: '', message: '' },
  });

  const message = (error?: FieldError) => (error?.message ? t(`errors.${error.message as keyof Messages['errors']}`) : undefined);

  const summary = (values: ContactValues) =>
    [
      `${t('contact.name')}: ${values.name}`,
      `${t('contact.email')}: ${values.email}`,
      values.phone ? `${t('contact.phone')}: ${values.phone}` : null,
      `${t('contact.projectType')}: ${t(`contact.types.${values.projectType}`)}`,
      `${t('contact.surface')}: ${formatNumber(toNumber(values.surface))}`,
      `${t('contact.budget')}: ${formatNumber(toNumber(values.budget))}`,
      '',
      values.message,
    ]
      .filter((line) => line !== null)
      .join('\n');

  const sendWhatsapp = (values: ContactValues) => {
    window.open(whatsappUrl(summary(values)), '_blank', 'noopener,noreferrer');
    setStatus('openedWhatsapp');
  };

  const sendEmail = (values: ContactValues) => {
    const subject = t('contact.subject', { type: t(`contact.types.${values.projectType}`) });
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(values))}`;
    setStatus('openedEmail');
  };

  return (
    <>
      <PageHeader title={t('contact.title')} intro={t('contact.intro')} />

      <div className="container-page grid gap-20 py-16 md:py-28 lg:grid-cols-12">
        <form noValidate onSubmit={handleSubmit(sendWhatsapp)} className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:col-span-7">
          <TextField label={t('contact.name')} autoComplete="name" className="sm:col-span-2" error={message(errors.name)} {...register('name')} />
          <TextField label={t('contact.email')} type="email" autoComplete="email" dir="ltr" error={message(errors.email)} {...register('email')} />
          <TextField label={t('contact.phone')} type="tel" autoComplete="tel" dir="ltr" optional error={message(errors.phone)} {...register('phone')} />
          <SelectField label={t('contact.projectType')} defaultValue="" className="sm:col-span-2" error={message(errors.projectType)} {...register('projectType')}>
            <option value="" disabled>
              {t('contact.choose')}
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {t(`contact.types.${type}`)}
              </option>
            ))}
          </SelectField>
          <TextField label={t('contact.surface')} inputMode="decimal" error={message(errors.surface)} {...register('surface')} />
          <TextField label={t('contact.budget')} inputMode="numeric" error={message(errors.budget)} {...register('budget')} />
          <TextAreaField label={t('contact.message')} hint={t('contact.messageHint')} className="sm:col-span-2" error={message(errors.message)} {...register('message')} />
          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
            <Button type="submit">{t('contact.sendWhatsapp')}</Button>
            <Button variant="outline" onClick={handleSubmit(sendEmail)}>
              {t('contact.sendEmail')}
            </Button>
          </div>
          <p role="status" className="sm:col-span-2">
            {status && t(`contact.${status}`)}
          </p>
        </form>

        <aside aria-labelledby="details" className="lg:col-span-4 lg:col-start-9">
          <Photo id="riad-door" sizes="(min-width: 1024px) 33vw, 100vw" className="mb-10 aspect-[4/3] w-full" />
          <h2 id="details" className="mb-6 text-4xl font-light">
            {t('contact.details')}
          </h2>
          <dl>
            {[
              [t('contact.city'), t('contact.cityName')],
              [t('contact.phone'), <bdi key="phone" dir="ltr">{site.phone}</bdi>],
              [t('contact.email'), <a key="email" href={`mailto:${site.email}`} className="break-all hover:text-clay">{site.email}</a>],
            ].map(([label, value]) => (
              <div key={String(label)} className="border-t border-sand py-4">
                <dt className="eyebrow text-stone">{label}</dt>
                <dd className="mt-2">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <iframe
        title={t('contact.mapTitle')}
        src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=13&hl=${lang}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-96 w-full border-0 bg-sand sepia-[0.35] md:h-[34rem]"
      />
    </>
  );
}
