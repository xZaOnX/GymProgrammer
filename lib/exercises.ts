import { Exercise, MuscleGroup, muscleGroups } from "@/types/workout";

export const exercises: Exercise[] = [
  {
    id: "bench-press",
    name: "Bench Press",
    muscleGroup: "Göğüs",
    equipment: "Barbell, bench",
    difficulty: "Orta",
    description: "Göğüs, ön omuz ve triceps odaklı temel itiş hareketi.",
    tips: "Kürek kemiklerini sabitle, barı kontrollü indir ve ayaklarını zemine bastır.",
    alternatives: ["Dumbbell Press", "Push-up", "Machine Chest Press"]
  },
  {
    id: "incline-dumbbell-press",
    name: "Incline Dumbbell Press",
    muscleGroup: "Göğüs",
    equipment: "Dumbbell, eğimli bench",
    difficulty: "Orta",
    description: "Üst göğüs ve ön omuz aktivasyonunu artıran press varyasyonu.",
    tips: "Dirsekleri çok açmadan dumbbell'ları göğüs hizasına indir.",
    alternatives: ["Incline Barbell Press", "Low Cable Fly", "Push-up"]
  },
  {
    id: "cable-fly",
    name: "Cable Fly",
    muscleGroup: "Göğüs",
    equipment: "Cable station",
    difficulty: "Başlangıç",
    description: "Göğüs kasını kontrollü germe ve sıkıştırma ile çalıştırır.",
    tips: "Dirsek açısını sabit tut, hareketi omuzdan değil göğüsten kapat.",
    alternatives: ["Dumbbell Fly", "Pec Deck", "Push-up"]
  },
  {
    id: "push-up",
    name: "Push-up",
    muscleGroup: "Göğüs",
    equipment: "Vücut ağırlığı",
    difficulty: "Başlangıç",
    description: "Ekipmansız göğüs, triceps ve core egzersizi.",
    tips: "Gövdeyi tek çizgide tut ve göğsü yere kontrollü yaklaştır.",
    alternatives: ["Incline Push-up", "Bench Press", "Machine Chest Press"]
  },
  {
    id: "incline-barbell-press",
    name: "Incline Barbell Press",
    muscleGroup: "Göğüs",
    equipment: "Barbell, eğimli bench",
    difficulty: "Orta",
    description: "Üst göğüs odağını artıran barbell press varyasyonu.",
    tips: "Barı üst göğüs hizasına kontrollü indir ve omuzları geride tut.",
    alternatives: ["Incline Dumbbell Press", "Machine Chest Press", "Low Cable Fly"]
  },
  {
    id: "dumbbell-bench-press",
    name: "Dumbbell Bench Press",
    muscleGroup: "Göğüs",
    equipment: "Dumbbell, bench",
    difficulty: "Başlangıç",
    description: "Göğüs press hareketini daha geniş hareket açıklığıyla yapmanı sağlar.",
    tips: "Dumbbell'ları bilekleri düz tutarak indir ve tepede kontrollü yaklaştır.",
    alternatives: ["Bench Press", "Machine Chest Press", "Push-up"]
  },
  {
    id: "machine-chest-press",
    name: "Machine Chest Press",
    muscleGroup: "Göğüs",
    equipment: "Chest press machine",
    difficulty: "Başlangıç",
    description: "Sabit hatta ilerleyen, öğrenmesi kolay göğüs press hareketi.",
    tips: "Tutacakları göğüs hizasına ayarla ve omuzları öne düşürmeden it.",
    alternatives: ["Bench Press", "Dumbbell Bench Press", "Push-up"]
  },
  {
    id: "pec-deck",
    name: "Pec Deck",
    muscleGroup: "Göğüs",
    equipment: "Pec deck machine",
    difficulty: "Başlangıç",
    description: "Göğüs kasını izole eden makine fly hareketi.",
    tips: "Dirsekleri pedle aynı hizada tut ve hareketin sonunda göğsü sık.",
    alternatives: ["Cable Fly", "Dumbbell Fly", "Low Cable Fly"]
  },
  {
    id: "low-cable-fly",
    name: "Low Cable Fly",
    muscleGroup: "Göğüs",
    equipment: "Cable station",
    difficulty: "Orta",
    description: "Alt pozisyondan yukarı kapanarak üst göğüs vurgusu yapan fly.",
    tips: "Kolları hafif kırık tut, kabloları göğüs üstünde kontrollü birleştir.",
    alternatives: ["Incline Dumbbell Press", "Cable Fly", "Pec Deck"]
  },
  {
    id: "chest-dip",
    name: "Chest Dip",
    muscleGroup: "Göğüs",
    equipment: "Dip bar",
    difficulty: "İleri",
    description: "Göğüs ve triceps için vücut ağırlığıyla güçlü itiş hareketi.",
    tips: "Gövdeyi hafif öne eğ, omuzları kulaklara yaklaştırmadan kontrollü in.",
    alternatives: ["Push-up", "Bench Press", "Close-grip Bench Press"]
  },
  {
    id: "pull-up",
    name: "Pull-up",
    muscleGroup: "Sırt",
    equipment: "Bar",
    difficulty: "İleri",
    description: "Kanat, üst sırt ve biceps için güçlü dikey çekiş hareketi.",
    tips: "Boynu uzat, göğsü bara yaklaştır ve salınımı azalt.",
    alternatives: ["Assisted Pull-up", "Lat Pulldown", "Inverted Row"]
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    muscleGroup: "Sırt",
    equipment: "Pulldown machine",
    difficulty: "Başlangıç",
    description: "Kanat kaslarını hedefleyen kontrollü makine çekişi.",
    tips: "Barı enseye değil üst göğse çek, omuzları kulaklardan uzak tut.",
    alternatives: ["Pull-up", "Assisted Pull-up", "Straight-arm Pulldown"]
  },
  {
    id: "barbell-row",
    name: "Barbell Row",
    muscleGroup: "Sırt",
    equipment: "Barbell",
    difficulty: "Orta",
    description: "Orta sırt, lat ve arka omuz için yatay çekiş hareketi.",
    tips: "Bel pozisyonunu nötr tut ve barı karın altına çek.",
    alternatives: ["Dumbbell Row", "Seated Cable Row", "Chest-supported Row"]
  },
  {
    id: "seated-cable-row",
    name: "Seated Cable Row",
    muscleGroup: "Sırt",
    equipment: "Cable row",
    difficulty: "Başlangıç",
    description: "Sırt kalınlığı için stabil ve takip etmesi kolay çekiş egzersizi.",
    tips: "Geriye yaslanarak çekme; dirsekleri gövdeye yakın götür.",
    alternatives: ["Barbell Row", "Machine Row", "Dumbbell Row"]
  },
  {
    id: "dumbbell-row",
    name: "Dumbbell Row",
    muscleGroup: "Sırt",
    equipment: "Dumbbell, bench",
    difficulty: "Başlangıç",
    description: "Tek taraflı lat ve orta sırt çekiş hareketi.",
    tips: "Kalçayı sabit tut, dumbbell'ı dirsekle geriye çekiyormuş gibi kaldır.",
    alternatives: ["Barbell Row", "Seated Cable Row", "Chest-supported Row"]
  },
  {
    id: "chest-supported-row",
    name: "Chest-supported Row",
    muscleGroup: "Sırt",
    equipment: "Dumbbell veya machine",
    difficulty: "Başlangıç",
    description: "Bel yükünü azaltarak sırt kalınlığına odaklanan row.",
    tips: "Göğsü desteğe yasla ve omuzları geriye toplayarak çek.",
    alternatives: ["Dumbbell Row", "Machine Row", "Seated Cable Row"]
  },
  {
    id: "t-bar-row",
    name: "T-bar Row",
    muscleGroup: "Sırt",
    equipment: "T-bar machine veya barbell",
    difficulty: "Orta",
    description: "Orta sırt ve lat kaslarını ağır yükle çalıştıran row varyasyonu.",
    tips: "Belini nötr tut, göğsü açık bırak ve ağırlığı gövdeye doğru çek.",
    alternatives: ["Barbell Row", "Chest-supported Row", "Machine Row"]
  },
  {
    id: "straight-arm-pulldown",
    name: "Straight-arm Pulldown",
    muscleGroup: "Sırt",
    equipment: "Cable station",
    difficulty: "Başlangıç",
    description: "Lat kasını dirsek bükmeden izole eden kablo hareketi.",
    tips: "Kolları hafif kırık tut, barı kalçaya doğru indirirken latı sık.",
    alternatives: ["Lat Pulldown", "Pull-up", "Cable Row"]
  },
  {
    id: "inverted-row",
    name: "Inverted Row",
    muscleGroup: "Sırt",
    equipment: "Bar",
    difficulty: "Başlangıç",
    description: "Vücut ağırlığıyla yapılan yatay çekiş hareketi.",
    tips: "Gövdeyi düz tut, göğsü bara yaklaştır ve kontrollü geri in.",
    alternatives: ["Pull-up", "Seated Cable Row", "Dumbbell Row"]
  },
  {
    id: "machine-row",
    name: "Machine Row",
    muscleGroup: "Sırt",
    equipment: "Row machine",
    difficulty: "Başlangıç",
    description: "Sabit gövde pozisyonuyla sırt çekişini kolay takip ettiren makine hareketi.",
    tips: "Göğsü pedden ayırma, dirsekleri geriye alırken kürek kemiklerini sık.",
    alternatives: ["Seated Cable Row", "Chest-supported Row", "Dumbbell Row"]
  },
  {
    id: "shoulder-press",
    name: "Shoulder Press",
    muscleGroup: "Omuz",
    equipment: "Dumbbell veya barbell",
    difficulty: "Orta",
    description: "Ön ve yan omuz başlarını çalıştıran temel press hareketi.",
    tips: "Kaburgaları öne fırlatma, ağırlığı baş üstünde kontrollü kilitle.",
    alternatives: ["Machine Shoulder Press", "Arnold Press", "Pike Push-up"]
  },
  {
    id: "lateral-raise",
    name: "Lateral Raise",
    muscleGroup: "Omuz",
    equipment: "Dumbbell",
    difficulty: "Başlangıç",
    description: "Yan omuz gelişimi için izolasyon hareketi.",
    tips: "Ağırlığı savurma; bilekleri dirseklerden çok yukarı çıkarma.",
    alternatives: ["Cable Lateral Raise", "Machine Lateral Raise", "Upright Row"]
  },
  {
    id: "arnold-press",
    name: "Arnold Press",
    muscleGroup: "Omuz",
    equipment: "Dumbbell",
    difficulty: "Orta",
    description: "Ön ve yan omuz başlarını rotasyonla çalıştıran press varyasyonu.",
    tips: "Rotasyonu kontrollü yap ve bel boşluğunu abartmadan baş üstüne it.",
    alternatives: ["Shoulder Press", "Machine Shoulder Press", "Front Raise"]
  },
  {
    id: "rear-delt-fly",
    name: "Rear Delt Fly",
    muscleGroup: "Omuz",
    equipment: "Dumbbell veya machine",
    difficulty: "Başlangıç",
    description: "Arka omuz ve üst sırt kontrolünü geliştiren izolasyon hareketi.",
    tips: "Omuzları yukarı çekme, kolları yana açarken arka omuzu sık.",
    alternatives: ["Face Pull", "Reverse Pec Deck", "Cable Rear Delt Fly"]
  },
  {
    id: "face-pull",
    name: "Face Pull",
    muscleGroup: "Omuz",
    equipment: "Cable station",
    difficulty: "Başlangıç",
    description: "Arka omuz, rotator cuff ve üst sırt için kontrollü kablo çekişi.",
    tips: "İpi yüz hizasına çek, dirsekleri yüksek tut ve boynu öne uzatma.",
    alternatives: ["Rear Delt Fly", "Reverse Pec Deck", "Band Pull-apart"]
  },
  {
    id: "upright-row",
    name: "Upright Row",
    muscleGroup: "Omuz",
    equipment: "Barbell veya dumbbell",
    difficulty: "Orta",
    description: "Yan omuz ve trapez katkılı dikey çekiş hareketi.",
    tips: "Ağırlığı gövdeye yakın tut ve dirsekleri omuz hizasının çok üstüne zorlama.",
    alternatives: ["Lateral Raise", "Cable Lateral Raise", "High Pull"]
  },
  {
    id: "front-raise",
    name: "Front Raise",
    muscleGroup: "Omuz",
    equipment: "Dumbbell veya plate",
    difficulty: "Başlangıç",
    description: "Ön omuz başını izole eden kontrollü kaldırış hareketi.",
    tips: "Belden sallanma, ağırlığı omuz hizasına kadar kontrollü kaldır.",
    alternatives: ["Shoulder Press", "Arnold Press", "Cable Front Raise"]
  },
  {
    id: "cable-lateral-raise",
    name: "Cable Lateral Raise",
    muscleGroup: "Omuz",
    equipment: "Cable station",
    difficulty: "Orta",
    description: "Yan omuzda sürekli gerilim sağlayan lateral raise varyasyonu.",
    tips: "Kabloyu hafif arkadan başlat ve kolu kontrollü yana aç.",
    alternatives: ["Lateral Raise", "Machine Lateral Raise", "Upright Row"]
  },
  {
    id: "barbell-curl",
    name: "Barbell Curl",
    muscleGroup: "Biceps",
    equipment: "Barbell",
    difficulty: "Başlangıç",
    description: "Biceps için klasik ve yüklenmesi kolay curl hareketi.",
    tips: "Dirsekleri öne kaçırmadan barı kontrollü kaldır.",
    alternatives: ["EZ-bar Curl", "Dumbbell Curl", "Cable Curl"]
  },
  {
    id: "hammer-curl",
    name: "Hammer Curl",
    muscleGroup: "Biceps",
    equipment: "Dumbbell",
    difficulty: "Başlangıç",
    description: "Brachialis ve ön kol katkısıyla kol hacmini destekler.",
    tips: "Avuç içlerini birbirine baktır ve omuzdan sallanma.",
    alternatives: ["Rope Hammer Curl", "Cross-body Curl", "Dumbbell Curl"]
  },
  {
    id: "dumbbell-curl",
    name: "Dumbbell Curl",
    muscleGroup: "Biceps",
    equipment: "Dumbbell",
    difficulty: "Başlangıç",
    description: "Biceps için temel ve tek taraflı takip etmesi kolay curl.",
    tips: "Dirsekleri gövde yanında tut, bileği bükmeden kontrollü kaldır.",
    alternatives: ["Barbell Curl", "Cable Curl", "Incline Dumbbell Curl"]
  },
  {
    id: "incline-dumbbell-curl",
    name: "Incline Dumbbell Curl",
    muscleGroup: "Biceps",
    equipment: "Dumbbell, eğimli bench",
    difficulty: "Orta",
    description: "Biceps kasını esnemiş pozisyonda çalıştıran curl varyasyonu.",
    tips: "Omuzları bench üzerinde sabit tut ve dirsekleri geride bırak.",
    alternatives: ["Dumbbell Curl", "Preacher Curl", "Cable Curl"]
  },
  {
    id: "preacher-curl",
    name: "Preacher Curl",
    muscleGroup: "Biceps",
    equipment: "Preacher bench, EZ-bar",
    difficulty: "Orta",
    description: "Üst kolu sabitleyerek biceps izolasyonunu artırır.",
    tips: "Alt pozisyonda dirseği kilitleme, barı kontrollü indir.",
    alternatives: ["EZ-bar Curl", "Concentration Curl", "Cable Curl"]
  },
  {
    id: "cable-curl",
    name: "Cable Curl",
    muscleGroup: "Biceps",
    equipment: "Cable station",
    difficulty: "Başlangıç",
    description: "Biceps boyunca sürekli gerilim sağlayan kablo curl.",
    tips: "Omuzları sabit tut, barı veya ipi dirsekleri oynatmadan kaldır.",
    alternatives: ["Barbell Curl", "Dumbbell Curl", "Preacher Curl"]
  },
  {
    id: "concentration-curl",
    name: "Concentration Curl",
    muscleGroup: "Biceps",
    equipment: "Dumbbell",
    difficulty: "Başlangıç",
    description: "Tek kol biceps kontrolü ve sıkıştırma odağı sağlayan curl.",
    tips: "Üst kolu bacağına sabitle ve tekrarları acele etmeden tamamla.",
    alternatives: ["Dumbbell Curl", "Preacher Curl", "Cable Curl"]
  },
  {
    id: "triceps-pushdown",
    name: "Triceps Pushdown",
    muscleGroup: "Triceps",
    equipment: "Cable station",
    difficulty: "Başlangıç",
    description: "Triceps için kolay öğrenilen kablo izolasyonu.",
    tips: "Dirsekleri sabitle, ipi veya barı aşağıda tam sıkıştır.",
    alternatives: ["Rope Pushdown", "Close-grip Push-up", "Dip"]
  },
  {
    id: "skull-crusher",
    name: "Skull Crusher",
    muscleGroup: "Triceps",
    equipment: "EZ-bar veya dumbbell",
    difficulty: "Orta",
    description: "Triceps uzun başını vurgulayan yatarak extension hareketi.",
    tips: "Dirsekleri çok açmadan ağırlığı kontrollü indir.",
    alternatives: ["Overhead Triceps Extension", "Cable Extension", "Close-grip Bench Press"]
  },
  {
    id: "rope-pushdown",
    name: "Rope Pushdown",
    muscleGroup: "Triceps",
    equipment: "Cable station",
    difficulty: "Başlangıç",
    description: "İp aparatıyla triceps sıkıştırmasını kolay hissettiren pushdown.",
    tips: "Dirsekleri gövde yanında sabitle ve aşağıda ipi hafif dışa aç.",
    alternatives: ["Triceps Pushdown", "Cable Extension", "Diamond Push-up"]
  },
  {
    id: "overhead-triceps-extension",
    name: "Overhead Triceps Extension",
    muscleGroup: "Triceps",
    equipment: "Dumbbell veya cable station",
    difficulty: "Orta",
    description: "Triceps uzun başını baş üstü pozisyonda çalıştırır.",
    tips: "Dirsekleri çok yana açma, ağırlığı baş arkasına kontrollü indir.",
    alternatives: ["Skull Crusher", "Cable Overhead Extension", "Rope Pushdown"]
  },
  {
    id: "close-grip-bench-press",
    name: "Close-grip Bench Press",
    muscleGroup: "Triceps",
    equipment: "Barbell, bench",
    difficulty: "Orta",
    description: "Triceps ağırlıklı yatay itiş ve yüklenebilir güç hareketi.",
    tips: "Tutuşu omuz genişliğine yakın tut, dirsekleri gövdeye yakın indir.",
    alternatives: ["Dip", "Skull Crusher", "Diamond Push-up"]
  },
  {
    id: "triceps-dip",
    name: "Triceps Dip",
    muscleGroup: "Triceps",
    equipment: "Dip bar veya bench",
    difficulty: "Orta",
    description: "Triceps ve göğüs katkısıyla yapılan vücut ağırlığı itişi.",
    tips: "Omuzları kulaklardan uzak tut, inişi kontrol et ve dirsekleri kilitleme.",
    alternatives: ["Close-grip Bench Press", "Rope Pushdown", "Diamond Push-up"]
  },
  {
    id: "cable-overhead-extension",
    name: "Cable Overhead Extension",
    muscleGroup: "Triceps",
    equipment: "Cable station",
    difficulty: "Orta",
    description: "Baş üstü pozisyonda sürekli gerilimli triceps extension.",
    tips: "Gövdeyi sabit tut, dirsekleri ileri bakacak şekilde kontrol et.",
    alternatives: ["Overhead Triceps Extension", "Skull Crusher", "Rope Pushdown"]
  },
  {
    id: "diamond-push-up",
    name: "Diamond Push-up",
    muscleGroup: "Triceps",
    equipment: "Vücut ağırlığı",
    difficulty: "Orta",
    description: "Dar el pozisyonuyla triceps vurgusunu artıran push-up.",
    tips: "Gövdeyi düz tut, dirsekleri kontrolsüz dışa açmadan in.",
    alternatives: ["Close-grip Bench Press", "Triceps Dip", "Rope Pushdown"]
  },
  {
    id: "squat",
    name: "Squat",
    muscleGroup: "Bacak",
    equipment: "Barbell",
    difficulty: "Orta",
    description: "Quadriceps, kalça ve core için ana alt vücut hareketi.",
    tips: "Dizleri ayak yönünde takip ettir, gövdeyi kontrollü tut.",
    alternatives: ["Goblet Squat", "Leg Press", "Hack Squat"]
  },
  {
    id: "leg-press",
    name: "Leg Press",
    muscleGroup: "Bacak",
    equipment: "Leg press machine",
    difficulty: "Başlangıç",
    description: "Bacak kaslarını stabil bir düzlemde yüklemeyi sağlar.",
    tips: "Belini pedden ayırma, dizleri kilitlemeden tekrarları tamamla.",
    alternatives: ["Squat", "Hack Squat", "Lunge"]
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift",
    muscleGroup: "Bacak",
    equipment: "Barbell veya dumbbell",
    difficulty: "Orta",
    description: "Hamstring ve kalça odaklı kalça menteşesi hareketi.",
    tips: "Sırtı nötr tut, dizleri hafif kır ve kalçayı geriye gönder.",
    alternatives: ["Good Morning", "Hip Thrust", "Leg Curl"]
  },
  {
    id: "leg-curl",
    name: "Leg Curl",
    muscleGroup: "Bacak",
    equipment: "Leg curl machine",
    difficulty: "Başlangıç",
    description: "Hamstring kaslarını izole eden makine egzersizi.",
    tips: "Kalçayı pedden kaldırmadan kontrollü sıkıştır.",
    alternatives: ["Romanian Deadlift", "Nordic Curl", "Stability Ball Curl"]
  },
  {
    id: "calf-raise",
    name: "Calf Raise",
    muscleGroup: "Bacak",
    equipment: "Machine veya dumbbell",
    difficulty: "Başlangıç",
    description: "Baldır kaslarını yük altında çalıştırır.",
    tips: "Alt pozisyonda esnet, üstte kısa süre sık.",
    alternatives: ["Seated Calf Raise", "Standing Calf Raise", "Single-leg Calf Raise"]
  },
  {
    id: "deadlift",
    name: "Deadlift",
    muscleGroup: "Bacak",
    equipment: "Barbell",
    difficulty: "İleri",
    description: "Kalça, hamstring, sırt ve core katkılı temel hinge hareketi.",
    tips: "Barı vücuda yakın tut, sırtı nötr koru ve yerden iterek kalk.",
    alternatives: ["Romanian Deadlift", "Trap Bar Deadlift", "Hip Thrust"]
  },
  {
    id: "hip-thrust",
    name: "Hip Thrust",
    muscleGroup: "Bacak",
    equipment: "Barbell veya machine",
    difficulty: "Orta",
    description: "Kalça kaslarını yüksek yükle çalıştıran kalça extension hareketi.",
    tips: "Çeneyi hafif içeride tut, tepede beli aşırı bükmeden kalçayı sık.",
    alternatives: ["Glute Bridge", "Romanian Deadlift", "Cable Pull-through"]
  },
  {
    id: "bulgarian-split-squat",
    name: "Bulgarian Split Squat",
    muscleGroup: "Bacak",
    equipment: "Dumbbell, bench",
    difficulty: "Orta",
    description: "Tek bacak kuvveti, denge ve quadriceps-kalça çalışması.",
    tips: "Ön ayağı sabit tut, dizin ayak yönünü takip etsin.",
    alternatives: ["Lunge", "Step-up", "Leg Press"]
  },
  {
    id: "walking-lunge",
    name: "Walking Lunge",
    muscleGroup: "Bacak",
    equipment: "Dumbbell veya vücut ağırlığı",
    difficulty: "Başlangıç",
    description: "Tek bacak koordinasyonu ve alt vücut dayanıklılığı sağlar.",
    tips: "Adımı kontrollü at, gövdeyi dik tut ve dizleri içeri düşürme.",
    alternatives: ["Reverse Lunge", "Bulgarian Split Squat", "Step-up"]
  },
  {
    id: "hack-squat",
    name: "Hack Squat",
    muscleGroup: "Bacak",
    equipment: "Hack squat machine",
    difficulty: "Orta",
    description: "Quadriceps odağını artıran stabil makine squat varyasyonu.",
    tips: "Belini pede yasla, dizleri kilitlemeden kontrollü it.",
    alternatives: ["Squat", "Leg Press", "Goblet Squat"]
  },
  {
    id: "leg-extension",
    name: "Leg Extension",
    muscleGroup: "Bacak",
    equipment: "Leg extension machine",
    difficulty: "Başlangıç",
    description: "Quadriceps kasını izole eden makine egzersizi.",
    tips: "Ped ayarını bilek üstüne getir ve tepede kısa süre sık.",
    alternatives: ["Squat", "Hack Squat", "Leg Press"]
  },
  {
    id: "goblet-squat",
    name: "Goblet Squat",
    muscleGroup: "Bacak",
    equipment: "Dumbbell",
    difficulty: "Başlangıç",
    description: "Squat formunu öğrenmek için pratik dumbbell varyasyonu.",
    tips: "Ağırlığı göğüs önünde tut, dirsekleri dizlerin içine doğru indir.",
    alternatives: ["Squat", "Leg Press", "Walking Lunge"]
  },
  {
    id: "seated-calf-raise",
    name: "Seated Calf Raise",
    muscleGroup: "Bacak",
    equipment: "Seated calf machine",
    difficulty: "Başlangıç",
    description: "Baldır kaslarını oturarak ve kontrollü aralıkta çalıştırır.",
    tips: "Alt pozisyonda acele etme, üstte ayak parmaklarına doğru yüksel.",
    alternatives: ["Calf Raise", "Standing Calf Raise", "Single-leg Calf Raise"]
  },
  {
    id: "plank",
    name: "Plank",
    muscleGroup: "Karın",
    equipment: "Vücut ağırlığı",
    difficulty: "Başlangıç",
    description: "Core stabilitesi ve gövde kontrolü için izometrik egzersiz.",
    tips: "Kalçayı düşürme, kaburgaları aşağıda ve nefesi kontrollü tut.",
    alternatives: ["Dead Bug", "Side Plank", "Hollow Hold"]
  },
  {
    id: "crunch",
    name: "Crunch",
    muscleGroup: "Karın",
    equipment: "Vücut ağırlığı",
    difficulty: "Başlangıç",
    description: "Üst karın odaklı kısa hareket açıklıklı egzersiz.",
    tips: "Boynu çekme; gövdeyi kaburgalardan yuvarlayarak kaldır.",
    alternatives: ["Cable Crunch", "Reverse Crunch", "Sit-up"]
  },
  {
    id: "hanging-leg-raise",
    name: "Hanging Leg Raise",
    muscleGroup: "Karın",
    equipment: "Bar",
    difficulty: "İleri",
    description: "Alt karın ve kalça fleksörlerini zorlayan asılı core hareketi.",
    tips: "Salınımı azalt, bacakları momentumla değil kontrollü kaldır.",
    alternatives: ["Captain's Chair Raise", "Reverse Crunch", "Knee Raise"]
  },
  {
    id: "dead-bug",
    name: "Dead Bug",
    muscleGroup: "Karın",
    equipment: "Vücut ağırlığı",
    difficulty: "Başlangıç",
    description: "Bel pozisyonunu koruyarak core kontrolünü geliştiren egzersiz.",
    tips: "Bel boşluğunu artırmadan karşı kol ve bacağı kontrollü uzat.",
    alternatives: ["Plank", "Bird Dog", "Pallof Press"]
  },
  {
    id: "side-plank",
    name: "Side Plank",
    muscleGroup: "Karın",
    equipment: "Vücut ağırlığı",
    difficulty: "Başlangıç",
    description: "Yan core ve gövde stabilitesini geliştiren izometrik hareket.",
    tips: "Kalçayı düşürme, omuz-dirsek hattını üst üste tut.",
    alternatives: ["Plank", "Pallof Press", "Suitcase Carry"]
  },
  {
    id: "reverse-crunch",
    name: "Reverse Crunch",
    muscleGroup: "Karın",
    equipment: "Vücut ağırlığı",
    difficulty: "Başlangıç",
    description: "Alt karın odağıyla pelvis kontrolünü çalıştırır.",
    tips: "Bacakları savurma, kalçayı zeminden kısa ve kontrollü kaldır.",
    alternatives: ["Crunch", "Hanging Leg Raise", "Knee Raise"]
  },
  {
    id: "cable-crunch",
    name: "Cable Crunch",
    muscleGroup: "Karın",
    equipment: "Cable station",
    difficulty: "Orta",
    description: "Karın kaslarını yüklenebilir şekilde çalıştıran kablo hareketi.",
    tips: "Kalçayı sabit tut, gövdeyi kaburgalardan aşağı yuvarla.",
    alternatives: ["Crunch", "Reverse Crunch", "Machine Crunch"]
  },
  {
    id: "russian-twist",
    name: "Russian Twist",
    muscleGroup: "Karın",
    equipment: "Vücut ağırlığı veya plate",
    difficulty: "Orta",
    description: "Rotasyon kontrolü ve oblik kasları için dinamik core hareketi.",
    tips: "Belden savrulma, rotasyonu kontrollü ve kısa aralıkta yap.",
    alternatives: ["Pallof Press", "Side Plank", "Cable Woodchop"]
  },
  {
    id: "mountain-climber",
    name: "Mountain Climber",
    muscleGroup: "Karın",
    equipment: "Vücut ağırlığı",
    difficulty: "Başlangıç",
    description: "Core stabilitesi ve kondisyonu birlikte çalıştıran hareket.",
    tips: "Omuzları ellerin üzerinde tut, kalçayı zıplatmadan dizleri çek.",
    alternatives: ["Plank", "High Knees", "Dead Bug"]
  },
  {
    id: "treadmill-run",
    name: "Treadmill Run",
    muscleGroup: "Kardiyo",
    equipment: "Treadmill",
    difficulty: "Başlangıç",
    description: "Koşu bandında tempo, interval veya eğim çalışması.",
    tips: "Adım ritmini koru, eğimi ve hızı hedefe göre kademeli artır.",
    alternatives: ["Outdoor Run", "Bike", "Rowing Machine"]
  },
  {
    id: "bike",
    name: "Bike",
    muscleGroup: "Kardiyo",
    equipment: "Stationary bike",
    difficulty: "Başlangıç",
    description: "Düşük eklem stresiyle kondisyon ve kalori harcaması sağlar.",
    tips: "Sele yüksekliğini ayarla ve kadansı sabit tut.",
    alternatives: ["Treadmill Run", "Elliptical", "Rowing Machine"]
  },
  {
    id: "rowing-machine",
    name: "Rowing Machine",
    muscleGroup: "Kardiyo",
    equipment: "Row ergometer",
    difficulty: "Orta",
    description: "Bacak, sırt ve kondisyonu birlikte çalıştıran kardiyo hareketi.",
    tips: "Sıralama bacak, gövde, kol; dönüşte kol, gövde, bacak olmalı.",
    alternatives: ["Bike", "SkiErg", "Treadmill Run"]
  },
  {
    id: "elliptical",
    name: "Elliptical",
    muscleGroup: "Kardiyo",
    equipment: "Elliptical machine",
    difficulty: "Başlangıç",
    description: "Düşük eklem stresiyle tam vücut ritimli kardiyo çalışması.",
    tips: "Gövdeyi dik tut, direnç ve tempoyu hedefe göre kademeli ayarla.",
    alternatives: ["Bike", "Treadmill Run", "Stair Climber"]
  },
  {
    id: "stair-climber",
    name: "Stair Climber",
    muscleGroup: "Kardiyo",
    equipment: "Stair climber",
    difficulty: "Orta",
    description: "Kalça, quadriceps ve kondisyonu merdiven temposuyla çalıştırır.",
    tips: "Kollara yüklenme, adımları kontrollü ve sabit ritimde tut.",
    alternatives: ["Treadmill Incline Walk", "Bike", "Elliptical"]
  },
  {
    id: "skierg",
    name: "SkiErg",
    muscleGroup: "Kardiyo",
    equipment: "SkiErg",
    difficulty: "Orta",
    description: "Üst vücut, core ve kondisyonu birlikte çalıştıran ergometre.",
    tips: "Kolları aşağı çekerken gövdeyi kontrollü kapat ve ritmi koru.",
    alternatives: ["Rowing Machine", "Battle Rope", "Bike"]
  },
  {
    id: "jump-rope",
    name: "Jump Rope",
    muscleGroup: "Kardiyo",
    equipment: "Jump rope",
    difficulty: "Orta",
    description: "Koordinasyon, ayak çabukluğu ve kardiyo kapasitesini geliştirir.",
    tips: "Zıplamayı küçük tut, ipi omuzdan değil bilekten çevir.",
    alternatives: ["Treadmill Run", "High Knees", "Bike"]
  },
  {
    id: "battle-rope",
    name: "Battle Rope",
    muscleGroup: "Kardiyo",
    equipment: "Battle rope",
    difficulty: "Orta",
    description: "Üst vücut dayanıklılığı ve kondisyon için interval hareketi.",
    tips: "Dizleri hafif kır, gövdeyi sabit tut ve dalgaları ritimli üret.",
    alternatives: ["SkiErg", "Rowing Machine", "Mountain Climber"]
  }
];

export const allMuscleGroups: MuscleGroup[] = [...muscleGroups];

export function getExerciseById(id: string) {
  return exercises.find((exercise) => exercise.id === id);
}

export function getExercisesByMuscleGroup(group: MuscleGroup | "Tümü") {
  if (group === "Tümü") {
    return exercises;
  }

  return exercises.filter((exercise) => exercise.muscleGroup === group);
}
