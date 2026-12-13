// Enflow tanıtım sitesi — TEK içerik kaynağı (TR + EN).
// Metni değiştirmek için SADECE bu dosyayı düzenle, sonra `node build.mjs` çalıştır.

export const content = {
  tr: {
    lang: 'tr',
    htmlLang: 'tr',
    meta: {
      title: 'Enflow — Süreçleriniz artık birbirini beklemesin',
      description:
        'Ziyaretten tahsilata kadar tüm B2B sürecinizi tek otomatik zincirde birleştiren kurumsal platform. Kopuk araçlar yok, kayıp bilgi yok. Enflow AI v3.0.0 ile bilgiye ekran ekran aramadan, soru sorarak ulaşın.',
    },
    nav: {
      brand: 'Enflow',
      links: [
        { href: '/#sorun', label: 'Sorun' },
        { href: '/#fark', label: 'Fark' },
        { href: '/#akis', label: 'Nasıl Çalışır' },
        { href: '/#deger', label: 'Değer' },
        { href: '/#enflow-ai', label: 'Enflow AI' },
        { href: '/#guven', label: 'Güven' },
        { href: '/ekran-turu/', label: 'Ekran Turu' },
        { href: '/analitik/', label: 'Analitik' },
        { href: '/sss/', label: 'SSS' },
        { href: '/dokumanlar/', label: 'Dökümanlar' },
      ],
      cta: 'Demo Talep Et',
      demoPreview: { href: 'https://enflow-mock-demo.vercel.app', label: 'İnteraktif Önizleme' },
      langSwitch: { href: '/en/', label: 'EN' },
      home: '/',
    },
    hero: {
      title: 'Süreçleriniz artık\nbirbirini beklemesin.',
      subtitle:
        'Ziyaretten tahsilata kadar tüm B2B sürecinizi tek zincirde otomatikleştiren platform. Bir adım biter, bir sonraki kendiliğinden açılır — hiçbir şey birimler arasında kaybolmaz.',
      ctaPrimary: 'Demo Talep Et',
      ctaSecondary: 'Nasıl çalıştığını gör',
      announce: {
        label: 'Yeni: Enflow AI v3.0.0.',
        text: 'Platformdaki bilgiye artık soru sorarak ulaşın. Yetkiler aynı, son karar insanda.',
        href: '#enflow-ai',
      },
      chain: ['Ziyaret', 'CRM', 'Presales', 'Teklif', 'Sözleşme', 'Proje', 'Satınalma', 'Finans'],
    },
    problem: {
      title: 'Büyüyen her şirket aynı noktada tıkanır.',
      subtitle:
        'Süreç sayısı arttıkça sorumluluk dağılır. Enflow olmadan çoğu şirket şunlardan en az üçünü yaşıyor:',
      items: [
        { icon: 'search', text: 'Satışın hangi aşamada olduğunu WhatsApp ve e-postadan takip ediyorsunuz.' },
        { icon: 'layers', text: 'Hangi teklif versiyonu güncel, kim onayladı — kimse emin değil.' },
        { icon: 'clock', text: 'Sözleşme imzalandı ama proje ekibi günler sonra haberdar oluyor.' },
        { icon: 'chart', text: 'Bir işin kâr mı zarar mı ettiğini ancak ay sonunda öğreniyorsunuz.' },
        { icon: 'alert', text: 'Bir onay nerede bekliyor, süreç nerede tıkandı — görünmüyor.' },
        { icon: 'chainbroken', text: 'Her birim ayrı bir araç kullanıyor; hiçbiri birbirini görmüyor.' },
      ],
    },
    diff: {
      title: 'Kopuk araçlar değil, tek bir zincir.',
      subtitle:
        'Piyasadaki çoğu çözüm satışta biter ya da genel amaçlı bir ERP\'yi size uydurmanızı bekler. Enflow, B2B\'nin gerçek yaşam döngüsü için baştan tasarlandı.',
      cards: [
        {
          oldLabel: 'Klasik yol',
          oldText: 'CRM burada, teklif Excel\'de, sözleşme e-postada, proje ayrı bir tabloda.',
          newLabel: 'Enflow',
          newText: 'Ziyaretten tahsilata tek zincir — her adım bir öncekinin verisiyle otomatik açılır.',
        },
        {
          oldLabel: 'Klasik yol',
          oldText: 'Bir aşama bitince bir sonraki kişiye hatırlatma göndermeniz, elle devretmeniz gerekir.',
          newLabel: 'Enflow',
          newText: 'Otomatik devir halkaları: ihale kazanılınca sözleşme, imza tamamlanınca proje, proje ilerleyince satınalma ve fatura kendiliğinden açılır.',
        },
        {
          oldLabel: 'Klasik yol',
          oldText: 'Genel amaçlı yazılımların onay akışı sizin organizasyon yapınıza uymaz, elle kurgulanır.',
          newLabel: 'Enflow',
          newText: 'Gerçek kurumsal onay hiyerarşisi kutudan çıkar — Finans, İGB, Genel Müdür, KSU gibi çok katmanlı onay swimlane\'leri hazır şablonla gelir.',
        },
        {
          oldLabel: 'Klasik yol',
          oldText: 'Kadro yetişmez, boş koltuklar süreci durdurur.',
          newLabel: 'Enflow',
          newText: 'Sanal agent\'lar boş koltuğu doldurur, öneri ve triyaj yapar — ama para ve hukuk kararı daima insanda kalır. Asla otonom değil.',
        },
      ],
    },
    specs: {
      title: 'Açık, Güçlü ve Çok Kiracılı Mimari.',
      subtitle: 'Enflow, kurumsal yük altında sıfır bağımlılık sürtünmesiyle çalışacak şekilde inşa edildi.',
      items: [
        { label: 'Frontend', value: 'React 19 · TypeScript 6 · Vite 8 Rolldown · Tailwind CSS v4' },
        { label: 'Backend & ORM', value: 'Express 5 · Prisma 7 · SQLite (Geliştirme) / PostgreSQL 14+ (Üretim)' },
        { label: 'Kurumsal Güvenlik', value: '1.000+ Otomatik Yetki Testi · Ed25519 İmzalı Lisanslama · bcryptjs & JWT' },
        { label: 'Sistem Kapsamı', value: '64 Veri Modeli · 36 API Alanı · 29 Kokpit Ekranı · 8 Sanal Agent' },
        { wide: true, label: 'Yapay Zeka Katmanı', value: '21 Salt Okunur Asistan Aracı · Yerel Model (Ollama, LM Studio, vLLM) · Kendi Anahtarınızla Bulut Sağlayıcı' },
      ],
    },
    flow: {
      title: 'Bir zincir, sekiz birim, tek kayıt.',
      subtitle: 'Her halka, elle takip etmeniz gerekmeyen otomatik bir devir ve denetim izi üretir.',
      steps: [
        { label: 'Ziyaret', desc: 'Saha ziyareti planlanır, GPS ve günlük rapor kaydedilir.', input: 'Müşteri adresi & ziyaret notu', output: 'Fırsat taslağı & saha tutanağı', role: 'Saha Satış' },
        { label: 'CRM & Pipeline', desc: 'Fırsat açılır, müşteri sağlık skoru ve bütçe takip edilir.', input: 'Müşteri bütçesi & karar vericiler', output: 'Presales görev ataması & hijyen skoru', role: 'Satış / CRM Agent' },
        { label: 'Presales & BoM', desc: 'Malzeme listesi (BoM) ve maliyet modeli hazırlanır.', input: 'Şartname & ürün gereksinimleri', output: 'Maliyet analizi & dip marj sınırı', role: 'Teknik Presales' },
        { label: 'Teklif & Müzakere', desc: 'Versiyonlu teklif PDF, marj korumalı pazarlık günlüğü.', input: 'Dinamik iskonto & ödeme vadesi', output: 'İmzalı teklif & revizyon kaydı', role: 'Satış Yönetimi' },
        { label: 'İhale & Sözleşme', desc: 'Evrak checklist\'i, YZ ile parça parça sözleşme ve şartname analizi, imza akışı.', input: 'KİK/şartname evrakı & teminat mektubu', output: 'Onaylı sözleşme kaydı & risk skoru', auto: true, role: 'Hukuk / Tender Agent (Danışman)' },
        { label: 'Proje Yürütme', desc: 'Milestone, WBS iş paketleri ve canlı karlılık grafiği.', input: 'Proje takvimi & teslim taşları', output: 'Canlı marj & satınalma talepleri', auto: true, role: 'Proje Ekibi / Project Agent' },
        { label: 'Satınalma & Stok', desc: 'Tedarikçi teklif kıyaslama, PO siparişi ve teslimat.', input: 'Onaylı malzeme talebi & teklifler', output: 'Satınalma siparişi (PO) & irsaliye', auto: true, role: 'Satınalma / Procurement Agent' },
        { label: 'Finans & Tahsilat', desc: 'e-Fatura, banka mutabakatı ve tahsilat kapanışı.', input: 'Tamamlanan milestone & teslim tutanağı', output: 'e-Fatura, KDV & nakit mutabakatı', auto: true, role: 'Finans / Finance Agent (Danışman)' },
      ],
      autoNote: 'auto = otomatik devir',
    },
    value: {
      title: 'Şirketinizin nabzını gerçek zamanlı tutun.',
      cards: [
        {
          icon: 'chart',
          title: 'Gerçek zamanlı karlılık',
          text: 'Planlanan, gerçekleşen ve tahmini marj her projede canlı hesaplanır — ay sonunu beklemezsiniz.',
        },
        {
          icon: 'filetext',
          title: 'Tam denetim izi',
          text: 'Kim, neyi, ne zaman değiştirdi — her mutasyon kayıt altında, sorumluluk her zaman net.',
        },
        {
          icon: 'alertcircle',
          title: 'Onay şeffaflığı',
          text: 'Bir onay nerede bekliyor, süreç nerede tıkandı — dashboard\'da anında görünür.',
        },
        {
          icon: 'bot',
          title: 'Sanal agent kapasitesi',
          text: '8 birimde boş koltuğu dolduran deterministik dijital işgücü — kapasite eksikliği artık süreci durdurmaz.',
        },
      ],
      cta: {
        text: '29 kokpit paneli · 43 analitik rapor · 37 süreç şeffaflığı özelliği — hepsi tek platformda.',
        buttonLabel: 'Tüm panoları incele',
        href: '/analitik/',
      },
    },
    ai: {
      title: 'Ekran ekran aramak yerine sorun.',
      subtitle:
        'Enflow AI v3.0.0, Enflow v2.5.0\'ın üzerine, değerlerini değiştirmeden eklenen bir yapay zeka katmanı. Asistan cevabını modelin hafızasından değil, o anki kayıtlardan ve yalnızca sizin ekranda görebildiğiniz veriden üretir.',
      demo: {
        question: 'Bu çeyreğin kârlılığı nasıl?',
        answer:
          'Hangi kırılımı görmek istersiniz: proje, müşteri ya da ürün grubu? Dönemi de netleştirelim: içinde bulunduğumuz çeyrek mi, geçen çeyrek mi?',
        userLabel: 'Kullanıcı',
        assistantLabel: 'Enflow AI',
        note: 'Belirsiz sorularda asistan önce ne kastedildiğini sorar. Örnek temsilîdir.',
      },
      cards: [
        {
          icon: 'layers',
          title: 'Tüm modülleri okur',
          text: '21 okuma aracıyla CRM\'den finansa, evraklardan denetim izine kadar; dashboard göstergeleri, kârlılık ve yönetim analizleri dahil.',
        },
        {
          icon: 'clock',
          title: 'Dönemi sorar, kaynağı söyler',
          text: 'Tarihe bağlı sorularda dönem verilmemişse sorar; cevabın hangi ekrandan geldiğini ve nasıl hesaplandığını belirtir.',
        },
        {
          icon: 'search',
          title: 'Ne kastedildiğini sorar',
          text: 'Belirsiz bir soruda tahmin yürütmez; önce hangi kırılımı ya da kaydı kastettiğinizi netleştirir.',
        },
        {
          icon: 'filetext',
          title: 'Uzun belgeleri parça parça analiz eder',
          text: 'Sözleşme ve şartnameler bölünür, her parça ayrı incelenir (yükümlülük, ceza, teminat, süre), sonuçlar birleştirilir; analiz arka planda sürer.',
        },
        {
          icon: 'checkcircle',
          title: 'Uydurmaz',
          text: 'Veri yoksa söyler; kayıtlara bakmadan cevap üretmeye kalkışırsa yeniden yönlendirilir.',
        },
        {
          icon: 'alertcircle',
          title: 'Sınırını açıkça belirtir',
          text: 'Pencerede her zaman görünen uyarı: asistan hata yapabilir, önemli kararlarda kaynak ekran kontrol edilmelidir.',
        },
      ],
      continuity:
        'Yapay zeka kapalıyken de Enflow çalışır. Tüm modüller, onay zincirleri ve raporlar YZ\'den bağımsızdır; yalnız asistan ve analiz özellikleri kullanılamaz hale gelir ve bunu açıkça bildirir.',
    },
    trust: {
      title: 'Otomasyon, kontrolü elinizden almaz.',
      subtitle:
        'Bir platforma tüm satış ve finans verinizi emanet ederken güven şart. Enflow\'da otomasyonun sınırları nettir.',
      items: [
        {
          icon: 'lock',
          title: 'Çok kiracılı izolasyon',
          text: 'Her şirketin verisi tam izole; kritik alanlar (IBAN, vergi no, API anahtarı) şirkete özel anahtarla şifrelenir.',
        },
        {
          icon: 'scale',
          title: 'Para & hukuk daima danışman',
          text: 'Finans ve hukuk agent\'ları asla otonom eylem almaz — yalnızca önerir, karar her zaman yetkili kişide kalır.',
        },
        {
          icon: 'checkcircle',
          title: 'Her adım izlenebilir',
          text: 'Aktör kim — insan mı, agent mı — her kayıtta açıkça etiketlenir; hiçbir işlem kaynağı belirsiz kalmaz.',
        },
        {
          icon: 'users',
          title: 'Asistanda ekranla birebir yetki',
          text: 'Asistan ekrandaki kapılardan geçer: ekranda göremediğinizi asistan da göstermez, API de vermez. Bin üzerinde otomatik yetki testi her değişiklikte çalışır.',
        },
        {
          icon: 'building',
          title: 'Veri şirketinizde kalabilir',
          text: 'Yerel modelle (Ollama, LM Studio, vLLM) veri şirket dışına çıkmaz; bulut tercih edilirse kendi anahtarınız kullanılır. Kayıt kimlikleri ve kişisel iletişim bilgileri modele gönderilmez.',
        },
        {
          icon: 'filetext',
          title: 'Asistan salt okunur',
          text: 'Kayıt oluşturamaz, değiştiremez, onaylayamaz. Her çalışması araç kullanımıyla denetim izine yazılır; mesaj içeriği saklanmaz.',
        },
      ],
    },
    audience: {
      title: 'Birden fazla birimin ortak bir süreçte buluşması gereken her kurum için.',
      cards: [
        { icon: 'building', title: 'KOBİ ve kurumlar', text: 'Satış, ihale, sözleşme, proje ve finansı tek platformda; Excel + e-posta dağınıklığına son.' },
        { icon: 'briefcase', title: 'Üst yönetim', text: 'Gerçek zamanlı yönetim raporları, birim metrikleri, darboğaz analizi ve karlılık paneli.' },
        { icon: 'users', title: 'Satış ekipleri', text: 'CRM, fırsat hijyeni, teklif versiyonlama ve canlı pazarlık.' },
        { icon: 'truck', title: 'Presales & satınalma', text: 'Malzeme listesi, maliyet analizi, tedarikçi kıyaslama ve teslimat takibi.' },
        { icon: 'gavel', title: 'Sözleşme & hukuk', text: 'Evrak/imza akışı, onay zincirleri ve doküman kodlama.' },
        { icon: 'filetext', title: 'Kamu ihalesi firmaları', text: 'İhale takibi, uygunluk checklist\'i ve teminat mektubu yönetimi.' },
        { icon: 'clock', title: 'Saha operasyonu & teknik servis', text: 'İş emri sevkiyatı, SLA takibi, ekip utilizasyonu ve müşteri memnuniyet puanı tek panelde.' },
      ],
    },
    documents: {
      title: 'Satış & Pazarlama Dokümanları',
      subtitle: 'Enflow\'ün imkan ve kabiliyetlerini karar vericiye anlatan sunum ve referans dokümanları burada yayınlanır.',
      emptyNote: 'Dokümanlar hazırlanıyor — hazır olduklarında bu sayfadan indirilebilecek.',
      backLabel: 'Ana sayfaya dön',
      soonLabel: 'Yakında',
      downloadLabel: 'İndir',
      items: [
        {
          title: 'Ürün Tanıtım Sunumu',
          description: 'Enflow\'ün uçtan uca akışını, temel farklarını ve karar vericiye sağladığı değeri özetleyen sunum.',
          format: 'PPT',
          status: 'soon',
        },
        {
          title: 'Enflow Genel Bakış',
          description: 'Karar vericiler için tek sayfalık ürün özeti — sorun, çözüm ve fark tek bakışta.',
          format: 'PDF',
          status: 'soon',
        },
        {
          title: 'Enflow AI v3.0.0 Whitepaper',
          description: 'Değerler, uçtan uca akış, modüller, Enflow AI Asistanı ile güvenlik ve veri egemenliği; 10 sayfada.',
          format: 'PDF',
          status: 'ready',
          href: '/docs/enflow-ai-whitepaper-v3.0.0.pdf',
        },
        {
          title: 'Enflow AI Kullanım Kılavuzu v3.0.0',
          description: 'Ekran ekran kullanım kılavuzu: 19 bölüm, 258 ekran görüntüsü; gösterge paneli, modüller, hesaplama mantığı ve modüller arası entegrasyon.',
          format: 'PDF',
          status: 'ready',
          href: '/docs/enflow-ai-kullanim-kilavuzu-v3.0.0.pdf',
        },
      ],
    },
    analytics: {
      title: 'KPI & Monitör Panelleri',
      subtitle:
        'Enflow\'da yönetime sunulan her kokpit kartı, analitik rapor ve süreç-şeffaflığı özelliği — tek sayfada, olduğu gibi.',
      backLabel: 'Ana sayfaya dön',
      categories: [
        {
          title: 'Yönetim Kokpiti',
          intro: 'Her rolün girişte gördüğü, role göre özelleştirilebilen ana panel — 26 KPI kartı + kritik uyarı şeridi.',
          items: [
            { name: 'Genel KPI Özeti', desc: 'Kazanım oranı, açık pipeline, kazanılan/kaybedilen fırsat sayısı tek bakışta.' },
            { name: 'Kritik Uyarılar Şeridi', desc: 'İhale, teminat, fatura, milestone, sözleşme ve hukuk vadelerini önem sırasına göre birleştirir.' },
            { name: 'Toplam Pipeline', desc: 'Aktif fırsatların toplam değeri, dışa aktarılabilir liste.' },
            { name: 'Kazanılan Değer', desc: 'Kazanılan fırsatların toplam değeri ve adedi.' },
            { name: 'Kaybedilen Değer', desc: 'Kaybedilen fırsatların toplam değeri ve adedi.' },
            { name: 'Ortalama Kazanma Olasılığı', desc: 'Aktif fırsatların ağırlıklı ortalama kapanma ihtimali.' },
            { name: 'Satış Boru Hattı Grafiği', desc: 'Fırsatların aşama bazlı dağılımı (pasta grafik).' },
            { name: 'Fırsatlarım', desc: 'Satış temsilcisinin kendi aktif fırsat listesi.' },
            { name: 'Bekleyen Maliyet Onayı', desc: 'Onay bekleyen teklif sayısı ve değeri.' },
            { name: 'Onay Zinciri Darboğazı', desc: 'Hangi rolde kaç onay bekliyor, en eski bekleyiş kaç gün.' },
            { name: 'İhale Vadeleri', desc: 'Son teslim tarihine göre sıralı aktif ihale listesi.' },
            { name: 'İhale Hattı', desc: 'Aktif / teklif verilen / kazanılan / kaybedilen ihale sayıları.' },
            { name: 'İştirak Edilmeyen İhaleler', desc: 'Yönetimin bilinçli vazgeçtiği ihalelerin kaydı — kazanım oranını bozmaz.' },
            { name: 'Süresi Yaklaşan Teminat', desc: '30 gün içinde süresi dolacak teminat mektupları.' },
            { name: 'Teminat Talepleri', desc: 'Henüz düzenlenmemiş teminat mektubu talepleri.' },
            { name: 'Finansman / Nakit Akış', desc: 'Para birimine göre toplam alacak ve gecikmiş tutar.' },
            { name: 'Fatura Vadeleri', desc: 'Vadesi gelen/geçen satış faturaları.' },
            { name: 'Devredilen BoM', desc: 'Presales\'ten satınalmaya devredilen malzeme listeleri.' },
            { name: 'Satınalma Talepleri', desc: 'Statüye göre gruplanmış satınalma talebi sayısı.' },
            { name: 'Aktif Projeler', desc: 'Aktif proje sayısı ve ortalama marj.' },
            { name: 'Yaklaşan Milestone\'lar', desc: '30 gün içinde tamamlanması gereken proje kilometre taşları.' },
            { name: 'Sözleşme Vadeleri', desc: 'Aktif sözleşme iş akışlarının son tarihleri.' },
            { name: 'Hukuk Dosyası Vadeleri', desc: 'Açık hukuk davalarının son tarihleri ve önceliği.' },
            { name: 'Öncelikli Riskler', desc: 'Olasılık × etki skoruna göre en kritik 5 kurumsal risk.' },
            { name: 'Sanal Agent Aktivitesi', desc: 'Bugünkü agent çalıştırmaları, alınan otonom eylemler, onay bekleyenler.' },
            { name: 'Ziyaret Performansı', desc: 'Planlanan/gerçekleşen ziyaret oranı, ziyaret→fırsat dönüşümü, temsilci bazlı KPI bonus puanı.' },
            { name: 'Görevlerim', desc: 'Kişisel bekleyen görev ve okunmamış bildirim sayısı.' },
            { name: 'Gelen Raporlar', desc: 'İncelemeyi bekleyen birim raporları.' },
            { name: 'Birim Rapor KPI\'ı', desc: 'Birim bazlı sunulan/onaylanan rapor sayısı grafiği.' },
          ],
        },
        {
          title: 'Büyüme Analitiği',
          intro: 'Satış, ihale, tedarik ve müşteri verisinden üretilen 17 derin analiz — pipeline sağlığından müşteri bağımlılık riskine.',
          items: [
            { name: 'Dönüşüm Hunisi (Funnel)', desc: 'Aşamadan aşamaya geçiş oranları, sızıntı noktalarını gösterir.' },
            { name: 'Kayıp Nedenleri', desc: 'Kaybedilen fırsatların sebep bazlı dağılımı.' },
            { name: 'İhale Kazanma Kırılımı', desc: 'İdareye ve yönteme göre kazanma oranı, ortalama teklif değeri.' },
            { name: 'BoM Maliyet Varyansı', desc: 'Teklif anındaki maliyet ile gerçekleşen satınalma maliyeti farkı.' },
            { name: 'Ağırlıklı Tahmin & Hedef Kapsama', desc: 'Olasılık-ağırlıklı pipeline\'ın satış hedefine oranı.' },
            { name: 'Bid/No-Bid Skorkartı', desc: 'İhale kararı öncesi 0-100 puanlı katıl/katılma önerisi.' },
            { name: 'Belge Portföyü', desc: 'Kurumsal evrak kategori dağılımı ve süresi dolan/dolacak evraklar.' },
            { name: 'Fiziksel Arşiv Analitiği', desc: 'Arşiv kutularının dağılımı, uzun süredir dışarıda olan kayıtlar.' },
            { name: 'Müşteri & Kamu Konsantrasyonu', desc: 'HHI endeksiyle ölçülen müşteri bağımlılık riski.' },
            { name: 'İş Sağlığı Skoru', desc: 'Satış, ihale, finans, müşteri ve uyum verisinden 0-100 kompozit skor.' },
            { name: 'Proje Sağlık Skoru', desc: 'Marj, takvim ve bütçe verisinden proje risk skoru.' },
            { name: 'Müşteri Sağlık Skoru', desc: 'Ödeme, kazanma oranı ve aktiviteye göre müşteri risk skoru.' },
            { name: 'DMO Analitik Özeti', desc: 'DMO kanalının ciro, net kâr, marj ve kârsız sipariş özeti.' },
            { name: 'Marka & Ürün Grubu Hacmi', desc: 'Markaya, ürün grubuna ve tedarikçiye göre iş hacmi (top 5, kırılımlı).' },
            { name: 'Birim Bütçe Absorpsiyonu', desc: 'Birim personel bütçesinin projelere dağılım oranı.' },
            { name: 'Alacak Yaşlandırma & DSO', desc: 'Vade kovalarına göre alacak dağılımı, ortalama tahsilat süresi.' },
            { name: 'İş Akışı Darboğazı', desc: 'Onay zincirinde hangi rolde ne kadar bekleme birikmiş.' },
          ],
        },
        {
          title: 'Yönetim Raporları',
          intro: '7 birimin kendi metrik panelleri, dönemsel karşılaştırma ve saha konsolidasyonu.',
          items: [
            { name: 'Genel Bakış Paneli', desc: 'Her birimin dönemsel öne çıkan 3 metriği ve grafikleri.' },
            { name: 'CRM/Satış Birim Metrikleri', desc: 'Açılan/kazanılan/kaybedilen fırsat, kazanım oranı, pipeline değeri.' },
            { name: 'Presales/Teknik Birim Metrikleri', desc: 'Teklif sayısı, durum dağılımı, devredilen BoM, ortalama marj.' },
            { name: 'Satınalma Birim Metrikleri', desc: 'Talep sayısı, PO değeri, teslimat sayısı, bekleyen onay.' },
            { name: 'Finans Birim Metrikleri', desc: 'Kesilen fatura, tahsilat, alacak, teminat durumu.' },
            { name: 'Hukuk Birim Metrikleri', desc: 'Açılan/kapanan/açık vaka, yüksek öncelik ve gecikme sayısı.' },
            { name: 'İhale/İYB Birim Metrikleri', desc: 'İhale sayısı, kazanma/kayıp, evrak tamamlanma oranı.' },
            { name: 'Proje Yönetimi Birim Metrikleri', desc: 'Aktif/tamamlanan proje, ilerleme, planlanan vs gerçekleşen marj.' },
            { name: 'Dönem Karşılaştırma (▲/▼)', desc: 'Her metrik bir önceki dönemle otomatik kıyaslanır.' },
            { name: 'Konsolidasyon Raporu', desc: 'Personel bazlı günlük rapor sayıları ve ziyaret plan-gerçekleşen mutabakatı.' },
            { name: 'Ziyaret-Fırsat KPI Skoru', desc: 'Temsilci bazlı ziyaret-eşleşme başarı puanı.' },
            { name: 'Rapor Onay Akışı', desc: 'Birim raporlarının taslak → sunuldu → incelendi takibi ve eskalasyonu.' },
          ],
        },
        {
          title: 'Karlılık ve Nakit Akışı',
          intro: 'Zamana duyarlı, tahakkuk ve nakit esaslı paralel kârlılık motoru — proje bazından yıllığa.',
          items: [
            { name: 'Zaman Dilimi Seçici', desc: 'Proje / aylık / çeyreklik / yıllık kırılımda kârlılık görünümü.' },
            { name: 'Planlanan / Gerçekleşen / EAC Marj', desc: 'Üç senaryonun yan yana karşılaştırması ve sapma yüzdesi.' },
            { name: 'Tahakkuk & Nakit Esaslı Paralel Raporlama', desc: 'Aynı veri iki farklı muhasebe mantığıyla, yan yana.' },
            { name: 'Konsolide Nakit Pozisyonu Grafiği', desc: 'Kümülatif nakit akışı; açık (deficit) dönemleri kırmızı bantla vurgular.' },
            { name: 'Hazine Katkısı Paneli', desc: 'Finansman maliyeti, fazla nakit getirisi ve net hazine katkısı.' },
            { name: 'Plan Sapması (Drift) Tablosu', desc: 'Aylık plan tahminlerinin zaman içinde nasıl kaydığı.' },
            { name: 'Finansal Enstrüman Senaryoları', desc: 'Faktoring, vadeli mevduat ve forward kur kilidi karşılaştırması.' },
            { name: 'İşletme Maliyeti Dahil/Hariç Görünüm', desc: 'Tam-yüklü marj ile katkı marjı arasında anlık geçiş.' },
          ],
        },
        {
          title: 'DMO Kanalı',
          intro: 'Devlet Malzeme Ofisi satış kanalının kendine özgü, risturn/komisyon-duyarlı kârlılık motoru.',
          items: [
            { name: 'DMO Zaman Dilimi Seçici', desc: 'Aylık / çeyreklik / yıllık / kurum bazlı kırılım.' },
            { name: 'Net Kâr', desc: 'Aktif DMO siparişlerinin risturn ve komisyon sonrası net kârı.' },
            { name: 'Net Marj %', desc: 'Dönem ve kurum bazlı net kârlılık oranı.' },
            { name: 'Kârsız Sipariş Sayısı', desc: 'Zarar eden sipariş adedi — erken uyarı sinyali.' },
            { name: 'Değerlendirmedeki Fırsatlar', desc: 'Henüz kesinleşmemiş DMO pipeline\'ının adedi ve değeri.' },
            { name: 'Dönem Tablosu & Grafiği', desc: 'Ciro, risturn, komisyon, net kâr kırılımlı yığılmalı (stacked) grafik.' },
          ],
        },
        {
          title: 'Süreç & Onay Şeffaflığı',
          intro: 'Bir onay nerede bekliyor, kim gecikmeye sebep oluyor — hepsi tek ekranda.',
          items: [
            { name: 'Bekleyen Onaylarım Paneli', desc: 'Role/birime düşen onayları fırsat/tutar bağlamıyla listeler.' },
            { name: 'Onay Zinciri Sıra Görünümü', desc: 'Finans → İGB → Üst Yönetim → KSU akışının tamamı tek bakışta.' },
            { name: 'Bekleyen İşlerim (Birleşik Kuyruk)', desc: 'Onay, teklif, teslimat ve görevleri tek deadline-sıralı listede birleştirir.' },
            { name: 'Onaylanan/Reddedilen Geçmişi', desc: 'Karara bağlanmış onayların kalıcı kaydı.' },
            { name: 'Onay Yetki Matrisi', desc: 'Rol ve tutar bazlı onay şablonu (DoA).' },
            { name: 'Boş Koltuk Otomatik Atlama', desc: 'Aktif kullanıcısı olmayan aşamaları otomatik atlar ya da sanal agent\'a devreder.' },
            { name: 'Vekalet / Delegasyon Görünürlüğü', desc: 'Onayların süreli ya da süresiz devri.' },
            { name: 'Çoklu Onaylayıcı ANY/ALL Çözümü', desc: 'Paralel aşamaların "herhangi biri" veya "hepsi" onaylamalı mantığı şeffaf.' },
            { name: 'Onay SLA & Otomatik Eskalasyon', desc: 'Süresi geçen onaylar otomatik olarak üst yönetime yükselir.' },
            { name: 'Görev SLA Eskalasyonu', desc: 'Süresi geçen görevler bir üst birim yöneticisine bildirilir.' },
          ],
        },
        {
          title: 'Denetim İzi',
          intro: 'Kim, neyi, ne zaman değiştirdi — sistemdeki her mutasyon kayıt altında.',
          items: [
            { name: 'Canlı Denetim İzi', desc: 'Her oluşturma/güncelleme/silme/onay/devir olayı zaman damgalı kayıt altında.' },
            { name: 'Varlık Tipi & Aksiyon Filtreleme', desc: '24 varlık tipine göre filtrelenebilir log akışı.' },
            { name: 'Detay Kaydı Görüntüleme', desc: 'Her log satırının ham değişiklik detayına inilebilir.' },
            { name: 'Otomatik Arşivleme', desc: '180 günden eski loglar sha256 mühürlü dosyaya arşivlenir.' },
            { name: 'İnsan/Agent Aktör Ayrımı', desc: 'Her kayıt hangi kişi ya da hangi sanal agent tarafından yapıldığını taşır.' },
            { name: 'Kalıcı Anlık Görüntü', desc: 'Kayıt silinse veya adı değişse bile denetim izi anlamını korur.' },
            { name: 'Agent Köken Rozeti', desc: '"Agent: X tarafından yapıldı" rozetine tıklanınca gerekçe ve itiraz/geri-alma kontrolü açılır.' },
          ],
        },
        {
          title: 'Kurumsal Yönetişim',
          intro: 'Ders, risk, KPI ve dış doküman kayıtları — özgün, tenant-yapılandırılabilir doküman numaralamasıyla.',
          items: [
            { name: 'Alınan Dersler Sicili', desc: 'Kategori, kök neden, aksiyon ve etki rozetiyle yapılandırılmış kayıt.' },
            { name: 'Risk & Fırsat Sicili', desc: 'Olasılık × etki skoruna göre renk kodlu 1-25 risk matrisi.' },
            { name: 'Kurumsal KPI Sicili', desc: 'Dönem hedef/gerçekleşen değer ve hedefe ulaşma göstergesi.' },
            { name: 'Dış Doküman Sicili', desc: 'Kaynak, versiyon ve durum bilgisiyle dış referans takibi.' },
            { name: 'Otomatik Doküman Numaralama', desc: 'Tenant\'a özgü, atomik sayaçlı doküman kodu her kayda otomatik iliştirilir.' },
          ],
        },
        {
          title: 'Sanal Agent İzlenebilirliği',
          intro: 'Boş koltuğu dolduran 8 sanal agent\'ın her kararı görünür, gerekçeli ve geri alınabilir.',
          items: [
            { name: 'Eklenti Kataloğu', desc: 'Her sanal agent için durum, lisans, danışman/otonom mod anahtarı.' },
            { name: 'Çalıştırma Geçmişi', desc: 'Her agent koşusunun hedefi, gerekçesi ve çıktısı kayıt altında.' },
            { name: 'Bekleyen Ratifikasyon Sayacı', desc: 'Onay bekleyen agent çıktıları tek bakışta.' },
            { name: 'Ratify / Reddet Kontrolü', desc: 'Devir alan kişi agent önerisini onaylar ya da reddeder.' },
            { name: 'Manuel Çalıştırma', desc: 'Bir agent istenildiğinde anlık tetiklenebilir.' },
            { name: 'Domain-Bazlı Gerekçe Üretimi', desc: 'Her agent önerisinin nedenini yönetime raporlar.' },
            { name: 'Otonom Eylem Güvenlik Kapısı', desc: 'Yalnızca geri-alınabilir işaretli eylemler otomatik çalışır, her biri ayrı denetim kaydı üretir.' },
          ],
        },
        {
          title: 'İş Akışı Tasarım Görünürlüğü',
          intro: 'Süreçlerin nasıl kurgulandığı ve gerçekte nasıl çalıştığı GM için tamamen şeffaf.',
          items: [
            { name: 'Süreç Tasarımcısı', desc: 'Her aşama için sorumlu birim, onay tipi ve vekil ataması görünür.' },
            { name: 'Çoklu Onaylayıcı / Paralel Aşama Görünürlüğü', desc: 'ANY/ALL modu ve onaylayıcı sayısı rozeti.' },
            { name: 'Skip-Logic Önizlemesi', desc: 'Bir aşama devre dışı bırakılırsa akışın nereye yönleneceği canlı gösterilir.' },
            { name: 'Devir Modalı', desc: 'Sonraki birime aktarımda eksik zorunluluk uyarısı.' },
            { name: 'Dijital Süreç İzleyici (Simülasyon)', desc: 'Gerçek iş akışının adım adım oynatılabilir görünümü.' },
            { name: 'Süreç Taksonomisi', desc: 'Hangi süreçlerin canlı modüllere bağlı olduğu şeffaf.' },
            { name: 'Özel Süreç Tanımlama', desc: 'Tenant kendi sürecini sıfırdan tanımlayabilir.' },
            { name: 'Varsayılan Şablon Yükleme', desc: '13 doğrulanmış süreç tek çağrıyla kurulur, sonuç raporu gösterilir.' },
          ],
        },
        {
          title: 'Profesyonel Hizmetler',
          intro: 'Kurulum, arıza ve bakım iş emirlerini sevkiyattan kapanışa yöneten saha operasyonu paneli.',
          items: [
            { name: 'İş Emri Yönetimi', desc: 'DRAFT → SCHEDULED → IN_PROGRESS → COMPLETED statü akışı; kapanışta müşteri imza/foto kanıtı zorunlu.' },
            { name: 'Haftalık Teknisyen Takvimi', desc: 'Saha ekibinin haftalık dağıtımı, ziyaret planı paternine benzer görünüm.' },
            { name: 'Dış Kaynak Mini-Onayı', desc: 'Malzeme/hizmet için hafif, tek-adımlı birim yöneticisi onayı.' },
            { name: 'SLA Takibi', desc: 'Sözleşme teslim tarihinden "kopyala" önerisi; aşımda kırmızı rozet.' },
            { name: 'Teknisyen Maliyeti', desc: 'Saatlik/günlük ücret — yalnız GM ve Profesyonel Hizmetler Müdürü görür.' },
            { name: 'Ekip Utilizasyonu Dashboard\'u', desc: 'Aylık dönem, %doluluk, SLA performansı ve işçilik maliyeti, bar grafikli.' },
            { name: 'Resmi Tatil Takvimi', desc: 'Tenant bazlı tatil listesi, kapasite hesabına otomatik dahil olur.' },
            { name: 'Müşteri Memnuniyet Puanı (CSAT)', desc: 'Kapanışta opsiyonel 1-5 yıldız; birim özetinde ortalama.' },
            { name: 'Kapasite-Farkındalıklı Dispatch', desc: 'Sevkiyat ekranında teknisyenin güncel açık iş sayısı önerisi.' },
            { name: 'Teknisyene Tam Bağlam', desc: 'Kaynak servis talebinin bildiren kişisi, iletişim bilgisi ve kanıtları + kendi saha ekleri tek ekranda.' },
          ],
        },
      ],
    },
    productTour: {
      title: 'Ekran Turu',
      subtitle:
        'Enflow her birimin işini nasıl gördüğünü tek zincirde birleştirir. Aşağıda birim birim çalışma esası ve o birimin gerçek ekranları.',
      backLabel: 'Ana sayfaya dön',
      pendingLabel: 'Ekran görüntüsü hazırlanıyor',
      note: 'Ekran görüntüleri Enflow demo ortamından alınır; tüm veriler temsilîdir, gerçek müşteri ya da ihale verisi içermez.',
      groups: [
        {
          unit: 'Yönetim',
          basis:
            'Genel Müdür ve üst yönetim sisteme girince role göre açılan kokpiti görür: tüm birimlerden gelen kritik vadeler önem sırasına dizili, altında role özel KPI kartları. Bir onayın zincirin neresinde beklediği tek ekranda.',
          shots: [
            { slot: '01-yonetim-kokpiti', title: 'Yönetim Kokpiti', caption: 'Kritik uyarı şeridi + kazanım oranı, açık pipeline, ihale/sözleşme/teminat vadeleri — hepsi canlı.' },
            { slot: '02-buyume-analitigi', title: 'Büyüme Analitiği', caption: 'Dönüşüm hunisi, kayıp nedenleri, iş/proje/müşteri sağlık skorları ve müşteri konsantrasyon riski.' },
            { slot: '04-karlilik', title: 'Karlılık ve Nakit Akışı', caption: 'Planlanan / gerçekleşen / EAC marj yan yana; tahakkuk ve nakit esaslı paralel raporlama, konsolide nakit pozisyonu.' },
          ],
        },
        {
          unit: 'Birim Raporları',
          basis:
            'Her birim kendi dönemsel metriklerini aynı şablonla raporlar. Sistem bir önceki dönemle otomatik kıyaslar (▲/▼) ve onay zincirinde en uzun bekleyen birimi darboğaz olarak öne çıkarır.',
          shots: [
            { slot: '03-birim-genel-bakis', title: 'Birim Genel Bakış', caption: 'CRM/Satış, Presales, Satınalma, Finans, Hukuk, İhale ve Proje birimlerinin öne çıkan metrikleri + iş akışı darboğazı.' },
          ],
        },
        {
          unit: 'CRM / Satış',
          basis:
            'Saha ziyareti bir fırsata dönüşür; fırsat aşamadan aşamaya ilerledikçe pipeline değeri, kazanma oranı ve müşteri portföyü canlı güncellenir. Teklif onay süreci buradan başlar.',
          shots: [
            { slot: '05-crm-genel-bakis', title: 'CRM Genel Bakış', caption: 'Aktif müşteri, pipeline değeri, kazanılan değer ve kazanma oranı; aşama bazlı pipeline dağılımı.' },
            { slot: '06-crm-firsatlar', title: 'Fırsatlar', caption: 'Fırsat listesi ve satış boru hattı — her fırsatın aşaması, değeri ve kazanma olasılığı.' },
          ],
        },
        {
          unit: 'Presales / Teknik',
          basis:
            'Teknik ekip fırsata bağlı malzeme listesini (BoM) ve maliyeti hazırlar; onaylandığında satınalmaya otomatik devredilir. Teklif marjı bu ekranda şekillenir.',
          shots: [
            { slot: '07-presales-bom', title: 'BoM & Tasarım', caption: 'Malzeme listesi, birim maliyetler, toplam maliyet ve teklif marjı; devir durumu.' },
          ],
        },
        {
          unit: 'Satınalma',
          basis:
            'Presales\'ten devralınan malzeme listeleri satınalma talebine, talepler siparişe (PO) dönüşür. Her adım statüsü ve bekleyen onayıyla izlenir.',
          shots: [
            { slot: '08-satinalma', title: 'Satın Alma', caption: 'Talep sayısı, PO değeri, teslimat sayısı ve bekleyen onaylar — statüye göre gruplu.' },
          ],
        },
        {
          unit: 'Finans',
          basis:
            'Sözleşme ve proje ilerledikçe fatura kalemleri oluşur. Alacak yaşlandırma, tahsilat ve teminat mektubu vadeleri para birimi bazında tek panelde toplanır.',
          shots: [
            { slot: '09-finans', title: 'Finans', caption: 'Kesilen fatura, faturalanan tutar, toplam alacak; alacak–tahsilat–vadesi geçen kırılımı.' },
          ],
        },
        {
          unit: 'Sözleşme & Hukuk',
          basis:
            'Kazanılan ihale sözleşme sürecine düşer; imza tamamlanınca proje kaydı kendiliğinden açılır. Hukuk vakaları ve dosya vadeleri aynı modülde ayrı sekmede yönetilir.',
          shots: [
            { slot: '10-sozlesme-yonetimi', title: 'Sözleşme Yönetimi', caption: 'Sözleşmeye hazır işler, evrak tamamlanma durumu, sözleşme bedeli ve son tarih uyarıları; Hukuk sekmesi.' },
          ],
        },
        {
          unit: 'Proje Yönetimi',
          basis:
            'İmzalanan her sözleşme bir projeye dönüşür. Milestone\'lar, planlanan–gerçekleşen marj ve ilerleme yüzdesi izlenir; gecikmeler otomatik olarak yönetime eskale edilir.',
          shots: [
            { slot: '11-proje-yonetimi', title: 'Proje Yönetimi', caption: 'Aktif / tamamlanan proje sayısı, ortalama ilerleme, proje durum dağılımı ve yaklaşan milestone\'lar.' },
          ],
        },
        {
          unit: 'Profesyonel Hizmetler',
          basis:
            'Kurulum, arıza ve bakım iş emirleri sevkiyattan kapanışa tek birimde yönetilir. Teknisyen kendi haftalık programını görür, yönetici ekip kapasitesini ve müşteri memnuniyetini izler.',
          shots: [
            { slot: '17-is-emirleri', title: 'İş Emirleri', caption: 'Statü akışı (DRAFT→SCHEDULED→IN_PROGRESS→COMPLETED), SLA rozetleri ve kapanış kanıtı.' },
            { slot: '18-haftalik-takvim', title: 'Haftalık Teknisyen Takvimi', caption: 'Saha ekibinin haftalık dağıtımı; sevkiyatta teknisyenin güncel açık iş sayısı görünür.' },
            { slot: '19-ekip-utilizasyonu', title: 'Ekip Utilizasyonu', caption: 'Aylık %doluluk, SLA performansı ve CSAT ortalaması, bar grafikli özet.' },
          ],
        },
        {
          unit: 'Kurumsal Yönetişim',
          basis:
            'Alınan dersler, risk & fırsat sicili (1–25 matris), kurumsal KPI hedefleri ve dış doküman kayıtları — tenant\'a özgü, atomik sayaçlı otomatik doküman numaralandırmasıyla.',
          shots: [
            { slot: '13-genel-hususlar', title: 'Genel Hususlar', caption: 'Risk & fırsat matrisi, alınan dersler sicili, kurumsal KPI sicili ve dış doküman sicili.' },
          ],
        },
        {
          unit: 'Süreç & Denetim Şeffaflığı',
          basis:
            'Sistemdeki her oluşturma/güncelleme/onay/devir olayı zaman damgalı denetim izine yazılır. Süreçlerin nasıl kurgulandığı ve boş koltukları dolduran sanal agent\'ların her kararı görünür ve geri alınabilir.',
          shots: [
            { slot: '14-denetim-izi', title: 'Denetim İzi', caption: 'Zaman damgalı olay akışı; varlık tipi ve aksiyona göre filtre, insan/agent aktör ayrımı.' },
            { slot: '15-sanal-agentlar', title: 'Sanal Agentlar', caption: 'Eklenti kataloğu, danışman/otonom mod anahtarı, çalıştırma geçmişi ve bekleyen ratifikasyon sayacı.' },
            { slot: '16-surec-tasarimcisi', title: 'Süreç Tasarımcısı', caption: 'Her aşama için sorumlu birim, onay tipi, vekil ataması ve skip-logic önizlemesi.' },
          ],
        },
      ],
    },
    faq: {
      eyebrow: 'Merak Edilenler',
      title: 'Sık Sorulan Sorular',
      subtitle: 'Enflow hakkında en çok sorulan sorular — demodan önce aklındaki soruları burada yanıtlamaya çalıştık.',
      backLabel: 'Ana sayfaya dön',
      items: [
        {
          q: 'Enflow tam olarak nedir, kime hitap eder?',
          a: 'Enflow, saha ziyaretinden başlayıp CRM fırsatına, teklif ve ihaleye, sözleşme ve projeye, satınalmaya ve nihayet faturalama-tahsilata kadar tüm B2B süreç zincirini tek platformda birleştiren kurumsal bir sistem. Satış, presales, satınalma, finans, hukuk, ihale/İYB ve proje yönetimi birimleriyle üst yönetim aynı zincir üzerinde çalışır.',
        },
        {
          q: 'Enflow hangi süreçleri birbirine bağlıyor?',
          a: 'Ziyaret → CRM (fırsat) → Presales (BoM/maliyet) → teklif & müzakere → [ihale/İYB] → sözleşme (imza) → proje → satınalma → finans (fatura & tahsilat). Bir aşama tamamlandığında bir sonraki aşamanın kaydı kendiliğinden açılır; hiçbir şey birimler arasında elle taşınmaz.',
        },
        {
          q: 'Sanal agent\'lar (boş koltukları dolduran yapay zekâ) otonom karar alıyor mu?',
          a: 'Hayır. Finans ve hukuk konularında agent\'lar yalnızca önerir — karar her zaman yetkili bir insanda kalır. Yalnızca geri alınabilir işaretli eylemler otomatik çalışır, her biri ayrı bir denetim kaydı üretir ve sonradan itiraz edilip geri alınabilir.',
        },
        {
          q: 'Verilerimiz ne kadar güvende, çok kiracılı (multi-tenant) yapı nasıl izole ediliyor?',
          a: 'Her şirketin verisi tam izole tutulur; IBAN, vergi no, API anahtarı gibi kritik alanlar şirkete özel bir anahtarla şifrelenir. Sistemdeki her oluşturma/güncelleme/onay/devir olayı zaman damgalı bir denetim izine yazılır ve kaydı kimin (insan mı, agent mı) oluşturduğu her satırda açıkça etiketlenir.',
        },
        {
          q: 'Fiyatlandırma nasıl işliyor?',
          a: 'Enflow\'un güncel fiyat listesini bu sitede yayınlamıyoruz; çalışan sayınız, birim sayınız ve kurulum tercihinize (bulut ya da kendi sunucunuz) göre teklif hazırlıyoruz. En hızlı yol, aşağıdaki "Demo Talep Et" ile bize ulaşman.',
        },
        {
          q: 'Enflow\'u kendi sunucumuzda (on-premise) çalıştırabilir miyiz, yoksa yalnızca bulutta mı sunuluyor?',
          a: 'İkisi de mümkün. Demo talebinde firmanızda sunucu olup olmadığını ve yazılımın gereksinimlerini karşılayıp karşılamadığını soruyoruz, çünkü hem bulut hem kendi altyapınızda kurulum destekliyoruz.',
        },
        {
          q: 'Demo/deneme süreci nasıl işliyor?',
          a: '"Demo Talep Et" butonuna tıklayınca açılan e-postada firma adı, çalışan/birim sayısı ve test süresi gibi birkaç kısa bilgiyi dolduruyorsun; bu bilgiler doğrultusunda bir ön görüşme planlayıp deneme sürecini birlikte kuruyoruz.',
        },
        {
          q: 'Analitik ve raporlama tarafında ne sunuyor?',
          a: 'Yönetim kokpitinden birim raporlarına, büyüme analitiğinden kârlılık & hazine motoruna kadar onlarca kokpit paneli ve analitik rapor var — tamamının dökümünü Ekran Turu ve Analitik sayfalarında, gerçek ürün ekranlarıyla görebilirsin.',
        },
        {
          q: 'Enflow AI nedir, mevcut Enflow değişiyor mu?',
          a: 'Enflow AI v3.0.0, Enflow v2.5.0\'ın üzerine eklenen bir yapay zeka katmanıdır. Uçtan uca akış, rol ve izin yapısı ve onay zincirleri birebir korunur. Yeni olan, tüm modülleri okuyan bir asistandır: bilgiyi ekranlar arasında aramak yerine sorarsınız; asistan cevabın hangi ekrandan geldiğini söyler.',
        },
        {
          q: 'Verilerimiz yapay zeka modeline gidiyor mu? Yerel model kullanabilir miyiz?',
          a: 'Yapay zeka sağlayıcısı koda gömülü değildir; şirket kendi sağlayıcısını kendi anahtarıyla seçer. Ollama, LM Studio veya vLLM gibi yerel bir model kullanıldığında veri şirket dışına çıkmaz. Hangi sağlayıcı seçilirse seçilsin kayıt kimlikleri ve kişisel iletişim bilgileri modele gönderilmez. Bağlanan modelin bağlam uzunluğu ve hızı ölçülür, ayarlar buna göre kendiliğinden belirlenir.',
        },
        {
          q: 'Asistan kayıt değiştirebilir ya da onay verebilir mi?',
          a: 'Hayır. Asistan salt okunurdur; kayıt oluşturamaz, değiştiremez, onaylayamaz. Kullanıcının ekranda göremediği veriyi asistan da göremez. Her asistan çalışması araç kullanımıyla denetim izine yazılır, mesaj içeriği saklanmaz.',
        },
        {
          q: 'Yapay zeka kapalıysa ya da yapılandırılmamışsa ne olur?',
          a: 'Enflow çalışmaya devam eder. Tüm modüller, onay zincirleri ve raporlar yapay zekadan bağımsızdır. Yalnız asistan ve analiz özellikleri kullanılamaz hale gelir ve sistem bunu açıkça bildirir; örnek veriye sessizce düşmez.',
        },
      ],
    },
    notFound: {
      eyebrow: '404',
      title: 'Bu sayfa bulunamadı.',
      subtitle: 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. Aşağıdan devam edebilirsin.',
      homeLabel: 'Ana sayfaya dön',
      links: [
        { href: '/ekran-turu/', label: 'Ekran Turu' },
        { href: '/analitik/', label: 'Analitik' },
        { href: '/sss/', label: 'Sık Sorulan Sorular' },
        { href: '/dokumanlar/', label: 'Dökümanlar' },
      ],
    },
    privacyPolicy: {
      eyebrow: 'Yasal',
      title: 'Gizlilik Politikası',
      subtitle: 'Enflow tanıtım sitesini ziyaret ettiğinde hangi verilerin nasıl işlendiğini bu sayfada açıklıyoruz.',
      backLabel: 'Ana sayfaya dön',
      updatedLabel: 'Son güncelleme',
      updated: '[GÜNCELLEME TARİHİ — yayınlamadan önce doldurulacak]',
      draftNotice:
        'Bu sayfa taslak aşamasındadır — köşeli parantez içindeki alanlar (şirket unvanı, adres, MERSİS/vergi no vb.) resmî bilgilerle doldurulup hukuki inceleme yapılmadan yayınlanmamalıdır.',
      sections: [
        {
          heading: 'Veri sorumlusu',
          body:
            'Bu internet sitesinin (www.enflow.com.tr) veri sorumlusu [ŞİRKET UNVANI]\'dir (\"Enflow\", \"biz\"). Adres: [ADRES]. Ticaret sicil / MERSİS no: [MERSİS NO]. İletişim: info@enflow.com.tr.',
        },
        {
          heading: 'Hangi verileri topluyoruz',
          body:
            'Bu site kendi başına bir form çalıştırmaz. \"Demo Talep Et\" bağlantısına tıkladığında e-posta istemcinde bizim adresimize (info@enflow.com.tr) önceden doldurulmuş bir taslak e-posta açılır; o e-postayı gönderip göndermemek tamamen sana bağlıdır ve gönderdiğin bilgiler (firma adı, iletişim bilgileri vb.) doğrudan e-posta yoluyla bize ulaşır, bu site üzerinden bir veritabanına kaydedilmez.',
        },
        {
          heading: 'Çerezler ve takip teknolojileri',
          body:
            'Bu site kendi kodu üzerinden hiçbir çerez (cookie) ya da tarayıcı depolama (localStorage) kullanmaz. Trafik ölçümü için Vercel Web Analytics kullanılır; bu araç varsayılan olarak çerezsiz çalışır ve ziyaretçileri kişisel olarak tanımlayan bir kimlik saklamaz.',
        },
        {
          heading: 'Verilerin saklanma süresi ve aktarımı',
          body:
            '"Demo Talep Et" üzerinden gönderdiğin bilgiler yalnızca demo/deneme sürecinin planlanması amacıyla kullanılır ve üçüncü taraflarla paylaşılmaz. [Saklama süresi ve varsa yurt dışı aktarım bilgisi eklenecek.]',
        },
        {
          heading: 'Veri güvenliği',
          body:
            'Bu site, kendi sunucusunda hiçbir ziyaretçi verisi tutmaz ya da işlemez — tamamı statik sayfalardan oluşur. "Demo Talep Et" ile paylaştığın tek bilgi, kendi e-posta istemcinden doğrudan bize (info@enflow.com.tr) giden bir e-postadır; bu site üzerinden bir veritabanına kaydedilmez. Sitenin tamamı HTTPS (şifreli bağlantı) üzerinden sunulur. Barındırma altyapımız (Vercel), endüstri standardı fiziksel ve teknik güvenlik önlemlerine sahiptir.',
        },
        {
          heading: 'Veri ihlali durumunda',
          body:
            'Kişisel verilerin hukuka aykırı yollarla başkaları tarafından elde edilmesi hâlinde, 6698 sayılı Kanun\'un 12. maddesi ve Kişisel Verileri Koruma Kurulu\'nun 24.01.2019 tarihli kararı uyarınca durumu öğrendiğimiz andan itibaren en geç 72 saat içinde Kişisel Verileri Koruma Kurulu\'na ve etkilenen kişilere bildiririz. [İç müdahale süreci ve bildirim kanalı netleştirilip buraya eklenecek.]',
        },
        {
          heading: 'KVKK kapsamındaki hakların',
          body:
            '6698 sayılı Kişisel Verilerin Korunması Kanunu\'nun 11. maddesi uyarınca; verinin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde/yurt dışında aktarıldığı üçüncü kişileri bilme, eksik/yanlış işlenmişse düzeltilmesini isteme ve kanunda öngörülen şartlarda silinmesini/yok edilmesini isteme haklarına sahipsin. Taleplerini info@enflow.com.tr adresine iletebilirsin.',
        },
        {
          heading: 'Değişiklikler',
          body: 'Bu politika güncellenebilir; önemli değişiklikler bu sayfada yayınlanır.',
        },
      ],
    },
    termsOfUse: {
      eyebrow: 'Yasal',
      title: 'Kullanım Şartları',
      subtitle: 'www.enflow.com.tr sitesini kullanarak aşağıdaki şartları kabul etmiş sayılırsın.',
      backLabel: 'Ana sayfaya dön',
      updatedLabel: 'Son güncelleme',
      updated: '[GÜNCELLEME TARİHİ — yayınlamadan önce doldurulacak]',
      draftNotice:
        'Bu sayfa taslak aşamasındadır — köşeli parantez içindeki alanlar resmî bilgilerle doldurulup hukuki inceleme yapılmadan yayınlanmamalıdır.',
      sections: [
        {
          heading: 'Kapsam',
          body:
            'Bu kullanım şartları, [ŞİRKET UNVANI] (\"Enflow\") tarafından işletilen www.enflow.com.tr tanıtım sitesinin kullanımını kapsar. Site, Enflow yazılım platformunun tanıtımı ve demo talebi amacıyla sunulur; Enflow yazılımının kendisinin kullanım şartları ayrı bir lisans/hizmet sözleşmesine tabidir.',
        },
        {
          heading: 'Fikri mülkiyet',
          body:
            'Sitedeki tüm metin, tasarım, logo, ekran görüntüsü ve içerik [ŞİRKET UNVANI]\'ye aittir ya da ona lisanslanmıştır. Önceden yazılı izin alınmadan ticari amaçla çoğaltılamaz, dağıtılamaz.',
        },
        {
          heading: 'Ekran görüntüleri ve demo verileri',
          body:
            'Ekran Turu ve Analitik sayfalarındaki ürün ekran görüntüleri demo/temsilî veriyle oluşturulmuştur; gerçek müşteri, ihale ya da kurum verisi içermez.',
        },
        {
          heading: 'Sorumluluk reddi',
          body:
            'Site içeriği "olduğu gibi" sunulur; doğruluk, güncellik ya da belirli bir amaca uygunluk konusunda açık ya da zımni bir garanti verilmez. Enflow, sitenin kullanımından doğabilecek doğrudan ya da dolaylı zararlardan, yürürlükteki mevzuatın izin verdiği azami ölçüde sorumlu tutulamaz.',
        },
        {
          heading: 'Dış bağlantılar',
          body: 'Site; LinkedIn, Ürün Wiki ve interaktif demo önizlemesi gibi üçüncü taraf adreslere bağlantı verebilir. Bu adreslerin içeriğinden Enflow sorumlu değildir.',
        },
        {
          heading: 'Uygulanacak hukuk',
          body: 'Bu kullanım şartları Türkiye Cumhuriyeti kanunlarına tabidir; uyuşmazlıklarda [YETKİLİ MAHKEME/İCRA DAİRESİ] yetkilidir.',
        },
        {
          heading: 'Değişiklikler',
          body: 'Bu şartlar önceden haber verilmeksizin güncellenebilir; güncel sürüm her zaman bu sayfada yayınlanır.',
        },
      ],
    },
    cta: {
      title: 'Süreçlerinizin nerede kopuk olduğunu birlikte görelim.',
      subtitle: 'Kısa bir demoda, kendi süreçlerinizin Enflow zincirinde nasıl aktığını gösterelim.',
      buttonLabel: 'Demo Talep Et',
      email: 'info@enflow.com.tr',
      emailSubject: 'Firmamızda deneme amaçlı olarak yazılımınızın kurulmasını ve test edilmesini istiyorum.',
      emailBody:
        'Sayın İlgili,\n' +
        'Aşağıda vereceğimiz bilgiler doğrultusunda planlı bir zamanda ön görüşmemizi gerçekleştirerek yazılımınızı test etmek istiyoruz. Aşağıdaki bilgilerin doğruluğunu teyid ederek gerekli planlamanın yapılmasını rica ederiz.\n' +
        '\n' +
        'Firma adı:\n' +
        'Adresi:\n' +
        'Telefon:\n' +
        'Email:\n' +
        '\n' +
        'Çalışan sayısı:\n' +
        'Birim Sayısı:\n' +
        '\n' +
        'Firmada Sunucu var mı?\n' +
        'Yazılım için gereksinimleri karşılayabilir mi?\n' +
        '\n' +
        'Ne kadar süre test etmeyi planlıyorsunuz?\n' +
        '\n' +
        'Bu bilgiler ile gerekli planlamanın yapılmasını rica ederiz.',
    },
    footer: {
      text: 'Enflow — B2B Süreç ve Operasyon Platformu · Enflow AI v3.0.0',
      wikiLabel: 'Ürün Wiki',
      wikiHref: '/wiki/',
      linkedinLabel: "Enflow'u LinkedIn'de takip edin",
      linkedinHref: 'https://www.linkedin.com/company/enflow-tr',
      privacyLabel: 'Gizlilik Politikası',
      privacyHref: '/gizlilik-politikasi/',
      termsLabel: 'Kullanım Şartları',
      termsHref: '/kullanim-sartlari/',
    },
  },

  en: {
    lang: 'en',
    htmlLang: 'en',
    meta: {
      title: 'Enflow — Your processes stop waiting on each other',
      description:
        'A unified platform that chains your entire B2B process — from field visit to payment collection — into one automatic flow. No disconnected tools, no lost information. With Enflow AI v3.0.0, ask for information instead of searching screen by screen.',
    },
    nav: {
      brand: 'Enflow',
      links: [
        { href: '/en/#sorun', label: 'The Problem' },
        { href: '/en/#fark', label: 'Why Different' },
        { href: '/en/#akis', label: 'How It Works' },
        { href: '/en/#deger', label: 'Value' },
        { href: '/en/#enflow-ai', label: 'Enflow AI' },
        { href: '/en/#guven', label: 'Trust' },
        { href: '/en/product-tour/', label: 'Screen Tour' },
        { href: '/en/analytics/', label: 'Analytics' },
        { href: '/en/faq/', label: 'FAQ' },
        { href: '/en/documents/', label: 'Resources' },
      ],
      cta: 'Request a Demo',
      demoPreview: { href: 'https://enflow-mock-demo.vercel.app', label: 'Interactive Preview' },
      langSwitch: { href: '/', label: 'TR' },
      home: '/en/',
    },
    hero: {
      title: 'Your processes stop\nwaiting on each other.',
      subtitle:
        'One chain that automates your entire B2B process — from the first field visit to the final payment. One step closes, the next opens itself. Nothing gets lost between departments.',
      ctaPrimary: 'Request a Demo',
      ctaSecondary: 'See how it works',
      announce: {
        label: 'New: Enflow AI v3.0.0.',
        text: 'Reach the information in the platform by simply asking. Same permissions; the final decision stays with a person.',
        href: '#enflow-ai',
      },
      chain: ['Visit', 'CRM', 'Presales', 'Proposal', 'Contract', 'Project', 'Procurement', 'Finance'],
    },
    specs: {
      title: 'Open, Robust & Multi-Tenant Architecture.',
      subtitle: 'Enflow is engineered for zero-friction deployment and high-throughput enterprise security.',
      items: [
        { label: 'Frontend', value: 'React 19 · TypeScript 6 · Vite 8 Rolldown · Tailwind CSS v4' },
        { label: 'Backend & ORM', value: 'Express 5 · Prisma 7 · SQLite (Development) / PostgreSQL 14+ (Production)' },
        { label: 'Enterprise Security', value: '1,000+ Automated Permission Tests · Ed25519 Signed Licenses · bcryptjs & JWT' },
        { label: 'System Scope', value: '64 Data Models · 36 API Domains · 29 Cockpit Modules · 8 Virtual Agents' },
        { wide: true, label: 'AI Layer', value: '21 Read-Only Assistant Tools · Local Models (Ollama, LM Studio, vLLM) · Cloud Provider With Your Own Key' },
      ],
    },
    problem: {
      title: 'Every growing company hits the same wall.',
      subtitle: 'As process count grows, ownership gets diffuse. Without Enflow, most companies live at least three of these:',
      items: [
        { icon: 'search', text: 'You track where a deal stands through WhatsApp and email threads.' },
        { icon: 'layers', text: 'Nobody is sure which proposal version is current, or who approved it.' },
        { icon: 'clock', text: 'A contract gets signed, and the project team finds out days later.' },
        { icon: 'chart', text: 'You only learn whether a job made money at month-end close.' },
        { icon: 'alert', text: 'You can\'t see where an approval is stuck, or where a process bottlenecks.' },
        { icon: 'chainbroken', text: 'Every department runs its own tool, and none of them talk to each other.' },
      ],
    },
    diff: {
      title: 'Not disconnected tools — one chain.',
      subtitle:
        'Most solutions on the market stop at the sale, or expect you to bend a generic ERP into shape. Enflow was designed from the ground up for the real B2B lifecycle.',
      cards: [
        {
          oldLabel: 'The old way',
          oldText: 'CRM here, proposal in Excel, contract in email, project on a separate sheet.',
          newLabel: 'Enflow',
          newText: 'One chain from visit to collection — each step opens automatically with the previous step\'s data.',
        },
        {
          oldLabel: 'The old way',
          oldText: 'Someone has to remember to hand off and notify the next person, manually, every time.',
          newLabel: 'Enflow',
          newText: 'Automatic hand-off rings: winning a tender spawns the contract, a completed signature spawns the project, a project\'s progress spawns procurement and invoicing on its own.',
        },
        {
          oldLabel: 'The old way',
          oldText: 'Generic software\'s approval flow doesn\'t match your org chart — you configure it by hand.',
          newLabel: 'Enflow',
          newText: 'Your real corporate approval hierarchy ships out of the box — multi-layer approval swimlanes (Finance, BD, GM, Contracts) arrive as a ready template.',
        },
        {
          oldLabel: 'The old way',
          oldText: 'Headcount can\'t keep up — an empty seat stalls the whole process.',
          newLabel: 'Enflow',
          newText: 'Virtual agents fill the empty seat, recommend and triage — but money and legal decisions always stay with a human. Never autonomous.',
        },
      ],
    },
    flow: {
      title: 'One chain, eight departments, one record.',
      subtitle: 'Every arrow is an automatic hand-off you no longer have to chase.',
      steps: [
        { label: 'Visit', desc: 'Field visits get planned, GPS and daily reports logged.', input: 'Customer location & visit note', output: 'Opportunity draft & field log', role: 'Field Sales' },
        { label: 'CRM & Pipeline', desc: 'Opportunity opens, customer health score and value tracked.', input: 'Deal size & decision makers', output: 'Presales task assignment & hygiene score', role: 'Sales / CRM Agent' },
        { label: 'Presales & BoM', desc: 'Bill of materials (BoM) and cost models prepared.', input: 'Spec sheet & BoM lines', output: 'Cost analysis & margin bounds', role: 'Technical Presales' },
        { label: 'Proposal & Negotiation', desc: 'Versioned proposal PDF, floor-margin-protected bargaining.', input: 'Dynamic discounts & payment terms', output: 'Signed proposal & revision log', role: 'Sales Leadership' },
        { label: 'Contract & Tender', desc: 'Checklist, section-by-section AI analysis of contracts and specs, and signature flow.', input: 'Tender spec doc & bid bond', output: 'Approved contract & risk report', auto: true, role: 'Legal / Tender Agent (Advisory)' },
        { label: 'Project Execution', desc: 'Milestones, WBS work packages, and live margin graph.', input: 'Project schedule & deliverables', output: 'Live cost variance & procurement triggers', auto: true, role: 'Project Team / Project Agent' },
        { label: 'Procurement & Stock', desc: 'Supplier quote comparison, PO generation, and delivery.', input: 'Approved requisition & quotes', output: 'Purchase order (PO) & waybill', auto: true, role: 'Procurement / Procurement Agent' },
        { label: 'Finance & Collection', desc: 'e-Invoicing, bank reconciliation, and revenue realization.', input: 'Milestone sign-off & acceptance form', output: 'e-Invoice, VAT & ledger entry', auto: true, role: 'Finance / Finance Agent (Advisory)' },
      ],
      autoNote: 'auto = automatic hand-off',
    },
    value: {
      title: 'Keep a live pulse on your company.',
      cards: [
        {
          icon: 'chart',
          title: 'Real-time profitability',
          text: 'Planned, actual and forecast margin recalculate live on every project — you never wait for month-end.',
        },
        {
          icon: 'filetext',
          title: 'Full audit trail',
          text: 'Who changed what, and when — every mutation is logged, ownership is always clear.',
        },
        {
          icon: 'alertcircle',
          title: 'Approval transparency',
          text: 'Where an approval is waiting, where a process is stuck — visible instantly on the dashboard.',
        },
        {
          icon: 'bot',
          title: 'Virtual agent capacity',
          text: 'Deterministic digital workforce filling empty seats across 8 departments — a capacity gap no longer stalls the process.',
        },
      ],
      cta: {
        text: '29 cockpit panels · 43 analytics reports · 37 process-transparency features — all on one platform.',
        buttonLabel: 'See every dashboard',
        href: '/en/analytics/',
      },
    },
    ai: {
      title: 'Ask instead of searching screen by screen.',
      subtitle:
        'Enflow AI v3.0.0 is an AI layer added on top of Enflow v2.5.0 without changing its values. The assistant builds its answer not from the model\'s memory but from current records, and only from data you can already see on your own screens.',
      demo: {
        question: 'How is profitability this quarter?',
        answer:
          'Which breakdown would you like: by project, customer or product group? And let\'s pin down the period: the current quarter or last quarter?',
        userLabel: 'User',
        assistantLabel: 'Enflow AI',
        note: 'On ambiguous questions the assistant first asks what you mean. Illustrative example.',
      },
      cards: [
        {
          icon: 'layers',
          title: 'Reads every module',
          text: '21 read tools covering CRM to finance, documents to the audit trail — dashboard indicators, profitability and management analytics included.',
        },
        {
          icon: 'clock',
          title: 'Asks for the period, names the source',
          text: 'On date-bound questions it asks for the period if none is given, and states which screen the answer came from and how it was calculated.',
        },
        {
          icon: 'search',
          title: 'Asks what you mean',
          text: 'It does not guess on an ambiguous question; it first clarifies which breakdown or record you are after.',
        },
        {
          icon: 'filetext',
          title: 'Analyzes long documents in parts',
          text: 'Contracts and specifications are split, each part reviewed separately (obligations, penalties, guarantees, deadlines) and the results merged; analysis runs in the background.',
        },
        {
          icon: 'checkcircle',
          title: 'Does not make things up',
          text: 'If there is no data, it says so; if it tries to answer without checking the records, it is redirected.',
        },
        {
          icon: 'alertcircle',
          title: 'States its limits openly',
          text: 'An always-visible notice in the window: the assistant can make mistakes; check the source screen for important decisions.',
        },
      ],
      continuity:
        'Enflow keeps working with AI switched off. All modules, approval chains and reports are independent of AI; only the assistant and analysis features become unavailable, and the system says so clearly.',
    },
    trust: {
      title: 'Automation never takes control away from you.',
      subtitle: 'Handing a platform your entire sales and finance data demands trust. In Enflow, automation has clear limits.',
      items: [
        {
          icon: 'lock',
          title: 'Full multi-tenant isolation',
          text: 'Every company\'s data is fully isolated; sensitive fields (IBAN, tax ID, API keys) are encrypted with a company-specific key.',
        },
        {
          icon: 'scale',
          title: 'Money & legal, always advisory',
          text: 'Finance and legal agents never take autonomous action — they only recommend. The decision always stays with an authorized person.',
        },
        {
          icon: 'checkcircle',
          title: 'Every step is traceable',
          text: 'The actor — human or agent — is explicitly tagged on every record; no action ever has an unclear origin.',
        },
        {
          icon: 'users',
          title: 'Assistant permissions match the screen',
          text: 'The assistant passes through the same gates as the screen: what you cannot see on screen, the assistant will not show and the API will not return. Over a thousand automated permission tests run on every change.',
        },
        {
          icon: 'building',
          title: 'Data can stay in your company',
          text: 'With a local model (Ollama, LM Studio, vLLM) data never leaves your company; if you prefer a cloud provider, your own key is used. Record IDs and personal contact details are never sent to the model.',
        },
        {
          icon: 'filetext',
          title: 'The assistant is read-only',
          text: 'It cannot create, change or approve records. Every run is written to the audit trail with its tool usage; message content is not stored.',
        },
      ],
    },
    audience: {
      title: 'For any organization where multiple departments must meet on one shared process.',
      cards: [
        { icon: 'building', title: 'SMEs and enterprises', text: 'Sales, tendering, contracts, projects and finance in one platform — no more Excel and email sprawl.' },
        { icon: 'briefcase', title: 'Executive leadership', text: 'Real-time management reports, unit metrics, bottleneck analysis and profitability dashboards.' },
        { icon: 'users', title: 'Sales teams', text: 'CRM, opportunity hygiene, versioned proposals and live negotiation.' },
        { icon: 'truck', title: 'Presales & procurement', text: 'Bill of materials, cost analysis, vendor comparison and delivery tracking.' },
        { icon: 'gavel', title: 'Contracts & legal', text: 'Document/signature flow, approval chains and document coding.' },
        { icon: 'filetext', title: 'Public tender bidders', text: 'Tender tracking, eligibility checklists and bid-bond management.' },
        { icon: 'clock', title: 'Field operations & technical service', text: 'Work-order dispatch, SLA tracking, team utilization and customer satisfaction score in one panel.' },
      ],
    },
    documents: {
      title: 'Sales & Marketing Documents',
      subtitle: 'Presentations and reference documents explaining Enflow\'s capabilities to decision-makers, published here.',
      emptyNote: 'Documents are in preparation — they\'ll be downloadable from this page once ready.',
      backLabel: 'Back to home',
      soonLabel: 'Soon',
      downloadLabel: 'Download',
      items: [
        {
          title: 'Product Overview Deck',
          description: 'A presentation summarizing Enflow\'s end-to-end flow, key differentiators and value for decision-makers.',
          format: 'PPT',
          status: 'soon',
        },
        {
          title: 'Enflow at a Glance',
          description: 'A one-page product summary for decision-makers — problem, solution and difference at a glance.',
          format: 'PDF',
          status: 'soon',
        },
        {
          title: 'Enflow AI v3.0.0 Whitepaper',
          description: 'Values, the end-to-end flow, modules, the Enflow AI Assistant, and security and data sovereignty — in 10 pages.',
          format: 'PDF',
          status: 'ready',
          href: '/docs/enflow-ai-whitepaper-v3.0.0-en.pdf',
        },
      ],
    },
    analytics: {
      title: 'KPI & Monitoring Dashboards',
      subtitle:
        'Every cockpit card, analytics report and process-transparency feature Enflow puts in front of management — on one page, as-is.',
      backLabel: 'Back to home',
      categories: [
        {
          title: 'Executive Cockpit',
          intro: 'The role-based landing panel every user sees, fully customizable per role — 26 KPI cards plus a critical-alerts strip.',
          items: [
            { name: 'General KPI Summary', desc: 'Win rate, open pipeline, won/lost opportunity count at a glance.' },
            { name: 'Critical Alerts Strip', desc: 'Merges tender, guarantee, invoice, milestone, contract and legal deadlines by urgency.' },
            { name: 'Total Pipeline', desc: 'Total value of active opportunities, with an exportable list.' },
            { name: 'Won Value', desc: 'Total value and count of won opportunities.' },
            { name: 'Lost Value', desc: 'Total value and count of lost opportunities.' },
            { name: 'Average Win Probability', desc: 'Weighted average close probability across active opportunities.' },
            { name: 'Sales Pipeline Chart', desc: 'Opportunity distribution by stage (pie chart).' },
            { name: 'My Opportunities', desc: 'A rep\'s personal list of active opportunities.' },
            { name: 'Pending Cost Approvals', desc: 'Count and value of proposals awaiting approval.' },
            { name: 'Approval Chain Bottleneck', desc: 'How many approvals are pending per role, and the oldest wait time.' },
            { name: 'Tender Deadlines', desc: 'Active tenders sorted by submission deadline.' },
            { name: 'Tender Pipeline', desc: 'Active / submitted / won / lost tender counts.' },
            { name: 'Withdrawn Tenders', desc: 'A record of tenders management deliberately walked away from — doesn\'t skew win rate.' },
            { name: 'Guarantees Expiring Soon', desc: 'Guarantee letters expiring within 30 days.' },
            { name: 'Guarantee Requests', desc: 'Guarantee-letter requests not yet issued.' },
            { name: 'Financing / Cash Flow', desc: 'Total receivables and overdue amount by currency.' },
            { name: 'Invoices Due', desc: 'Sales invoices due or overdue.' },
            { name: 'BoM Hand-offs', desc: 'Bill-of-materials hand-offs from presales to procurement.' },
            { name: 'Purchase Requests', desc: 'Purchase request count grouped by status.' },
            { name: 'Active Projects', desc: 'Active project count and average margin.' },
            { name: 'Upcoming Milestones', desc: 'Project milestones due within 30 days.' },
            { name: 'Contract Deadlines', desc: 'Deadlines across active contract workflows.' },
            { name: 'Legal Case Deadlines', desc: 'Due dates and priority for open legal cases.' },
            { name: 'Top Risks', desc: 'The 5 most critical corporate risks by probability × impact score.' },
            { name: 'Virtual Agent Activity', desc: 'Today\'s agent runs, autonomous actions taken, pending ratifications.' },
            { name: 'Visit Performance', desc: 'Planned vs. completed visit rate, visit-to-opportunity conversion, per-rep KPI bonus points.' },
            { name: 'My Tasks', desc: 'Personal pending task and unread notification count.' },
            { name: 'Incoming Reports', desc: 'Unit reports awaiting review.' },
            { name: 'Unit Report KPI', desc: 'Chart of submitted vs. reviewed unit reports, by unit.' },
          ],
        },
        {
          title: 'Growth Analytics',
          intro: '17 deep-dive reports built from sales, tender, procurement and customer data — from pipeline health to customer concentration risk.',
          items: [
            { name: 'Conversion Funnel', desc: 'Stage-to-stage conversion rates, pinpointing where deals leak.' },
            { name: 'Loss Reasons', desc: 'Breakdown of lost opportunities by cause.' },
            { name: 'Tender Win-Rate Breakdown', desc: 'Win rate by authority and method, average bid value.' },
            { name: 'BoM Cost Variance', desc: 'Gap between quoted-time cost and actual procurement cost.' },
            { name: 'Weighted Forecast & Target Coverage', desc: 'Probability-weighted pipeline against the sales target.' },
            { name: 'Bid / No-Bid Scorecard', desc: 'A 0-100 pre-decision score recommending bid or pass.' },
            { name: 'Document Portfolio', desc: 'Corporate document category mix and documents expiring soon.' },
            { name: 'Physical Archive Analytics', desc: 'Archive box distribution and records checked out too long.' },
            { name: 'Customer & Public-Sector Concentration', desc: 'HHI-based measure of customer dependency risk.' },
            { name: 'Business Health Score', desc: 'A composite 0-100 score from sales, tender, finance, customer and compliance data.' },
            { name: 'Project Health Score', desc: 'Project risk score from margin, schedule and budget data.' },
            { name: 'Customer Health Score', desc: 'Customer risk score from payment behavior, win rate and activity.' },
            { name: 'DMO Analytics Summary', desc: 'Revenue, net profit, margin and unprofitable-order summary for the DMO channel.' },
            { name: 'Brand & Product Category Volume', desc: 'Business volume by brand, category and vendor (top 5, broken down).' },
            { name: 'Unit Budget Absorption', desc: 'Share of a unit\'s staffing budget actually allocated to projects.' },
            { name: 'Receivables Aging & DSO', desc: 'Receivables by age bucket, average days sales outstanding.' },
            { name: 'Workflow Bottleneck', desc: 'How much backlog has built up at each role in the approval chain.' },
          ],
        },
        {
          title: 'Management Reporting',
          intro: 'Per-unit metric panels for 7 departments, period-over-period comparison, and field consolidation.',
          items: [
            { name: 'Overview Panel', desc: 'Each unit\'s top 3 headline metrics and charts for the period.' },
            { name: 'CRM/Sales Unit Metrics', desc: 'Opened/won/lost opportunities, win rate, pipeline value.' },
            { name: 'Presales/Technical Unit Metrics', desc: 'Proposal count, status mix, BoM hand-offs, average margin.' },
            { name: 'Procurement Unit Metrics', desc: 'Request count, PO value, delivery count, pending approvals.' },
            { name: 'Finance Unit Metrics', desc: 'Invoices issued, collections, receivables, guarantee status.' },
            { name: 'Legal Unit Metrics', desc: 'Opened/closed/open cases, high-priority and overdue counts.' },
            { name: 'Tender Unit Metrics', desc: 'Tender count, win/loss, document-completion rate.' },
            { name: 'Project Management Unit Metrics', desc: 'Active/completed projects, progress, planned vs. actual margin.' },
            { name: 'Period Comparison (▲/▼)', desc: 'Every metric auto-compares against the prior equivalent period.' },
            { name: 'Consolidation Report', desc: 'Per-rep daily report counts and planned-vs-completed visit reconciliation.' },
            { name: 'Visit-to-Opportunity KPI Score', desc: 'Per-rep visit-match success score.' },
            { name: 'Report Approval Flow', desc: 'Unit reports tracked draft → submitted → reviewed, with escalation.' },
          ],
        },
        {
          title: 'Profitability & Treasury',
          intro: 'A time-aware, accrual-and-cash-parallel profitability engine — from single project to full year.',
          items: [
            { name: 'Grain Switcher', desc: 'Project / monthly / quarterly / yearly profitability views.' },
            { name: 'Planned / Actual / EAC Margin', desc: 'Side-by-side comparison of all three, plus variance %.' },
            { name: 'Accrual & Cash-Basis Parallel Reporting', desc: 'The same data under two accounting bases, side by side.' },
            { name: 'Consolidated Cash Position Chart', desc: 'Cumulative cash flow; deficit windows highlighted in red.' },
            { name: 'Treasury Contribution Panel', desc: 'Financing cost, surplus-cash yield, and net treasury contribution.' },
            { name: 'Plan-Drift Table', desc: 'How monthly plan forecasts have shifted over time.' },
            { name: 'Financial Instrument Scenarios', desc: 'Factoring, term deposit and forward-FX lock comparisons.' },
            { name: 'Overhead Include/Exclude View', desc: 'Toggle instantly between fully-loaded margin and contribution margin.' },
          ],
        },
        {
          title: 'DMO Channel',
          intro: 'A dedicated, rebate-and-commission-aware profitability engine for the State Supply Office (DMO) sales channel.',
          items: [
            { name: 'DMO Grain Switcher', desc: 'Monthly / quarterly / yearly / per-institution breakdown.' },
            { name: 'Net Profit', desc: 'Net profit of active DMO orders after rebate and commission.' },
            { name: 'Net Margin %', desc: 'Net profitability ratio, by period and institution.' },
            { name: 'Unprofitable Order Count', desc: 'Number of loss-making orders — an early warning signal.' },
            { name: 'Opportunities in Evaluation', desc: 'Count and value of unconfirmed DMO pipeline.' },
            { name: 'Period Table & Chart', desc: 'Revenue, rebate, commission and net profit in a stacked chart.' },
          ],
        },
        {
          title: 'Process & Approval Transparency',
          intro: 'Where an approval is waiting, and who\'s causing the delay — all on one screen.',
          items: [
            { name: 'Pending Approvals Panel', desc: 'Approvals routed to your role/unit, shown with deal context.' },
            { name: 'Approval Chain Sequence View', desc: 'The full Finance → BD → Executive → Contracts flow, at a glance.' },
            { name: 'Unified Work Queue', desc: 'Approvals, proposals, deliveries and tasks merged into one deadline-sorted list.' },
            { name: 'Approved/Rejected History', desc: 'A permanent record of resolved approval decisions.' },
            { name: 'Approval Authority Matrix', desc: 'Role- and amount-based approval template (DoA).' },
            { name: 'Empty-Seat Auto-Skip', desc: 'Stages with no active user are auto-skipped or handed to a virtual agent.' },
            { name: 'Delegation Visibility', desc: 'Time-boxed or indefinite delegation of approvals.' },
            { name: 'Multi-Approver ANY/ALL Resolution', desc: 'Transparent logic for parallel stages — any one, or everyone, must approve.' },
            { name: 'Approval SLA & Auto-Escalation', desc: 'Overdue approvals automatically escalate to executive management.' },
            { name: 'Task SLA Escalation', desc: 'Overdue tasks escalate to the direct department manager.' },
          ],
        },
        {
          title: 'Audit Trail',
          intro: 'Who changed what, and when — every mutation in the system is logged.',
          items: [
            { name: 'Live Audit Trail', desc: 'Every create/update/delete/approve/hand-off event, timestamped.' },
            { name: 'Entity Type & Action Filtering', desc: 'Filterable log stream across 24 entity types.' },
            { name: 'Detail Record View', desc: 'Drill into the raw change detail behind any log row.' },
            { name: 'Automatic Archiving', desc: 'Logs older than 180 days are archived to a sha256-sealed file.' },
            { name: 'Human/Agent Actor Tagging', desc: 'Every record carries which person — or which virtual agent — performed it.' },
            { name: 'Permanent Snapshot', desc: 'The audit trail stays meaningful even if the underlying record is deleted or renamed.' },
            { name: 'Agent Provenance Badge', desc: 'Click "Agent: Done by X" to see the rationale and a dispute/undo control.' },
          ],
        },
        {
          title: 'Corporate Governance',
          intro: 'Lessons-learned, risk, KPI and external-document registers — with tenant-configurable document numbering.',
          items: [
            { name: 'Lessons Learned Register', desc: 'Structured records with category, root cause, action and impact badge.' },
            { name: 'Risk & Opportunity Register', desc: 'A color-coded 1-25 risk matrix from probability × impact.' },
            { name: 'Corporate KPI Register', desc: 'Period target vs. actual, with a goal-attainment indicator.' },
            { name: 'External Document Register', desc: 'Source, version and status tracking for external references.' },
            { name: 'Automatic Document Numbering', desc: 'A tenant-specific, atomically-sequenced document code attached to every record.' },
          ],
        },
        {
          title: 'Virtual Agent Oversight',
          intro: 'Every decision made by the 8 virtual agents filling empty seats is visible, justified and reversible.',
          items: [
            { name: 'Plugin Catalog', desc: 'Status, license and advisory/autonomous mode toggle for every agent.' },
            { name: 'Run History', desc: 'Every agent run\'s target, rationale and output, on record.' },
            { name: 'Pending Ratification Counter', desc: 'Agent outputs awaiting approval, at a glance.' },
            { name: 'Ratify / Reject Control', desc: 'The receiving human approves or rejects the agent\'s recommendation.' },
            { name: 'Manual Trigger', desc: 'Any agent can be run on demand.' },
            { name: 'Domain-Specific Rationale Generation', desc: 'Every agent reports the reasoning behind its recommendation to management.' },
            { name: 'Autonomous-Action Safety Gate', desc: 'Only actions flagged reversible run automatically, each producing its own audit record.' },
          ],
        },
        {
          title: 'Workflow Design Visibility',
          intro: 'How processes are designed — and how they actually run — is fully transparent to the GM.',
          items: [
            { name: 'Process Designer', desc: 'Responsible unit, approval type and delegate assignment visible for every stage.' },
            { name: 'Multi-Approver / Parallel Stage Visibility', desc: 'ANY/ALL mode and approver-count badge.' },
            { name: 'Skip-Logic Preview', desc: 'Live preview of where the flow reroutes if a stage is disabled.' },
            { name: 'Hand-off Modal', desc: 'Warns of missing requirements before transferring to the next unit.' },
            { name: 'Digital Process Tracker (Simulation)', desc: 'A step-by-step, playable view of the real live workflow.' },
            { name: 'Process Taxonomy', desc: 'Transparent view of which processes are wired to live modules.' },
            { name: 'Custom Process Definition', desc: 'A tenant can define its own process from scratch.' },
            { name: 'Default Template Loading', desc: 'Installs 13 validated processes in one call, with a results report.' },
          ],
        },
        {
          title: 'Professional Services',
          intro: 'The field-operations panel that runs installation, repair and maintenance work orders from dispatch to close-out.',
          items: [
            { name: 'Work Order Management', desc: 'DRAFT → SCHEDULED → IN_PROGRESS → COMPLETED status flow; customer signature/photo proof required to close.' },
            { name: 'Weekly Technician Calendar', desc: 'Weekly field-team distribution, in a view similar to the visit-plan pattern.' },
            { name: 'Outsourced-Resource Mini-Approval', desc: 'A lightweight, single-step unit-manager approval for outsourced materials or services.' },
            { name: 'SLA Tracking', desc: '"Copy from contract" suggestion for the delivery date; overdue items get a red badge.' },
            { name: 'Technician Cost', desc: 'Hourly/daily rate — visible only to the GM and the Professional Services Manager.' },
            { name: 'Team Utilization Dashboard', desc: 'Monthly period, % utilization, SLA performance and labor cost, with a bar chart.' },
            { name: 'Official Holiday Calendar', desc: 'Tenant-specific holiday list, automatically factored into capacity.' },
            { name: 'Customer Satisfaction Score (CSAT)', desc: 'Optional 1-5 star rating at close-out; averaged in the unit summary.' },
            { name: 'Capacity-Aware Dispatch', desc: 'The dispatch screen suggests each technician\'s current open-job count.' },
            { name: 'Full Context for the Technician', desc: 'The source service ticket\'s reporter, contact details and evidence, plus the technician\'s own field attachments, on one screen.' },
          ],
        },
      ],
    },
    productTour: {
      title: 'Screen Tour',
      subtitle:
        'Enflow chains how every unit does its job into one flow. Below, unit by unit: the operating basis and that unit\'s real screens.',
      backLabel: 'Back to home',
      pendingLabel: 'Screenshot in preparation',
      note: 'Screenshots are captured from the Enflow demo environment; all data is illustrative and contains no real customer or tender data.',
      groups: [
        {
          unit: 'Executive',
          basis:
            'When the GM and senior management sign in, they see a role-based cockpit: critical deadlines from every unit ranked by urgency, with role-specific KPI cards below. Where an approval is waiting in the chain is visible on one screen.',
          shots: [
            { slot: '01-yonetim-kokpiti', title: 'Executive Cockpit', caption: 'Critical-alerts strip plus win rate, open pipeline, tender/contract/guarantee deadlines — all live.' },
            { slot: '02-buyume-analitigi', title: 'Growth Analytics', caption: 'Conversion funnel, loss reasons, business/project/customer health scores and customer concentration risk.' },
            { slot: '04-karlilik', title: 'Profitability & Treasury', caption: 'Planned / actual / EAC margin side by side; accrual and cash-basis parallel reporting, consolidated cash position.' },
          ],
        },
        {
          unit: 'Unit Reports',
          basis:
            'Each unit reports its period metrics on the same template. The system compares against the previous period automatically (▲/▼) and surfaces the longest-waiting unit in the approval chain as the bottleneck.',
          shots: [
            { slot: '03-birim-genel-bakis', title: 'Unit Overview', caption: 'Headline metrics for CRM/Sales, Presales, Procurement, Finance, Legal, Tender and Project units, plus the workflow bottleneck.' },
          ],
        },
        {
          unit: 'CRM / Sales',
          basis:
            'A field visit becomes an opportunity; as it moves stage to stage, pipeline value, win rate and the customer portfolio update live. The proposal approval process starts here.',
          shots: [
            { slot: '05-crm-genel-bakis', title: 'CRM Overview', caption: 'Active customers, pipeline value, won value and win rate; stage-based pipeline distribution.' },
            { slot: '06-crm-firsatlar', title: 'Opportunities', caption: 'Opportunity list and sales pipeline — each opportunity\'s stage, value and win probability.' },
          ],
        },
        {
          unit: 'Presales / Technical',
          basis:
            'The technical team prepares the bill of materials (BoM) and cost tied to the opportunity; once approved it hands off to procurement automatically. Proposal margin takes shape on this screen.',
          shots: [
            { slot: '07-presales-bom', title: 'BoM & Design', caption: 'Bill of materials, unit costs, total cost and proposal margin; hand-off status.' },
          ],
        },
        {
          unit: 'Procurement',
          basis:
            'BoMs handed off from Presales become purchase requests, and requests become purchase orders (PO). Every step is tracked with its status and pending approval.',
          shots: [
            { slot: '08-satinalma', title: 'Procurement', caption: 'Request count, PO value, delivery count and pending approvals — grouped by status.' },
          ],
        },
        {
          unit: 'Finance',
          basis:
            'As contracts and projects progress, invoice lines are created. Receivables ageing, collections and letter-of-guarantee expiries are consolidated by currency on one panel.',
          shots: [
            { slot: '09-finans', title: 'Finance', caption: 'Invoices issued, invoiced amount, total receivables; receivables–collections–overdue breakdown.' },
          ],
        },
        {
          unit: 'Contracts & Legal',
          basis:
            'A won tender drops into the contract process; when signature completes, the project record opens itself. Legal cases and file deadlines live in the same module on a separate tab.',
          shots: [
            { slot: '10-sozlesme-yonetimi', title: 'Contract Management', caption: 'Contract-ready items, document completion status, contract value and deadline alerts; Legal tab.' },
          ],
        },
        {
          unit: 'Project Management',
          basis:
            'Every signed contract becomes a project. Milestones, planned vs. actual margin and progress percentage are tracked; delays are escalated to management automatically.',
          shots: [
            { slot: '11-proje-yonetimi', title: 'Project Management', caption: 'Active / completed project count, average progress, project status distribution and upcoming milestones.' },
          ],
        },
        {
          unit: 'Professional Services',
          basis:
            'Installation, repair and maintenance work orders are managed in one unit, from dispatch to close-out. The technician sees their own weekly schedule; managers track team capacity and customer satisfaction.',
          shots: [
            { slot: '17-is-emirleri', title: 'Work Orders', caption: 'Status flow (DRAFT→SCHEDULED→IN_PROGRESS→COMPLETED), SLA badges and close-out proof.' },
            { slot: '18-haftalik-takvim', title: 'Weekly Technician Calendar', caption: 'Weekly field-team distribution; the dispatch screen shows each technician\'s current open-job count.' },
            { slot: '19-ekip-utilizasyonu', title: 'Team Utilization', caption: 'Monthly % utilization, SLA performance and average CSAT, summarized with a bar chart.' },
          ],
        },
        {
          unit: 'Corporate Governance',
          basis:
            'Lessons learned, a risk & opportunity register (1–25 matrix), corporate KPI targets and external-document records — with tenant-specific, atomically-sequenced automatic document numbering.',
          shots: [
            { slot: '13-genel-hususlar', title: 'Governance Registers', caption: 'Risk & opportunity matrix, lessons-learned register, corporate KPI register and external-document register.' },
          ],
        },
        {
          unit: 'Process & Audit Transparency',
          basis:
            'Every create/update/approve/hand-off event in the system is written to a timestamped audit trail. How processes are designed — and every decision of the virtual agents that fill empty seats — is visible and reversible.',
          shots: [
            { slot: '14-denetim-izi', title: 'Audit Trail', caption: 'Timestamped event stream; filter by entity type and action, human/agent actor distinction.' },
            { slot: '15-sanal-agentlar', title: 'Virtual Agents', caption: 'Add-on catalog, advisory/autonomous mode switch, run history and pending ratification counter.' },
            { slot: '16-surec-tasarimcisi', title: 'Process Designer', caption: 'Responsible unit, approval type, delegate assignment and skip-logic preview for each stage.' },
          ],
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently Asked Questions',
      subtitle: 'The questions we hear most about Enflow — answered here before you ever need a demo.',
      backLabel: 'Back to home',
      items: [
        {
          q: 'What exactly is Enflow, and who is it for?',
          a: 'Enflow is an enterprise platform that chains the entire B2B process — from the first field visit to a CRM opportunity, proposal and tender, contract and project, procurement, and finally invoicing and collection — into one system. Sales, presales, procurement, finance, legal, tender/bid management and project management units, plus senior management, all work on the same chain.',
        },
        {
          q: 'Which processes does Enflow chain together?',
          a: 'Visit → CRM (opportunity) → Presales (BoM/cost) → proposal & negotiation → [tender/bid management] → contract (signature) → project → procurement → finance (invoicing & collection). When one stage closes, the next stage\'s record opens itself — nothing is moved by hand between units.',
        },
        {
          q: 'Do the virtual agents that fill empty seats make autonomous decisions?',
          a: 'No. On finance and legal matters, agents only recommend — the decision always stays with an authorized person. Only actions flagged as reversible run automatically, each producing its own audit record, and every one can later be challenged and rolled back.',
        },
        {
          q: 'How secure is our data, and how is the multi-tenant structure isolated?',
          a: 'Every company\'s data is fully isolated; sensitive fields such as IBAN, tax ID and API keys are encrypted with a company-specific key. Every create/update/approve/hand-off event is written to a timestamped audit trail, and every record is explicitly tagged with who created it — human or agent.',
        },
        {
          q: 'How does pricing work?',
          a: 'We don\'t publish a price list on this site; we quote based on your employee count, number of units, and deployment preference (cloud or your own servers). The fastest way to get a number is to reach out via "Request a Demo" below.',
        },
        {
          q: 'Can we run Enflow on our own servers (on-premise), or is it cloud-only?',
          a: 'Both are possible. When you request a demo we ask whether your company has a server and whether it meets the software\'s requirements, because we support deployment on both our cloud and your own infrastructure.',
        },
        {
          q: 'How does the demo/trial process work?',
          a: 'Clicking "Request a Demo" opens a pre-filled email with a few short fields — company name, employee/unit count, and how long you\'d like to trial it. From there we schedule a preliminary call and set up the trial together.',
        },
        {
          q: 'What does the analytics and reporting side offer?',
          a: 'From the executive cockpit to per-unit reports, from growth analytics to the profitability & treasury engine, there are dozens of cockpit panels and analytics reports — see the full breakdown, with real product screens, on the Screen Tour and Analytics pages.',
        },
        {
          q: 'What is Enflow AI, and does the existing Enflow change?',
          a: 'Enflow AI v3.0.0 is an AI layer added on top of Enflow v2.5.0. The end-to-end flow, the role and permission structure and the approval chains are preserved exactly. What is new is an assistant that reads every module: instead of searching across screens you ask, and the assistant tells you which screen the answer came from.',
        },
        {
          q: 'Does our data go to an AI model? Can we use a local model?',
          a: 'The AI provider is not hard-coded; each company chooses its own provider with its own key. With a local model such as Ollama, LM Studio or vLLM, data never leaves the company. Whichever provider is chosen, record IDs and personal contact details are never sent to the model. The connected model\'s context length and speed are measured and settings adjust themselves accordingly.',
        },
        {
          q: 'Can the assistant change records or give approvals?',
          a: 'No. The assistant is read-only; it cannot create, change or approve records. Data a user cannot see on screen is invisible to the assistant too. Every assistant run is written to the audit trail with its tool usage; message content is not stored.',
        },
        {
          q: 'What happens if AI is switched off or not configured?',
          a: 'Enflow keeps working. All modules, approval chains and reports are independent of AI. Only the assistant and analysis features become unavailable, and the system says so clearly instead of silently falling back to sample data.',
        },
      ],
    },
    notFound: {
      eyebrow: '404',
      title: 'This page could not be found.',
      subtitle: 'The page you were looking for may have moved, or never existed. You can continue from here.',
      homeLabel: 'Back to home',
      links: [
        { href: '/en/product-tour/', label: 'Product Tour' },
        { href: '/en/analytics/', label: 'Analytics' },
        { href: '/en/faq/', label: 'FAQ' },
        { href: '/en/documents/', label: 'Resources' },
      ],
    },
    privacyPolicy: {
      eyebrow: 'Legal',
      title: 'Privacy Policy',
      subtitle: 'This page explains what data is processed, and how, when you visit the Enflow marketing site.',
      backLabel: 'Back to home',
      updatedLabel: 'Last updated',
      updated: '[UPDATE DATE — to be filled in before publishing]',
      draftNotice:
        'This page is a draft — the bracketed fields (legal entity name, address, company registry number, etc.) must be filled in with official information and reviewed by counsel before this page goes live.',
      sections: [
        {
          heading: 'Data controller',
          body:
            'The data controller for this website (www.enflow.com.tr) is [LEGAL ENTITY NAME] ("Enflow", "we"). Address: [ADDRESS]. Company registry number: [REGISTRY NUMBER]. Contact: info@enflow.com.tr.',
        },
        {
          heading: 'What data we collect',
          body:
            'This site does not run its own form. Clicking "Request a Demo" opens a pre-filled draft email, addressed to us (info@enflow.com.tr), in your own email client; whether you send it is entirely up to you, and any information you send (company name, contact details, etc.) reaches us directly by email — it is never stored in a database by this site.',
        },
        {
          heading: 'Cookies and tracking technologies',
          body:
            'This site\'s own code sets no cookies and uses no browser storage (localStorage). Traffic is measured with Vercel Web Analytics, which by default is cookieless and stores no identifier that personally identifies a visitor.',
        },
        {
          heading: 'Retention and transfer',
          body:
            'Information sent via "Request a Demo" is used only to plan the demo/trial process and is not shared with third parties. [Retention period and any cross-border transfer details to be added.]',
        },
        {
          heading: 'Data security',
          body:
            'This site stores or processes no visitor data on its own server — it consists entirely of static pages. The only information you share via "Request a Demo" is an email sent directly from your own email client to us (info@enflow.com.tr); it is never saved to a database by this site. The entire site is served over HTTPS (an encrypted connection). Our hosting infrastructure (Vercel) maintains industry-standard physical and technical security measures.',
        },
        {
          heading: 'In the event of a data breach',
          body:
            'If personal data is unlawfully obtained by others, we will notify the Turkish Data Protection Authority (KVKK) and the affected individuals as soon as we become aware, and no later than 72 hours, per Article 12 of Law No. 6698 and the Board\'s decision of 24 January 2019. [Internal response process and notification channel to be finalized and added here.]',
        },
        {
          heading: 'Your rights',
          body:
            'Depending on your jurisdiction (for Turkey, under KVKK Law No. 6698, Article 11), you generally have the right to learn whether your data is processed, request information about it, learn its purpose, know the third parties it is shared with, request correction of inaccurate data, and request its deletion where legally required. Send requests to info@enflow.com.tr.',
        },
        {
          heading: 'Changes',
          body: 'This policy may be updated; material changes will be posted on this page.',
        },
      ],
    },
    termsOfUse: {
      eyebrow: 'Legal',
      title: 'Terms of Use',
      subtitle: 'By using www.enflow.com.tr, you agree to the terms below.',
      backLabel: 'Back to home',
      updatedLabel: 'Last updated',
      updated: '[UPDATE DATE — to be filled in before publishing]',
      draftNotice:
        'This page is a draft — the bracketed fields must be filled in with official information and reviewed by counsel before this page goes live.',
      sections: [
        {
          heading: 'Scope',
          body:
            'These terms of use cover the www.enflow.com.tr marketing site, operated by [LEGAL ENTITY NAME] ("Enflow"). The site exists to present the Enflow software platform and handle demo requests; use of the Enflow software itself is governed by a separate license/service agreement.',
        },
        {
          heading: 'Intellectual property',
          body:
            'All text, design, logos, screenshots and other content on this site belong to, or are licensed to, [LEGAL ENTITY NAME]. None of it may be reproduced or distributed for commercial purposes without prior written permission.',
        },
        {
          heading: 'Screenshots and demo data',
          body:
            'Product screenshots on the Screen Tour and Analytics pages were captured from a demo environment with illustrative data; they contain no real customer, tender or institutional data.',
        },
        {
          heading: 'Disclaimer',
          body:
            'The site is provided "as is," with no express or implied warranty as to accuracy, currency, or fitness for a particular purpose. To the maximum extent permitted by applicable law, Enflow is not liable for direct or indirect damages arising from use of the site.',
        },
        {
          heading: 'External links',
          body: 'The site may link to third-party destinations such as LinkedIn, the Product Wiki, and the interactive demo preview. Enflow is not responsible for the content of those destinations.',
        },
        {
          heading: 'Governing law',
          body: 'These terms are governed by the laws of the Republic of Türkiye; disputes fall under the jurisdiction of [COMPETENT COURT].',
        },
        {
          heading: 'Changes',
          body: 'These terms may be updated without prior notice; the current version is always published on this page.',
        },
      ],
    },
    cta: {
      title: 'Let\'s find out where your process is broken.',
      subtitle: 'In a short demo, we\'ll show how your own process flows through the Enflow chain.',
      buttonLabel: 'Request a Demo',
      email: 'info@enflow.com.tr',
      emailSubject: 'We would like to install and test your software at our company on a trial basis.',
      emailBody:
        'Dear Sir/Madam,\n' +
        'We would like to test your software after a preliminary meeting at a scheduled time, based on the information below. Please confirm these details so we can plan accordingly.\n' +
        '\n' +
        'Company name:\n' +
        'Address:\n' +
        'Phone:\n' +
        'Email:\n' +
        '\n' +
        'Number of employees:\n' +
        'Number of units:\n' +
        '\n' +
        'Does your company have a server?\n' +
        'Can you meet the requirements for the software?\n' +
        '\n' +
        'How long do you plan to test the software?\n' +
        '\n' +
        'We kindly request that the necessary planning be made based on this information.',
    },
    footer: {
      text: 'Enflow — B2B Process & Operations Platform · Enflow AI v3.0.0',
      wikiLabel: 'Product Wiki',
      wikiHref: '/wiki/',
      linkedinLabel: 'Follow Enflow on LinkedIn',
      linkedinHref: 'https://www.linkedin.com/company/enflow-tr',
      privacyLabel: 'Privacy Policy',
      privacyHref: '/en/privacy-policy/',
      termsLabel: 'Terms of Use',
      termsHref: '/en/terms-of-use/',
    },
  },
};
