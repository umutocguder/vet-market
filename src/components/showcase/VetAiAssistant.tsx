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
import { ClinicTenant } from '@/lib/types';
import { 
  Bot, MessageSquare, X, Send, AlertTriangle, 
  CheckCircle, Sparkles, PhoneCall, ShieldAlert, HeartPulse 
} from 'lucide-react';

interface VetAiAssistantProps {
  clinic: ClinicTenant;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  severity?: 'critical' | 'moderate' | 'safe';
  actionUrl?: string;
  actionText?: string;
  timestamp: string;
}

const KNOWLEDGE_BASE: Record<string, { reply: string; severity: 'critical' | 'moderate' | 'safe'; actionType: 'call' | 'whatsapp' | 'info' }> = {
  cikolata: {
    reply: '⚠️ ÇİKOLATA ZEHİRLENMESİ: Çikolatada bulunan teobromin maddesi kedi ve köpeklerin karaciğer ve kalp sistemini zehirler. Bitter çikolata en tehlikelisidir. Kusturmaya ÇALIŞMAYIN ve tuz YEDİRMEYİN. Hemen acil servisimize gelin.',
    severity: 'critical',
    actionType: 'call'
  },
  kusma: {
    reply: '⚠️ KUSMA VE KARIN ŞİŞLİĞİ: Arka arkaya 2-3 kez kusma veya köpeğin karın bölgesinde ani şişkinlik, mide dönmesi (GDV) veya bağırsak tıkanıklığı işareti olabilir. Su ve mama vermeyi kesin ve derhal kliniğe getirin.',
    severity: 'critical',
    actionType: 'call'
  },
  dusme: {
    reply: '🚨 YÜKSEKTEN DÜŞME (PENCERE/BALKON): Kedilerde dışarıdan hiçbir kanama görünmese bile diyafram fıtığı, mesane yırtılması veya iç kanama gelişebilir. Omurgayı sarsmadan düz bir sepette acil servisimize ulaştırınız.',
    severity: 'critical',
    actionType: 'call'
  },
  kene: {
    reply: 'ℹ️ KENE TESPİTİ: Kene üzerine kolonya, alkol veya yağ DÖKMEYİN; bu kenenin midesindeki toksinleri kana kusmasına yol açar. Kliniğimize gelerek kene cımbızıyla başı koparılmadan çıkarılmalı ve kan paraziti taraması yapılmalıdır.',
    severity: 'moderate',
    actionType: 'whatsapp'
  },
  asi: {
    reply: '✓ AŞI HAZIRLIĞI: Dostunuzun aşı olabilmesi için genel sağlık durumunun iyi, ateşinin normal olması ve son 24 saatte ishal/kusma yaşamamış olması gerekir. Randevu oluşturmak için randevu butonunu kullanabilirsiniz.',
    severity: 'safe',
    actionType: 'whatsapp'
  },
  istahsizlik: {
    reply: 'ℹ️ İŞTAHSIZLIK: 24 saatten uzun süren yemek yememe ve su içmeme durumu kedilerde yağlı karaciğer sendromuna (hepatik lipidoz) yol açabilir. Hekimimizin muayene etmesi önerilir.',
    severity: 'moderate',
    actionType: 'whatsapp'
  }
};

