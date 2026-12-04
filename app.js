(() => {
  const $ = id => document.getElementById(id);
  const state = { system: "pi" };
  const weeks = Array.from({length:44}, (_,i)=>`Minggu ${i+1}`);
  $("week").innerHTML = weeks.map((w,i)=>`<option value="${i+1}">${w}</option>`).join("");
  $("competency").innerHTML = window.KP2027_COMPETENCIES.map(x=>`<option>${x}</option>`).join("");
  $("date").value = new Date().toISOString().slice(0,10);

  function scriptMode() {
    if (state.system === "arab") return "arabic";
    if ($("subject").value === "mpak") return "rumi";
    return "jawi";
  }
  function setSystem(system) {
    state.system = system;
    document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.system===system));
    $("subject").innerHTML = system==="pi"
      ? `<option value="kssm">Pendidikan Islam</option><option value="mpak">Pendidikan Islam MPAK</option>`
      : `<option value="arab">Bahasa Arab</option>`;
    $("level").value = system==="pi" ? "1" : "1";
    update();
  }
  function getRecord() {
    const level = $("level").value;
    const key = state.system==="pi" && $("subject").value==="mpak" ? `${level}mpak` : level;
    return (window.CURRICULUM_DATA[state.system]||{})[key] || null;
  }
  function fillSelect(id, values, placeholder) {
    const el=$(id), old=el.value;
    el.innerHTML=`<option value="">${placeholder}</option>` + values.map(v=>`<option>${escapeHtml(v)}</option>`).join("");
    if(values.includes(old)) el.value=old;
  }
  function update() {
    const isT1=$("level").value==="1";
    $("competencyWrap").hidden=!(state.system==="pi" && $("subject").value==="kssm" && isT1);
    $("dayName").textContent=$("date").value ? new Intl.DateTimeFormat("ms-MY",{weekday:"long"}).format(new Date($("date").value+"T12:00:00")) : "";
    const rec=getRecord();
    const fields=rec?.fields||[];
    fillSelect("field",fields.map(x=>x.name),"Pilih bidang / kemahiran");
    fillSelect("subfield",[],"Pilih subbidang / unit");
    fillSelect("topic",[],"Pilih tajuk daripada bahan RPT/DSKP");
    fillSelect("sk",[],"Pilih SK");
    fillSelect("sp",[],"Pilih SP");
    $("piLessonFields").hidden = state.system !== "pi";
    $("arabLessonFields").hidden = state.system !== "arab";
    $("sourceNotice").textContent=rec ? `Sumber: ${rec.source}. ${fields.length ? "Data dropdown yang tersedia dipaparkan." : "Rekod kandungan terperinci untuk tingkatan ini belum dimasukkan ke data.js; ruangan tidak akan diisi dengan kandungan rekaan."}` : "Sumber kurikulum belum dipadankan.";
    $("field").onchange=()=>{
      const f=fields.find(x=>x.name===$("field").value);
      const units=f?.units||[];
      fillSelect("subfield",units.map(x=>x.name),"Pilih subbidang / unit");
      fillSelect("topic",[],"Pilih tajuk"); fillSelect("sk",[],"Pilih SK"); fillSelect("sp",[],"Pilih SP");
    };
    $("subfield").onchange=()=>{
      const f=fields.find(x=>x.name===$("field").value);
      const u=f?.units?.find(x=>x.name===$("subfield").value);
      fillSelect("topic",u?.topics||[],"Pilih tajuk");
      fillSelect("sk",u?.sk||[],"Pilih SK");
      fillSelect("sp",u?.sp||[],"Pilih SP");
    };
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function val(id){return $(id).value.trim();}
  function recordText() {
    const mode=scriptMode();
    const isRtl=mode!=="rumi";
    const title=state.system==="pi" ? (val("subject")==="mpak"?"Pendidikan Islam MPAK":"Pendidikan Islam") : "اللغة العربية";
    const items=[
      ["Nama Guru",val("teacher")],["Mata Pelajaran",title],["Tingkatan",`Tingkatan ${val("level")}`],
      ["Kelas",val("className")],["Minggu",`${val("week")} / 44`],["Tarikh",val("date")],
      ["Hari",$("dayName").textContent],["Masa",`${val("startTime")} – ${val("endTime")}`],
      ...(state.system==="pi"&&val("subject")==="kssm"&&val("level")==="1"?[["Kompetensi KP2027",val("competency")]]:[]),
      ["Bidang / kemahiran",val("field")],["Subbidang / unit",val("subfield")],["Tajuk",val("topic")],
      ["Standard Kandungan",val("sk")],["Standard Pembelajaran",val("sp")],
      ["Objektif",val("objectives")],
      ...(state.system==="pi" ? [
        ["Set Induksi",val("induction")],["Langkah 1",val("step1")],["Langkah 2",val("step2")],
        ["Langkah 3",val("step3")],["Langkah 4",val("step4")],
        ["Penilaian / Pentaksiran",val("assessment")],["Rumusan",val("summary")],["Refleksi",val("reflection")]
      ] : [
        ["أنشطة التعليم والتعلم",val("activities")],["التقويم",val("arabAssessment")],["التأمل",val("arabReflection")]
      ])
    ];
    return {mode,title,items,isRtl};
  }
  function renderPrint() {
    const d=recordText();
    const rows=d.items.filter(x=>x[1]).map(([k,v])=>`<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v).replace(/\n/g,"<br>")}</td></tr>`).join("");
    $("printArea").innerHTML=`
      <article class="print-sheet ${d.isRtl?"rtl-content":""}" lang="${d.mode==="arabic"?"ar":"ms"}" dir="${d.isRtl?"rtl":"ltr"}">
        <img class="print-header" src="header-rph.png" alt="Header RPH SMK Munshi Abdullah">
        <table class="meta-table">${rows}</table>
        <div class="signature-row"><span>Disediakan oleh: ____________________</span><span>Disemak oleh: ____________________</span></div>
      </article>`;
    $("printArea").scrollIntoView({behavior:"smooth",block:"start"});
  }
  document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>setSystem(b.dataset.system)));
  ["level","subject","date"].forEach(id=>$(id).addEventListener("change",update));
  $("previewBtn").addEventListener("click",renderPrint);
  $("printBtn").addEventListener("click",()=>{renderPrint();setTimeout(()=>window.print(),250);});
  $("downloadBtn").addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(recordText(),null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="RPH-"+state.system+"-T"+val("level")+".json";a.click();URL.revokeObjectURL(a.href);
  });
  $("driveBtn").addEventListener("click",()=>alert("Sambungan Google Drive belum dikonfigurasi. Masukkan OAuth Client ID dan aktifkan Google Drive API sebelum mengaktifkan butang ini."));
  setSystem("pi");
})();
