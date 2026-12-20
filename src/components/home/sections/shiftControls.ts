import type { WebsiteLocale } from '@/lib/i18n'

type Controls = [gap: string, response: string, review: string, play: string, pause: string, replay: string]

export const shiftControls: Record<WebsiteLocale, Controls> = {
  en: ['Sales gap', 'Manager response', 'Closing review', 'Play', 'Pause', 'Replay'],
  ar: ['فجوة المبيعات', 'استجابة المدير', 'مراجعة الإغلاق', 'تشغيل', 'إيقاف مؤقت', 'إعادة التشغيل'],
  fr: ['Écart des ventes', 'Réponse du responsable', 'Bilan de clôture', 'Lire', 'Pause', 'Rejouer'],
  es: ['Brecha de ventas', 'Respuesta del gerente', 'Revisión del cierre', 'Reproducir', 'Pausar', 'Repetir'],
  de: ['Umsatzlücke', 'Reaktion der Leitung', 'Abschlussprüfung', 'Abspielen', 'Pause', 'Wiederholen'],
  nl: ['Omzetverschil', 'Reactie manager', 'Eindcontrole', 'Afspelen', 'Pauzeren', 'Herhalen'],
  pt: ['Diferença nas vendas', 'Resposta do gerente', 'Revisão do fecho', 'Reproduzir', 'Pausar', 'Repetir'],
  hi: ['बिक्री में अंतर', 'प्रबंधक की प्रतिक्रिया', 'अंतिम समीक्षा', 'चलाएँ', 'रोकें', 'फिर चलाएँ'],
  ur: ['فروخت میں فرق', 'مینیجر کا ردعمل', 'اختتامی جائزہ', 'چلائیں', 'روکیں', 'دوبارہ چلائیں'],
  it: ['Scarto vendite', 'Intervento del responsabile', 'Verifica finale', 'Riproduci', 'Pausa', 'Ripeti'],
  pl: ['Luka sprzedaży', 'Reakcja kierownika', 'Ocena końcowa', 'Odtwórz', 'Wstrzymaj', 'Powtórz'],
  tr: ['Satış farkı', 'Yönetici yanıtı', 'Kapanış kontrolü', 'Oynat', 'Duraklat', 'Tekrar oynat'],
  'zh-Hans': ['销售差距', '经理应对', '收班复盘', '播放', '暂停', '重播'],
  ja: ['売上の差', '店長の対応', '閉店時の確認', '再生', '一時停止', '再度再生'],
  ko: ['매출 격차', '관리자 대응', '마감 검토', '재생', '일시 정지', '다시 재생'],
  id: ['Selisih penjualan', 'Tanggapan manajer', 'Tinjauan penutupan', 'Putar', 'Jeda', 'Putar ulang'],
  vi: ['Chênh lệch doanh số', 'Phản hồi của quản lý', 'Đánh giá cuối ca', 'Phát', 'Tạm dừng', 'Phát lại'],
  ro: ['Diferența de vânzări', 'Răspunsul managerului', 'Analiza de închidere', 'Redare', 'Pauză', 'Reluare'],
  sv: ['Försäljningsgap', 'Chefens åtgärd', 'Slutkontroll', 'Spela', 'Pausa', 'Spela igen'],
  bn: ['বিক্রির ঘাটতি', 'ম্যানেজারের পদক্ষেপ', 'সমাপনী পর্যালোচনা', 'চালান', 'বিরতি', 'আবার চালান'],
  th: ['ยอดขายที่ขาด', 'การตอบสนองของผู้จัดการ', 'ตรวจสอบปิดกะ', 'เล่น', 'หยุดชั่วคราว', 'เล่นซ้ำ'],
  ms: ['Jurang jualan', 'Respons pengurus', 'Semakan penutup', 'Main', 'Jeda', 'Main semula'],
}