export const VetAiAssistant: React.FC<VetAiAssistantProps> = ({ clinic }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'bot',
      text: `Merhaba! Ben ${clinic.name} Yapay Zeka Sağlık Asistanıyım 🐾 Dostunuzun bir belirtisi veya acil şüphesi mi var? Bana hemen yazabilir veya aşağıdaki hızlı butonlardan seçebilirsiniz.`,
      timestamp: 'Şimdi'
    }
  ]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim().toLowerCase();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: textToSend || input,
      timestamp: 'Şimdi'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Clinical matching logic
    setTimeout(() => {
      let matchedKey = '';
      if (query.includes('çikolata') || query.includes('cikolata') || query.includes('zehir') || query.includes('ilaç')) {
        matchedKey = 'cikolata';
      } else if (query.includes('kus') || query.includes('karın') || query.includes('şişkin')) {
        matchedKey = 'kusma';
      } else if (query.includes('düş') || query.includes('balkon') || query.includes('pencere') || query.includes('kaza')) {
        matchedKey = 'dusme';
      } else if (query.includes('kene') || query.includes('pire') || query.includes('parazit')) {
        matchedKey = 'kene';
      } else if (query.includes('aşı') || query.includes('karma') || query.includes('kuduz')) {
        matchedKey = 'asi';
      } else if (query.includes('iştah') || query.includes('yemiyor') || query.includes('halsiz')) {
        matchedKey = 'istahsizlik';
      }

      if (matchedKey && KNOWLEDGE_BASE[matchedKey]) {
        const item = KNOWLEDGE_BASE[matchedKey];
        const botReply: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: 'bot',
          text: item.reply,
          severity: item.severity,
          actionUrl: item.actionType === 'call' ? `tel:${clinic.emergencyPhone}` : `https://wa.me/${clinic.whatsappNumber}`,
          actionText: item.actionType === 'call' ? `7/24 Acil Nöbetçiyi Ara (${clinic.emergencyPhone})` : 'Hekime WhatsApp’tan Yaz',
          timestamp: 'Şimdi'
        };
        setMessages(prev => [...prev, botReply]);
      } else {
        const genericReply: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          sender: 'bot',
          text: `Belirttiğiniz şikayet hakkında hekimimizin doğrudan muayene yapması en sağlıklısı olacaktır. ${clinic.name} hekimlerimize anında WhatsApp üzerinden sorunuzu iletebilirsiniz.`,
          severity: 'moderate',
          actionUrl: `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(`Merhaba ${clinic.name}, dostum hakkında danışmak istiyorum: ${query}`)}`,
          actionText: 'WhatsApp ile Hekime İlet',
          timestamp: 'Şimdi'
        };
        setMessages(prev => [...prev, genericReply]);
      }
    }, 400);
  };

  const QUICK_PROMPTS = [
    'Kedim çikolata yedi 🍫',
    'Köpeğim sürekli kusuyor ⚠️',
    'Balkondan düştü 🚨',
    'Üzerinde kene gördüm 🕷️',
    'Aşı hazırlığı nasıl yapılır? 💉'
  ];

  return (
    <>
      {/* Floating AI Button */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="group flex items-center gap-2.5 p-3.5 sm:px-5 sm:py-3.5 rounded-full bg-slate-900 text-white shadow-2xl hover:bg-slate-800 transition-all duration-300 border-2 border-emerald-400 active:scale-95"
            title="7/24 Triaj Asistanı"
          >
            <div className="relative">
              <Bot className="w-6 h-6 text-emerald-400 group-hover:rotate-12 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
            </div>
            <span className="hidden sm:inline font-bold text-xs">
              Veteriner Triaj Asistanı
            </span>
          </button>
        )}
      </div>

      {/* Chat Box Modal */}
      {isOpen && (
        <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 w-[92vw] sm:w-[400px] h-[580px] max-h-[85vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          
          {/* Header */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-black text-sm">Pati Triaj Asistanı</h4>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full">
                    AI Destekli
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">{clinic.name}</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-[88%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white font-medium rounded-br-none shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Action Link inside bot message if critical */}
                  {msg.actionUrl && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100">
                      <a
                        href={msg.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-black text-xs text-white shadow transition ${
                          msg.severity === 'critical'
                            ? 'bg-rose-600 hover:bg-rose-700 animate-pulse'
                            : 'bg-emerald-600 hover:bg-emerald-700'
                        }`}
                      >
                        {msg.severity === 'critical' ? <ShieldAlert className="w-3.5 h-3.5" /> : <MessageSquare className="w-3.5 h-3.5" />}
                        <span>{msg.actionText}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="p-2 border-t border-slate-100 bg-white flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar">
            {QUICK_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold whitespace-nowrap transition"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Belirti veya sorunuzu yazın..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 text-xs rounded-xl border border-slate-200 px-3 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
