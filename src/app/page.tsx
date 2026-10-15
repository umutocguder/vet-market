/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import React from 'react';
import Link from 'next/link';
import { 
  Building2, Sparkles, ArrowRight, ShieldCheck, Zap, 
  HeartHandshake, Smartphone, Calendar, MessageCircle, 
  ExternalLink, CheckCircle2, ChevronRight
} from 'lucide-react';
import { tenantStore } from '@/lib/tenant-store';

export default function HomePage() {
  const sampleTenants = tenantStore.getAllTenants();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-emerald-500 selection:text-white flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-emerald-500/20">
              V
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white">VetClinic Studio</span>
              <span className="text-[10px] ml-2 px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/80 font-bold uppercase">
                Dynamic OS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition shadow-lg shadow-emerald-600/20 active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Klinik Oluşturucu (Admin)</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-20 pb-28">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-slate-800 border border-slate-700 text-emerald-400 shadow-inner">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>Saha Satış Temsilcileri ve Veteriner Klinikleri İçin Devrim</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
              Veteriner Klinikleri İçin <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
                2 Dakikada Canlıya Alınan
              </span> <br />
              Yeni Nesil Web Platformu
            </h1>

            <p className="text-base sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Tek tıkla her kliniğin renklerine, logosuna ve hekim kadrosuna uyarlanan dinamik altyapı. 
              7/24 acil butonu, akıllı randevu motoru ve WhatsApp entegrasyonuyla kliniklerin hasta trafiğini anında artırın.
            </p>

            {/* Main Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/admin"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-extrabold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 transition shadow-xl shadow-emerald-500/20 active:scale-95"
              >
                <Sparkles className="w-5 h-5 text-slate-950" />
                <span>Hemen Yeni Klinik Yayına Al</span>
              </Link>

              <a
                href="#live-demos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-slate-300 bg-slate-800 hover:bg-slate-750 border border-slate-700 transition"
              >
                <span>Örnek Canlı Siteleri İncele</span>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="pt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <p className="text-2xl font-black text-white">&lt; 2 Dk</p>
                <p className="text-xs text-slate-400 mt-1">Kurulum & Canlıya Alma</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <p className="text-2xl font-black text-emerald-400">%100</p>
                <p className="text-xs text-slate-400 mt-1">Mobil & Tablet Uyumlu</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <p className="text-2xl font-black text-sky-400">7/24</p>
                <p className="text-xs text-slate-400 mt-1">Acil & WhatsApp Entegre</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <p className="text-2xl font-black text-amber-400">Tek Kod</p>
                <p className="text-xs text-slate-400 mt-1">Sınırsız Çok Kiracılı Altyapı</p>
              </div>
            </div>

          </div>
        </section>

        {/* Live Demos Section */}
        <section id="live-demos" className="py-20 bg-slate-950 border-y border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-800/60">
                <Building2 className="w-3.5 h-3.5" />
                <span>Canlı Klinik Vitrinleri</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Aynı Altyapıyla Anında Üretilen Gerçek Siteler
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Aşağıdaki butonlara tıklayarak sistemin farklı renk paletleri ve hekim kadrolarıyla klinikleri nasıl saniyede dönüştürdüğünü bizzat canlı görün.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {sampleTenants.map((clinic) => (
                <div
                  key={clinic.id}
                  className="rounded-3xl p-8 bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between space-y-6 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-xl shadow-lg"
                          style={{ backgroundColor: clinic.theme.primaryColor }}
                        >
                          {clinic.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition">
                            {clinic.name}
                          </h3>
                          <p className="text-xs text-slate-400 font-medium">
                            📍 {clinic.district}, {clinic.city}
                          </p>
                        </div>
                      </div>

                      <span 
                        className="px-3 py-1 rounded-full text-xs font-bold border"
                        style={{ borderColor: `${clinic.theme.primaryColor}50`, color: clinic.theme.primaryColor }}
                      >
                        Canlı Demo
                      </span>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed">
                      {clinic.description}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-2 text-xs text-slate-300">
                      <span className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700">
                        👨‍⚕️ {clinic.doctors.length} Hekim
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700">
                        🩺 {clinic.services.length} Hizmet
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700">
                        ⭐ {clinic.ratingAverage} / 5.0
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                    <Link
                      href={`/${clinic.slug}`}
                      target="_blank"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white transition shadow-lg active:scale-98"
                      style={{ backgroundColor: clinic.theme.primaryColor }}
                    >
                      <span>Siteyi Canlı İncele</span>
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Value Proposition for Field Reps */}
        <section className="py-20 bg-slate-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Saha Satış Temsilcisi Bu Projeyi Nasıl Satacak?
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Veteriner hekimler karmaşık yazılımlar değil, işlerini kolaylaştıran ve kliniğin prestijini artıran hazır çözümleri tercih eder.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-3xl bg-slate-800/40 border border-slate-700/60 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Tabletten Canlı Sunum</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Temsilci kliniğe girmeden önce hekimin ve kliniğin adını girer. Kapıdan girdiğinde kliniğin kendi adıyla parlayan canlı web sitesini göstererek satışı ilk dakikada kapatır.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-800/40 border border-slate-700/60 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">WhatsApp Yükünü Azaltır</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Hasta sahipleri saatlerce hekimi aramak yerine siteden kolayca aşı/muayene saati seçer. Hekimin WhatsApp’ına anında formatlı randevu onayı düşer.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-800/40 border border-slate-700/60 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Aylık Düzenli Gelir (SaaS)</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Klinik başına kurulum ücreti + aylık bakım/hosting bedeli alınır. Arkadaşınız hem peşin satış primi kazanır hem de portföyünden her ay pasif gelir elde eder.
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 bg-slate-950 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">VetClinic Studio</span>
            <span>&bull;</span>
            <span>
              Created by{" "}
              <a
                href="https://11hopem.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 underline underline-offset-2 transition-colors"
              >
                11Hopem
              </a>
            </span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} Tüm hakları saklıdır.
          </div>
        </div>
      </footer>
    </div>
  );
}
