'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ReviewHighlight } from '@/components/ReviewHighlight';
import { Mail, Phone, MapPin, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { triggerCelebration } from '@/lib/animations';
import { submitContactForm } from '@/lib/actions/contact';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export default function Contact() {
  const locale = useLocale();
  const t = useTranslations();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: '',
    guests: '',
    message: '',
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';
  const handleTurnstileError = useCallback(() => setTurnstileToken(''), []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setStatus('loading');
    
    try {
      const result = await submitContactForm({ ...formData, turnstileToken, honeypot });

      if (!result.success) {
        setStatus('error');
        setStatusMessage(
          locale === 'da'
            ? 'Vi kunne desværre ikke sende din besked lige nu. Prøv venligst igen om et øjeblik.'
            : "We couldn't send your message right now. Please try again in a moment."
        );
        return;
      }

      setStatus('success');
      setStatusMessage(t('contactPage.responseMessage'));
      triggerCelebration();
      setFormData({ name: '', email: '', phone: '', eventDate: '', eventType: '', guests: '', message: '' });
      
      // Auto-clear success message after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setStatusMessage(
        locale === 'da'
          ? 'Vi kunne desværre ikke sende din besked lige nu. Prøv venligst igen om et øjeblik.'
          : "We couldn't send your message right now. Please try again in a moment."
      );
      console.error('[contact] Submission error:', error);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent/10 via-primary/10 to-secondary/10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-bold magical-heading magical-text mb-4 text-foreground">
              {t('contactPage.title')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('contactPage.subtitle')}
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 rounded-2xl border-2 border-primary/20 text-center hover:border-primary/50 transition-all magic-card-hover">
              <div className="flex justify-center mb-4">
                <Phone className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">{t('contactPage.phoneCardLabel')}</h3>
              <a href="tel:+4540852728" className="text-muted-foreground hover:text-primary transition-colors">
                +45 40 85 27 28
              </a>
            </Card>

            <Card className="p-8 rounded-2xl border-2 border-secondary/20 text-center hover:border-secondary/50 transition-all magic-card-hover">
              <div className="flex justify-center mb-4">
                <Mail className="text-secondary" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">{t('contactPage.emailCardLabel')}</h3>
              <a href="mailto:kenneth@tryllekenneth.dk" className="text-muted-foreground hover:text-secondary transition-colors">
                kenneth@tryllekenneth.dk
              </a>
            </Card>

            <Card className="p-8 rounded-2xl border-2 border-accent/20 text-center hover:border-accent/50 transition-all magic-card-hover">
              <div className="flex justify-center mb-4">
                <Clock className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">{t('contactPage.availabilityLabel')}</h3>
              <p className="text-muted-foreground whitespace-pre-line">
                {t('contactPage.availabilityTime')}
              </p>
            </Card>
          </div>
          
          {/* Subtle Trust Strip */}
          <div className="border-t border-slate-200/50 mt-12 pt-6">
            <div className="text-center">
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-3">
                {t('reviews.verified') || 'Verified'}
              </p>
              <ReviewHighlight className="justify-center" />
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h2 className="text-3xl font-bold mb-8">{t('contactPage.formTitle')}</h2>
                
                {/* Status Messages */}
                {status === 'success' && (
                  <div className="mb-6 p-4 rounded-lg bg-green-50 border-2 border-green-200 flex items-start gap-3">
                    <CheckCircle2 className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                    <p className="text-green-800">{statusMessage}</p>
                  </div>
                )}
                
                {status === 'error' && (
                  <div className="mb-6 p-4 rounded-lg bg-red-50 border-2 border-red-200 flex items-start gap-3">
                    <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                    <p className="text-red-800">{statusMessage}</p>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactPage.nameLabel')} *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-background focus:outline-none focus:border-primary"
                      placeholder="Dit navn"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactPage.emailLabel')} *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-background focus:outline-none focus:border-primary"
                      placeholder={locale === 'da' ? 'din@email.dk' : 'your@email.com'}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactPage.phoneLabel')} *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-background focus:outline-none focus:border-primary"
                      placeholder={locale === 'da' ? 'Dit telefonnummer' : 'Your phone number'}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactPage.eventDateLabel')} *</label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-background focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactPage.eventTypeLabel')} *</label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-background focus:outline-none focus:border-primary"
                    >
                      <option value="">{locale === 'da' ? 'Vælg arrangementstype' : 'Select event type'}</option>
                      <option value="childrens-party">{t('contactPage.childrenBirthday')}</option>
                      <option value="adult-party">{t('contactPage.familyEvent')}</option>
                      <option value="corporate">{t('contactPage.corporateEvent')}</option>
                      <option value="close-up">{t('contactPage.closeUpOption')}</option>
                      <option value="wedding">{t('contactPage.weddingEvent')}</option>
                      <option value="other">{t('contactPage.otherEvent')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactPage.guestsLabel')} *</label>
                    <input
                      type="number"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-background focus:outline-none focus:border-primary"
                      placeholder={locale === 'da' ? 'Antal personer' : 'Number of guests'}
                      min="1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactPage.messageLabel')}</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-background focus:outline-none focus:border-primary h-32 resize-none"
                      placeholder={locale === 'da' ? 'Fortæl mig om dit arrangement og eventuelle særlige ønsker...' : 'Tell me about your event and any special requests...'}
                    />
                  </div>

                  <TurnstileWidget
                    siteKey={turnstileSiteKey}
                    onToken={setTurnstileToken}
                    onError={handleTurnstileError}
                  />

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="btn-primary w-full"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? (locale === 'da' ? 'Sender...' : 'Sending...') : t('contactPage.sendButton')}
                  </Button>
                </form>
              </div>

              {/* Info */}
              <div>
                <h2 className="text-3xl font-bold mb-8">{t('contactPage.importantInfoTitle')}</h2>
                <div className="space-y-6">
                  <Card className="p-6 rounded-2xl border-2 border-primary/20 magic-card-hover">
                    <h3 className="font-bold mb-2 flex items-center gap-2">
                      <MapPin size={20} className="text-primary" />
                      {t('contactPage.locationTitle')}
                    </h3>
                    <p className="text-muted-foreground">
                      {t('contactPage.locationText')}
                    </p>
                  </Card>

                  <Card className="p-6 rounded-2xl border-2 border-secondary/20 magic-card-hover">
                    <h3 className="font-bold mb-2 flex items-center gap-2">
                      <Clock size={20} className="text-secondary" />
                      {t('contactPage.bookingTimeTitle')}
                    </h3>
                    <p className="text-muted-foreground">
                      {t('contactPage.bookingTimeText')}
                    </p>
                  </Card>

                  <Card className="p-6 rounded-2xl border-2 border-accent/20 magic-card-hover">
                    <h3 className="font-bold mb-2">{t('contactPage.whatsIncludedTitle')}</h3>
                    <ul className="text-muted-foreground space-y-2">
                      {t.raw('contactPage.whatIncludedItems').map((item: string, i: number) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/20 magic-card-hover">
                    <h3 className="font-bold mb-2">{t('contactPage.needQuickResponseTitle')}</h3>
                    <p className="text-muted-foreground mb-4">
                      {t('contactPage.needQuickResponseText')}
                    </p>
                    <a href="tel:+4540852728">
                      <Button className="btn-primary w-full">
                        {t('contactPage.sendButton')}
                      </Button>
                    </a>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">{t('contactPage.ctaTitle')}</h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t('contactPage.ctaText')}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
