import type { WebsiteLocale } from '@/lib/i18n'

type PulseIntro = readonly [title: string, summary: string, comparison: string]
export const pulseOpening: Record<WebsiteLocale, PulseIntro> = {
  en: ['Catch a sales dip early.', 'See how sales compare with the plan, make a call and check the result before the shift ends.', 'Explore another shift with and without a manager’s response'],
  ar: ['اكتشف تراجع المبيعات مبكرًا.', 'قارن المبيعات بالخطة واتخذ قرارًا وراجع النتيجة قبل نهاية الوردية.', 'قارن وردية أخرى بتدخل المدير ومن دونه'],
  fr: ['Repérez vite une baisse des ventes.', 'Comparez les ventes aux prévisions, agissez et vérifiez le résultat avant la fin du service.', 'Comparer un autre service avec et sans intervention du responsable'],
  es: ['Detecta pronto una caída en las ventas.', 'Compara las ventas con el plan, toma una decisión y revisa el resultado antes de acabar el turno.', 'Compara otro turno con y sin intervención del gerente'],
  de: ['Umsatzrückgänge früh erkennen.', 'Vergleichen Sie den Umsatz mit dem Plan, entscheiden Sie und prüfen Sie das Ergebnis noch in derselben Schicht.', 'Eine weitere Schicht mit und ohne Eingreifen der Leitung vergleichen'],
  nl: ['Signaleer een omzetdip op tijd.', 'Vergelijk de omzet met het plan, neem een besluit en bekijk het resultaat voor het einde van de dienst.', 'Vergelijk een andere dienst met en zonder ingrijpen van de manager'],
  pt: ['Detete uma quebra nas vendas a tempo.', 'Compare as vendas com o plano, decida e verifique o resultado antes do fim do turno.', 'Compare outro turno com e sem intervenção do gerente'],
  it: ['Individua subito un calo delle vendite.', 'Confronta le vendite con il piano, decidi e verifica il risultato prima della fine del turno.', 'Confronta un altro turno con e senza intervento del responsabile'],
  pl: ['Zauważ spadek sprzedaży na czas.', 'Porównaj sprzedaż z planem, podejmij decyzję i sprawdź wynik przed końcem zmiany.', 'Porównaj inną zmianę z interwencją kierownika i bez niej'],
  ro: ['Observă din timp scăderea vânzărilor.', 'Compară vânzările cu planul, ia o decizie și verifică rezultatul înainte de finalul turei.', 'Compară o altă tură cu și fără intervenția managerului'],
  sv: ['Upptäck en försäljningssvacka i tid.', 'Jämför försäljningen med planen, fatta ett beslut och kontrollera resultatet innan passet är slut.', 'Jämför ett annat pass med och utan chefens insats'],
  tr: ['Satıştaki düşüşü erken fark edin.', 'Satışları planla karşılaştırın, karar verin ve vardiya bitmeden sonucu kontrol edin.', 'Başka bir vardiyada yöneticinin müdahale ettiği ve etmediği durumları karşılaştırın'],
  'zh-Hans': ['及早发现销售下滑。', '对照计划查看销售情况，做出决定，并在当班结束前检查结果。', '查看另一个班次，对比经理介入与不介入的结果'],
  ja: ['売上の落ち込みを早めに把握。', '売上と計画を比較して対応を決め、シフトが終わる前に結果を確認できます。', '別のシフトで店長が対応した場合としなかった場合を比較'],
  ko: ['매출 하락을 일찍 파악하세요.', '매출을 계획과 비교해 대응을 결정하고 근무가 끝나기 전에 결과를 확인하세요.', '다른 근무조에서 관리자의 대응 여부에 따른 결과 비교'],
  id: ['Kenali penurunan penjualan sejak dini.', 'Bandingkan penjualan dengan rencana, ambil keputusan, lalu periksa hasilnya sebelum giliran kerja berakhir.', 'Bandingkan giliran kerja lain dengan dan tanpa tindakan manajer'],
  vi: ['Phát hiện sớm doanh số giảm.', 'So sánh doanh số với kế hoạch, đưa ra quyết định và xem kết quả trước khi hết ca.', 'So sánh một ca khác khi quản lý có và không can thiệp'],
  ms: ['Kesan kemerosotan jualan lebih awal.', 'Bandingkan jualan dengan rancangan, buat keputusan dan semak hasilnya sebelum syif tamat.', 'Bandingkan syif lain dengan dan tanpa tindakan pengurus'],
  th: ['รู้ทันยอดขายที่ลดลง', 'เทียบยอดขายกับแผน ตัดสินใจและตรวจสอบผลก่อนจบกะ', 'เปรียบเทียบอีกกะเมื่อผู้จัดการลงมือและไม่ลงมือแก้ไข'],
  hi: ['बिक्री में गिरावट जल्दी पहचानें।', 'बिक्री की तुलना योजना से करें, फ़ैसला लें और शिफ़्ट खत्म होने से पहले नतीजा देखें।', 'दूसरी शिफ़्ट में मैनेजर के कदम उठाने और न उठाने के नतीजे देखें'],
  ur: ['فروخت میں کمی بروقت دیکھیں۔', 'فروخت کا منصوبے سے موازنہ کریں، فیصلہ لیں اور شفٹ ختم ہونے سے پہلے نتیجہ دیکھیں۔', 'دوسری شفٹ میں مینیجر کی مداخلت اور اس کے بغیر نتائج کا موازنہ کریں'],
  bn: ['বিক্রি কমলে আগেই বুঝুন।', 'পরিকল্পনার সঙ্গে বিক্রি মিলিয়ে সিদ্ধান্ত নিন এবং শিফট শেষ হওয়ার আগেই ফল দেখুন।', 'অন্য শিফটে ম্যানেজার পদক্ষেপ নিলে ও না নিলে ফলাফল তুলনা করুন'],
}
