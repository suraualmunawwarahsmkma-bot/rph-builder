// Data dropdown berasaskan sumber yang dimuat naik.
// Tambah rekod dalam CURRICULUM_DATA mengikut format contoh di bawah.
// Jangan reka atau ubah SK/SP yang tiada dalam RPT/DSKP asal.
window.CURRICULUM_DATA = {
  pi: {
    1: { source: "RPT Pendidikan Islam Tingkatan 1 KP2027 (Kumpulan A)", year: "2027",
      fields: [
        {name:"القرءان", units:[{name:"ايات باچاءن دان حفظن", topics:["سورة البقرة آيات 1 hingga 5"], sk:["1.0 القرآن"], sp:["1.1.1 ممباچ دان مڠحفظ ايات 1 هيڠݢ 5 سورة البقرة دڠن بتول، برتجويد دان لنچر سرتا مڽاتاکن مقصود ايات."]}]},
        {name:"حديث", units:[{name:"حديث باچاءن دان فهمن", topics:["كأوتاماءن نية"], sk:["2.0 حديث"], sp:["2.1.1 كأوتاماءن نية"]}]},
        {name:"عقيدة", units:[{name:"ركن ايمان، صيفت الله دان الأسماء الحسنى", topics:["عقيدة إسلام"], sk:["3.0 عقيدة"], sp:["3.1.1 عقيدة إسلام"]}]},
        {name:"فقه", units:[{name:"كونسيڤ عبادة دان جنيس حكوم", topics:["كونسيڤ عبادة دان جنيس حكوم"], sk:["4.0 فقه"], sp:["4.1.1 كونسيڤ عبادة دان جنيس حكوم"]}]},
        {name:"اخالق دان تصوف", units:[{name:"ڤڠنلن اساس اخالق دان تصوف", topics:["كونسيڤ اخالق دان تصوف دالم إسلام"], sk:["5.0 اخلاق دان تصوف"], sp:["5.1.1 كونسيڤ اخالق دان تصوف دالم إسلام"]}]}
      ]
    },
    2: {source:"RPT Pendidikan Islam Tingkatan 2 SM 2026",year:"2026",fields:[]},
    3: {source:"RPT Pendidikan Islam Tingkatan 3 SM 2026",year:"2026",fields:[]},
    4: {source:"RPT Pendidikan Islam Tingkatan 4 SM 2026",year:"2026",fields:[]},
    5: {source:"RPT Pendidikan Islam Tingkatan 5 SM 2026",year:"2026",fields:[]},
    "4mpak": {source:"RPT Pendidikan Islam MPAK Tingkatan 4 2026",year:"2026",fields:[]},
    "5mpak": {source:"RPT Pendidikan Islam MPAK Tingkatan 5 2026",year:"2026",fields:[]}
  },
  arab: {
    1: {source:"RPT Bahasa Arab Tingkatan 1 KP2027 (Kumpulan B)",year:"2027",fields:[
      {name:"الاستماع",units:[{name:"الاستماع",topics:["الاستماع إلى العبارات والجمل البسيطة"],sk:["1.0 الاستماع"],sp:["1.1.1 القدرة على الاستماع إلى العبارات والجمل البسيطة استماعا جيدا"]}]},
      {name:"الكلام",units:[{name:"الكلام",topics:[],sk:[],sp:[]}]},
      {name:"القراءة",units:[{name:"القراءة",topics:[],sk:[],sp:[]}]},
      {name:"الكتابة",units:[{name:"الكتابة",topics:[],sk:[],sp:[]}]}
    ]},
    2:{source:"RPT Bahasa Arab Tingkatan 2 2026",year:"2026",fields:[]},
    3:{source:"RPT Bahasa Arab Tingkatan 3 2026",year:"2026",fields:[]},
    4:{source:"RPT Bahasa Arab Tingkatan 4 2026",year:"2026",fields:[]},
    5:{source:"DSKP Bahasa Arab Tingkatan 4 dan 5 KSSM 2018 (SK/SP; bukan agihan RPT mingguan)",year:"2018",fields:[]}
  }
};

window.KP2027_COMPETENCIES = [
 "Kompetensi Perkembangan Diri","Kompetensi Komunikasi","Kompetensi Tanggungjawab",
 "Kompetensi Fasih Digital","Kompetensi Literasi Pelbagai","Kompetensi Kemahiran Berfikir",
 "Kompetensi Pembelajaran Sepanjang Hayat"
];
