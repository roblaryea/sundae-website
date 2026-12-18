import type { WebsiteLocale } from '@/lib/i18n';

// The same shift as DinnerPlan. Keep the decision and follow-up clear even
// without interacting with the English-language sample interface.
type DinnerStory = [question: string, core: string, crew: string, together: string];

export const dinnerStory = {
  en: [
    'Why are guests waiting when tables are free?',
    'It’s Friday night. Noor sees that 88 guests have been seated against a plan of 100.',
    'Four of five servers are on the floor. Noor finds a colleague who can cover the last seating.',
    'Noor updates the shift, then checks the next hour’s numbers to see whether the gap has narrowed.',
  ],
  ar: [
    'لماذا ينتظر الضيوف رغم وجود طاولات شاغرة؟',
    'مساء الجمعة، تلاحظ نور أن 88 ضيفًا جلسوا إلى الطاولات من أصل 100 كان متوقعًا استقبالهم.',
    'يعمل أربعة من أصل خمسة نوادل. تجد نور زميلًا متاحًا لتغطية الفترة الأخيرة من العشاء.',
    'تحدّث نور جدول الوردية، ثم تراجع أرقام الساعة التالية لترى إن كان الفارق قد تقلّص.',
  ],
  fr: [
    'Pourquoi les clients attendent-ils alors que des tables sont libres ?',
    'Vendredi soir, Noor constate que 88 clients sont installés sur les 100 prévus.',
    'Quatre serveurs sur cinq sont en salle. Noor trouve un collègue disponible pour le dernier service.',
    'Noor met à jour le planning, puis vérifie les chiffres de l’heure suivante pour voir si l’écart se réduit.',
  ],
  es: [
    '¿Por qué esperan los clientes si hay mesas libres?',
    'Es viernes por la noche. Noor ve que se han sentado 88 de los 100 comensales previstos.',
    'Hay cuatro de los cinco camareros en sala. Noor encuentra a alguien que puede cubrir el último turno de cena.',
    'Noor actualiza el turno y revisa las cifras de la hora siguiente para ver si se ha reducido la diferencia.',
  ],
  de: [
    'Warum warten Gäste, obwohl Tische frei sind?',
    'Am Freitagabend sieht Noor, dass erst 88 der 100 erwarteten Gäste Platz genommen haben.',
    'Vier von fünf Servicekräften sind im Einsatz. Noor findet Verstärkung für die letzte Tischbelegung.',
    'Noor passt den Dienstplan an und prüft eine Stunde später, ob der Abstand zum Plan kleiner geworden ist.',
  ],
  nl: [
    'Waarom wachten gasten terwijl er tafels vrij zijn?',
    'Het is vrijdagavond. Noor ziet dat 88 van de 100 verwachte gasten aan tafel zitten.',
    'Vier van de vijf medewerkers staan in de bediening. Noor vindt een collega die de laatste ronde kan bijspringen.',
    'Noor past het rooster aan en kijkt een uur later of het verschil met de planning kleiner is geworden.',
  ],
  pt: [
    'Por que os clientes esperam se há mesas livres?',
    'É sexta-feira à noite. Noor vê que 88 dos 100 clientes previstos já estão à mesa.',
    'Quatro dos cinco garçons estão no salão. Noor encontra um colega disponível para o último horário do jantar.',
    'Noor atualiza a escala e confere os números da hora seguinte para ver se a diferença diminuiu.',
  ],
  hi: [
    'मेज़ें खाली हैं, फिर भी मेहमान इंतज़ार क्यों कर रहे हैं?',
    'शुक्रवार की शाम है। नूर देखती हैं कि अब तक 100 की जगह 88 मेहमानों को बैठाया गया है।',
    'पाँच में से चार वेटर काम पर हैं। नूर को एक साथी मिल जाता है जो रात के खाने के आखिरी दौर में मदद कर सकता है।',
    'नूर शिफ़्ट का शेड्यूल बदलती हैं और अगले घंटे के आँकड़े देखकर जाँचती हैं कि अंतर कम हुआ या नहीं।',
  ],
  ur: [
    'میزیں خالی ہیں تو مہمان انتظار کیوں کر رہے ہیں؟',
    'جمعے کی شام ہے۔ نور دیکھتی ہیں کہ اب تک 100 کے بجائے 88 مہمانوں کو بٹھایا گیا ہے۔',
    'پانچ میں سے چار ویٹر کام پر ہیں۔ نور کو ایک ساتھی مل جاتا ہے جو رات کے کھانے کے آخری دور میں مدد کر سکتا ہے۔',
    'نور شفٹ کا شیڈول بدلتی ہیں اور اگلے گھنٹے کے اعداد و شمار دیکھ کر جانچتی ہیں کہ فرق کم ہوا یا نہیں۔',
  ],
  it: [
    'Perché i clienti aspettano se ci sono tavoli liberi?',
    'È venerdì sera. Noor vede che si sono accomodati 88 dei 100 clienti previsti.',
    'In sala ci sono quattro camerieri su cinque. Noor trova un collega disponibile per l’ultimo turno della cena.',
    'Noor aggiorna il turno e controlla i numeri dell’ora successiva per vedere se il divario si è ridotto.',
  ],
  pl: [
    'Dlaczego goście czekają, skoro są wolne stoliki?',
    'Jest piątkowy wieczór. Noor widzi, że przy stolikach siedzi 88 ze 100 oczekiwanych gości.',
    'Na sali pracuje czworo z pięciorga kelnerów. Noor znajduje osobę, która może pomóc przy ostatnich rezerwacjach.',
    'Noor aktualizuje grafik i sprawdza dane z kolejnej godziny, aby zobaczyć, czy różnica się zmniejszyła.',
  ],
  tr: [
    'Boş masalar varken misafirler neden bekliyor?',
    'Cuma akşamı Noor, beklenen 100 misafirden 88’inin masaya oturduğunu görüyor.',
    'Beş garsondan dördü salonda. Noor, son serviste yardımcı olabilecek bir ekip arkadaşı buluyor.',
    'Noor vardiyayı güncelliyor ve farkın azalıp azalmadığını görmek için sonraki saatin verilerini inceliyor.',
  ],
  'zh-Hans': [
    '明明有空桌，客人为什么还在等位？',
    '周五晚上，Noor 发现原计划接待 100 位客人，实际只有 88 位入座。',
    '五名服务员中只有四人在岗。Noor 找到了一名能在最后一轮晚餐时帮忙的同事。',
    'Noor 更新排班，再查看接下来一小时的数据，确认与计划的差距是否缩小。',
  ],
  ja: [
    '空席があるのに、なぜお客様をお待たせしているのでしょうか？',
    '金曜の夜、Noor は予定の100名に対し、着席したお客様が88名だと気づきます。',
    'ホールにいるのはスタッフ5人のうち4人。Noor は最後の入店時間帯に応援に入れる同僚を見つけます。',
    'Noor はシフトを更新し、その後1時間の数字を見て、予定との差が縮まったかを確認します。',
  ],
  ko: [
    '빈 테이블이 있는데 손님들은 왜 기다릴까요?',
    '금요일 저녁, Noor는 예상 인원 100명 중 88명만 자리에 앉은 것을 확인합니다.',
    '홀 직원 5명 중 4명이 근무 중입니다. Noor는 저녁 마지막 입장 시간에 도와줄 동료를 찾습니다.',
    'Noor는 근무표를 수정한 뒤 다음 한 시간의 수치를 살펴보고 목표와의 차이가 줄었는지 확인합니다.',
  ],
  id: [
    'Mengapa tamu menunggu padahal ada meja kosong?',
    'Jumat malam, Noor melihat baru 88 dari 100 tamu yang diperkirakan sudah duduk.',
    'Empat dari lima pramusaji sedang bertugas. Noor menemukan rekan yang bisa membantu pada sesi makan malam terakhir.',
    'Noor memperbarui jadwal dan memeriksa angka satu jam berikutnya untuk melihat apakah selisihnya mengecil.',
  ],
  vi: [
    'Vì sao khách phải đợi khi vẫn còn bàn trống?',
    'Tối thứ Sáu, Noor thấy mới có 88 khách vào bàn so với dự kiến là 100.',
    'Chỉ có bốn trong năm nhân viên phục vụ đang làm việc. Noor tìm được một đồng nghiệp có thể hỗ trợ lượt khách cuối.',
    'Noor cập nhật lịch làm việc rồi xem số liệu của giờ tiếp theo để kiểm tra xem chênh lệch có giảm không.',
  ],
  ro: [
    'De ce așteaptă clienții când sunt mese libere?',
    'Este vineri seara. Noor vede că s-au așezat la masă 88 dintre cei 100 de clienți așteptați.',
    'Patru din cei cinci ospătari sunt în sală. Noor găsește un coleg disponibil pentru ultima serie de clienți.',
    'Noor actualizează programul și verifică cifrele din ora următoare pentru a vedea dacă diferența s-a redus.',
  ],
  sv: [
    'Varför väntar gästerna när det finns lediga bord?',
    'Det är fredag kväll. Noor ser att 88 av 100 väntade gäster har fått plats vid borden.',
    'Fyra av fem i serveringen är på plats. Noor hittar en kollega som kan hjälpa till under sista sittningen.',
    'Noor uppdaterar schemat och granskar siffrorna för nästa timme för att se om skillnaden har minskat.',
  ],
  bn: [
    'টেবিল খালি থাকলেও অতিথিরা অপেক্ষা করছেন কেন?',
    'শুক্রবার সন্ধ্যায় নূর দেখেন, পরিকল্পনা অনুযায়ী ১০০ জনের বদলে ৮৮ জন অতিথিকে বসানো হয়েছে।',
    'পাঁচজনের মধ্যে চারজন পরিবেশন করছেন। নূর এমন একজন সহকর্মীকে খুঁজে পান যিনি রাতের শেষ দফায় সাহায্য করতে পারবেন।',
    'নূর শিফটের সময়সূচি বদলান এবং পরের ঘণ্টার হিসাব দেখে যাচাই করেন ব্যবধান কমেছে কি না।',
  ],
  th: [
    'ทำไมลูกค้าต้องรอทั้งที่มีโต๊ะว่าง?',
    'เย็นวันศุกร์ นูร์เห็นว่ามีลูกค้าได้นั่งโต๊ะแล้ว 88 คน จากที่วางแผนไว้ 100 คน',
    'มีพนักงานเสิร์ฟอยู่ 4 จาก 5 คน นูร์หาเพื่อนร่วมงานที่มาช่วยเสิร์ฟมื้อค่ำรอบสุดท้ายได้',
    'นูร์ปรับตารางกะแล้วตรวจดูตัวเลขในชั่วโมงถัดไปว่าส่วนต่างลดลงหรือไม่',
  ],
  ms: [
    'Mengapa tetamu menunggu sedangkan ada meja kosong?',
    'Pada malam Jumaat, Noor melihat hanya 88 daripada 100 tetamu yang dijangka sudah duduk.',
    'Empat daripada lima pelayan sedang bertugas. Noor menemui rakan yang boleh membantu pada sesi makan malam terakhir.',
    'Noor mengemas kini jadual syif dan menyemak angka sejam berikutnya untuk melihat sama ada jurang itu mengecil.',
  ],
} satisfies Record<WebsiteLocale, DinnerStory>;
