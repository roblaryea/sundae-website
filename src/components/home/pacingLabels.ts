import type { WebsiteLocale } from '@/lib/i18n'

type Labels = [sample: string, actual: string, expected: string, dayGoal: string, response: string, review: string]
export const pacingLabels: Record<WebsiteLocale, Labels> = {
  en: ['Sample shift', 'Sales so far', 'Expected by now', 'Daily goal', 'Check coverage in Crew before moving two tables.', 'Sales are closer to pace. Check the next seating.'],
  ar: ['وردية تجريبية', 'المبيعات حتى الآن', 'المتوقع حتى الآن', 'هدف اليوم', 'تحقق من التغطية في Crew قبل نقل طاولتين.', 'اقتربت المبيعات من المتوقع. راجع الفترة التالية.'],
  fr: ['Service simulé', 'Ventes à ce stade', 'Prévu à cette heure', 'Objectif du jour', 'Vérifiez les effectifs dans Crew avant de réaffecter deux tables.', 'Les ventes se rapprochent des prévisions. Vérifiez le service suivant.'],
  es: ['Turno de ejemplo', 'Ventas hasta ahora', 'Previsión a esta hora', 'Meta diaria', 'Consulta la cobertura en Crew antes de reasignar dos mesas.', 'Las ventas se acercan al ritmo previsto. Revisa el siguiente turno de mesas.'],
  de: ['Beispielschicht', 'Bisheriger Umsatz', 'Plan bis jetzt', 'Tagesziel', 'Vor der Übergabe von zwei Tischen die Besetzung in Crew prüfen.', 'Der Umsatz nähert sich dem Plan. Die nächste Belegung prüfen.'],
  nl: ['Voorbeelddienst', 'Omzet tot nu toe', 'Verwacht tot nu toe', 'Dagdoel', 'Controleer de bezetting in Crew voor je twee tafels overdraagt.', 'De omzet nadert de prognose. Controleer de volgende ronde.'],
  pt: ['Turno de exemplo', 'Vendas até agora', 'Previsto até agora', 'Meta diária', 'Verifique a equipa no Crew antes de transferir duas mesas.', 'As vendas aproximam-se da previsão. Verifique o próximo serviço.'],
  it: ['Turno di esempio', 'Vendite finora', 'Previsione a quest’ora', 'Obiettivo del giorno', 'Verifica la copertura in Crew prima di riassegnare due tavoli.', 'Le vendite si avvicinano alle previsioni. Verifica il prossimo turno.'],
  pl: ['Przykładowa zmiana', 'Sprzedaż do teraz', 'Plan do tej pory', 'Cel dzienny', 'Sprawdź obsadę w Crew przed przeniesieniem dwóch stolików.', 'Sprzedaż zbliża się do planu. Sprawdź kolejną turę.'],
  ro: ['Tură simulată', 'Vânzări până acum', 'Estimare până acum', 'Ținta zilnică', 'Verifică personalul în Crew înainte de a realoca două mese.', 'Vânzările se apropie de estimare. Verifică seria următoare.'],
  sv: ['Exempelpass', 'Försäljning hittills', 'Prognos hittills', 'Dagsmål', 'Kontrollera bemanningen i Crew innan två bord flyttas.', 'Försäljningen närmar sig planen. Följ upp nästa sittning.'],
  tr: ['Örnek vardiya', 'Şu ana kadarki satış', 'Şu ana kadarki plan', 'Günlük hedef', 'İki masayı devretmeden önce Crew’da personeli kontrol edin.', 'Satışlar plana yaklaşıyor. Sonraki oturumu kontrol edin.'],
  id: ['Contoh sif', 'Penjualan saat ini', 'Target saat ini', 'Target harian', 'Periksa petugas di Crew sebelum mengalihkan dua meja.', 'Penjualan mendekati target. Periksa sesi berikutnya.'],
  ms: ['Contoh syif', 'Jualan setakat ini', 'Jangkaan setakat ini', 'Sasaran harian', 'Semak kakitangan dalam Crew sebelum menyerahkan dua meja.', 'Jualan menghampiri sasaran. Semak sesi seterusnya.'],
  vi: ['Ca mẫu', 'Doanh thu hiện tại', 'Dự kiến đến hiện tại', 'Mục tiêu ngày', 'Kiểm tra nhân sự trên Crew trước khi giao lại hai bàn.', 'Doanh thu gần đạt dự kiến. Kiểm tra lượt khách tiếp theo.'],
  hi: ['नमूना शिफ़्ट', 'अब तक की बिक्री', 'अब तक अपेक्षित', 'दैनिक लक्ष्य', 'दो टेबल सौंपने से पहले Crew में स्टाफ़ की उपलब्धता देखें।', 'बिक्री अनुमान के करीब है। अगली बारी देखें।'],
  ur: ['نمونہ شفٹ', 'اب تک کی فروخت', 'اب تک متوقع', 'روزانہ کا ہدف', 'دو میزیں منتقل کرنے سے پہلے Crew میں عملے کی دستیابی دیکھیں۔', 'فروخت متوقع رفتار کے قریب ہے۔ اگلی باری دیکھیں۔'],
  bn: ['নমুনা শিফট', 'এখন পর্যন্ত বিক্রি', 'এখন পর্যন্ত প্রত্যাশিত', 'দৈনিক লক্ষ্য', 'দুটি টেবিল দেওয়ার আগে Crew-তে কর্মী আছে কি না দেখুন।', 'বিক্রি প্রত্যাশার কাছাকাছি। পরবর্তী পর্ব দেখুন।'],
  th: ['ตัวอย่างกะ', 'ยอดขายจนถึงตอนนี้', 'ยอดคาดการณ์ถึงตอนนี้', 'เป้ารายวัน', 'ตรวจสอบพนักงานใน Crew ก่อนโอนสองโต๊ะ', 'ยอดขายใกล้เคียงที่คาดไว้ ตรวจสอบรอบถัดไป'],
  'zh-Hans': ['模拟班次', '当前销售额', '当前预期', '当日目标', '重新分配两桌前，先在 Crew 中查看人员安排。', '销售额更接近预期。请留意下一轮入座情况。'],
  ja: ['シフト例', '現在の売上', '現時点の予測', '本日の目標', '2卓を引き継ぐ前に、Crew で人員配置を確認します。', '売上が予測に近づきました。次の入店状況を確認します。'],
  ko: ['근무 예시', '현재 매출', '현재 예상 매출', '일일 목표', '테이블 두 개를 넘기기 전에 Crew에서 인력 배치를 확인하세요.', '매출이 예상치에 가까워졌습니다. 다음 회차를 확인하세요.'],
}
