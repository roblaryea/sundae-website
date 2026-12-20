import type { WebsiteLocale } from '@/lib/i18n';

// Three service notes, followed by the accessible motion controls.
type Notes = readonly [string, string, string, string, string];

export const shiftCopy: Record<WebsiteLocale, Notes> = {
  en: ['Section 3 is 18 minutes behind.', 'Maya takes two tables from Section 3.', 'The delay is down to 6 minutes.', 'Pause', 'Play'],
  ar: ['تأخر القسم ٣ بمقدار ١٨ دقيقة.', 'تتولى مايا طاولتين من القسم ٣.', 'انخفض التأخير إلى ٦ دقائق.', 'إيقاف مؤقت', 'تشغيل'],
  fr: ['Le secteur 3 a 18 minutes de retard.', 'Maya reprend deux tables du secteur 3.', 'Le retard est ramené à 6 minutes.', 'Pause', 'Lire'],
  es: ['La zona 3 lleva 18 minutos de retraso.', 'Maya se encarga de dos mesas de la zona 3.', 'El retraso se reduce a 6 minutos.', 'Pausar', 'Reproducir'],
  de: ['Bereich 3 liegt 18 Minuten zurück.', 'Maya übernimmt zwei Tische aus Bereich 3.', 'Die Verzögerung sinkt auf 6 Minuten.', 'Pause', 'Abspielen'],
  nl: ['Wijk 3 loopt 18 minuten achter.', 'Maya neemt twee tafels over van wijk 3.', 'De achterstand daalt tot 6 minuten.', 'Pauzeren', 'Afspelen'],
  pt: ['A secção 3 está 18 minutos atrasada.', 'Maya assume duas mesas da secção 3.', 'O atraso baixa para 6 minutos.', 'Pausar', 'Reproduzir'],
  it: ['La zona 3 ha 18 minuti di ritardo.', 'Maya prende in carico due tavoli della zona 3.', 'Il ritardo scende a 6 minuti.', 'Pausa', 'Riproduci'],
  pl: ['Sektor 3 ma 18 minut opóźnienia.', 'Maya przejmuje dwa stoliki z sektora 3.', 'Opóźnienie spada do 6 minut.', 'Wstrzymaj', 'Odtwórz'],
  ro: ['Zona 3 are o întârziere de 18 minute.', 'Maya preia două mese din zona 3.', 'Întârzierea scade la 6 minute.', 'Pauză', 'Redare'],
  sv: ['Sektion 3 ligger 18 minuter efter.', 'Maya tar över två bord från sektion 3.', 'Förseningen minskar till 6 minuter.', 'Pausa', 'Spela upp'],
  tr: ['3. bölüm 18 dakika geride.', 'Maya 3. bölümden iki masa devralıyor.', 'Gecikme 6 dakikaya düşüyor.', 'Duraklat', 'Oynat'],
  id: ['Area 3 terlambat 18 menit.', 'Maya mengambil alih dua meja di area 3.', 'Keterlambatan turun menjadi 6 menit.', 'Jeda', 'Putar'],
  ms: ['Bahagian 3 lewat 18 minit.', 'Maya mengambil alih dua meja di bahagian 3.', 'Kelewatan turun kepada 6 minit.', 'Jeda', 'Main'],
  vi: ['Khu 3 đang chậm 18 phút.', 'Maya tiếp quản hai bàn ở khu 3.', 'Thời gian trễ giảm còn 6 phút.', 'Tạm dừng', 'Phát'],
  hi: ['सेक्शन 3 में 18 मिनट की देरी है।', 'माया सेक्शन 3 की दो टेबल संभालती हैं।', 'अब देरी सिर्फ़ 6 मिनट है।', 'रोकें', 'चलाएँ'],
  ur: ['سیکشن 3 میں 18 منٹ کی تاخیر ہے۔', 'مایا سیکشن 3 کی دو میزیں سنبھالتی ہیں۔', 'تاخیر کم ہو کر 6 منٹ رہ گئی۔', 'روکیں', 'چلائیں'],
  bn: ['৩ নম্বর সেকশনে ১৮ মিনিট দেরি হচ্ছে।', 'মায়া ৩ নম্বর সেকশনের দুটি টেবিলের দায়িত্ব নেন।', 'দেরি কমে ৬ মিনিট হয়েছে।', 'থামান', 'চালান'],
  th: ['โซน 3 ล่าช้า 18 นาที', 'มายารับดูแลสองโต๊ะจากโซน 3', 'เวลาล่าช้าลดเหลือ 6 นาที', 'หยุดชั่วคราว', 'เล่น'],
  'zh-Hans': ['3 区的服务慢了 18 分钟。', '玛雅接手了 3 区的两桌客人。', '延迟时间缩短至 6 分钟。', '暂停', '播放'],
  ja: ['エリア3では18分の遅れが発生。', 'マヤがエリア3の2卓を引き継ぎます。', '遅れは6分に短縮しました。', '一時停止', '再生'],
  ko: ['3구역 서비스가 18분 지연됐습니다.', '마야가 3구역의 테이블 두 개를 맡습니다.', '지연 시간이 6분으로 줄었습니다.', '일시 정지', '재생'],
};
