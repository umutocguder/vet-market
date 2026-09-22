/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { useState } from 'react';
import { ClinicTenant, ClinicFaq, SupportedLocale } from '@/lib/types';
import { getTranslation } from '@/lib/i18n';
import { HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';

interface FaqSectionProps {
  clinic: ClinicTenant;
  lang?: SupportedLocale;
}

const FAQS_TR: ClinicFaq[] = [
  {
    id: 'faq-1',
    question: 'Randevusuz acil hasta kabul ediyor musunuz?',
    answer: 'Evet. 7/24 nöbetçi hekim kadromuz acil vakaları randevu şartı aramaksızın doğrudan triaj ünitemize kabul eder ve anında müdahale başlatır.',
    category: 'emergency'
  },
  {
    id: 'faq-2',
    question: 'Kısırlaştırma veya cerrahi operasyon öncesi ne yapmalıyım?',
    answer: 'Operasyon sabahı hastamızın aç olması gerekmektedir. Ameliyattan 8-12 saat önce katı mama, 3 saat önce ise su alımı sonlandırılmalıdır. Kliniğimizde operasyon öncesi kan tahlili zorunludur.',
    category: 'surgery'
  },
  {
    id: 'faq-3',
    question: 'Aşı randevusu için ne kadar süre önceden yazmalıyım?',
    answer: 'Online randevu sistemimiz üzerinden aynı gün veya dilediğiniz bir tarihe rezervasyon talebi oluşturabilirsiniz. Talebiniz 5-10 dakika içinde WhatsApp hattınızdan onaylanır.',
    category: 'appointment'
  },
  {
    id: 'faq-4',
    question: 'Kedim kliniğe gelince çok panikliyor ve korkuyor, ne yapmalıyız?',
    answer: 'Kliniğimiz Kedi Dostu (Fear-Free) standarttadır. Kedi hastalarımız köpeklerden tamamen izole, sentetik anne kedi feromonu yayan özel odalarda sakin ve şefkatle muayene edilir.',
    category: 'vaccine'
  },
  {
    id: 'faq-5',
    question: 'Mikroçip uygulaması ve Tarım Bakanlığı kaydı yapıyor musunuz?',
    answer: 'Evet, ISO standartlarında mikroçip uygulaması dakikalar içinde acısız olarak tamamlanır ve Tarım ve Orman Bakanlığı PETVET sistemine anında resmi kaydı yapılır.',
    category: 'appointment'
  }
];

const FAQS_EN: ClinicFaq[] = [
  {
    id: 'faq-1',
    question: 'Do you accept emergency patients without an appointment?',
    answer: 'Yes. Our 24/7 on-duty veterinary emergency team admits critical and urgent patients directly into our ICU triage suite with zero wait time.',
    category: 'emergency'
  },
  {
    id: 'faq-2',
    question: 'What fasting protocol is required before surgery or spay/neuter?',
    answer: 'Solid food must be withheld for 8-12 hours and water for 3-4 hours prior to general anesthesia. Pre-operative biochemistry and CBC blood work are required for anesthetic safety.',
    category: 'surgery'
  },
  {
    id: 'faq-3',
    question: 'How far in advance should I book a vaccination appointment?',
    answer: 'You can request same-day or future date appointments directly through our digital portal. Your booking is confirmed via WhatsApp within 10 minutes.',
    category: 'appointment'
  },
  {
    id: 'faq-4',
    question: 'My cat experiences extreme anxiety at the vet. How do you handle this?',
    answer: 'Our hospital follows certified Fear-Free and feline-friendly guidelines. Cats are examined in canine-free rooms enriched with synthetic calming pheromones (Feliway).',
    category: 'vaccine'
  },
  {
    id: 'faq-5',
    question: 'Do you provide ISO microchipping and national pet registration?',
    answer: 'Yes, ISO-standard 15-digit microchip implantation is performed gently in seconds and officially recorded in the national pet registry database.',
    category: 'appointment'
  }
];

export const FaqSection: React.FC<FaqSectionProps> = ({ clinic, lang = 'tr' }) => {
  const t = getTranslation(lang);
  const faqs = lang === 'tr' ? FAQS_TR : FAQS_EN;
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 border border-slate-200 shadow-sm">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span>{t.faq.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.faq.title}
          </h2>
          <p className="text-base text-slate-600">
            {t.faq.subtitle}
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen ? 'border-slate-300 bg-slate-50/60 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-base focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-200/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Help Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <p className="font-bold text-slate-900 text-sm">
              {lang === 'tr' ? 'Başka bir sorunuz veya danışmak istediğiniz konu mu var?' : 'Have another question or need veterinary advice?'}
            </p>
            <p className="text-xs text-slate-600">
              {t.faq.stillQuestions}
            </p>
          </div>
          <a
            href={`https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(
              lang === 'tr'
                ? `Merhaba ${clinic.name}, aklıma takılan bir konuda danışmak istiyorum.`
                : `Hello ${clinic.name}, I would like to ask a question regarding your veterinary services.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{lang === 'tr' ? 'WhatsApp’tan Danış' : 'Chat via WhatsApp'}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
