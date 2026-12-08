'use strict';

{
  const keepId = new Map([
    ['Matematika Wajib|Kelas 10|Matriks untuk penyajian data','matematika-wajib-kelas-11-matriks-untuk-penyajian-data'],
    ['Kimia|Kelas 10|Pengayaan: kimia hijau','kimia-kelas-10-kimia-hijau'],
    ['Kimia|Kelas 12|Pengayaan: larutan penyangga','kimia-kelas-12-larutan-penyangga'],
    ['Kimia|Kelas 12|Pengayaan: kelarutan','kimia-kelas-12-kelarutan'],
    ['Matematika Wajib|Kelas 10|Statistika dasar','matematika-wajib-kelas-10-statistika-dan-peluang-dasar']
  ]);
  const key = ({subject,level,title}) => JSON.stringify([subject,level,title]);
  const expected = new Map(roadmapTopics.map(topic => [key(topic),topic]));
  const slug = value => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const identifiers = new Set(lessons.map(lesson => lesson.id));
  const groups = new Map();
  for (const lesson of lessons) {
    const group = JSON.stringify([lesson.subject,lesson.level]);
    if (!groups.has(group)) groups.set(group,[]);
    groups.get(group).push(lesson);
  }
  for (const track of groups.values()) {
    track.sort((a,b) => (a.order ?? Infinity) - (b.order ?? Infinity));
    track.forEach((lesson,index) => { lesson.order = index; });
  }
  const usedNotes = new Set();
  for (const [subject,level,title,concept,example,steps,pitfall,questions,lang,audio] of [...remainingLanguage,...remainingSchool]) {
    const topic = key({subject,level,title});
    if (!expected.delete(topic)) throw Error('Topik tidak terdaftar atau ganda: ' + topic);
    if (!concept || !example || steps.length !== 3 || steps.some(step => !step) || !pitfall ||
      questions.length !== 3 || questions.some(([q,right,wrong,reason]) => !q || !right || !wrong || !reason || right === wrong)) {
      throw Error('Isi modul belum lengkap: ' + topic);
    }
    const id = keepId.get([subject,level,title].join('|')) ?? [subject,level,title].map(slug).join('-');
    const note = moduleNotes[id];
    if (note) usedNotes.add(id);
    if (identifiers.has(id)) throw Error('Tautan modul ganda: ' + id);
    identifiers.add(id);
    const [first,...checks] = questions;
    const [question,right,wrong,reason] = first;
    const track = lessons.filter(lesson => lesson.subject === subject && lesson.level === level);
    const order = Math.max(-1,...track.map((lesson,index) => lesson.order ?? index)) + 1;
    const goalTopic = keepId.has([subject,level,title].join('|')) ? title.replace(/^Pengayaan: /,'') : title;
    lessons.push({id,subject,level,title,order,goal:note?.goal ?? ('Pelajari ' + goalTopic.toLocaleLowerCase('id') + ' melalui contoh dan latihan.'),
      material:[concept],example,steps,pitfall,
      practice:[question,[wrong,right],[note?.wrong ?? 'Coba baca petunjuk pada contoh, lalu pilih kembali.','Tepat. ' + reason],1],
      quiz:checks.map(([q,a,b,explanation],index) => index === 0 ? [q,[a,b],0,explanation] : [q,[b,a],1,explanation]),
      ...(lang ? {lang,audio} : {})});
  }
  for (const key of Object.keys(moduleNotes)) {
    if (!usedNotes.has(key)) throw Error('Catatan modul tidak dipakai: ' + key);
  }
  for (const [id, afterId] of [
    ['fisika-vektor-gerak','fisika-kelas-10-membaca-grafik-hasil-pengukuran'],
    ['kimia-stoikiometri','kimia-kelas-10-hukum-dasar-kimia'],
    ['kimia-kelas-10-partikel-penyusun-materi','kimia-perubahan'],
    ['kimia-kelas-11-gaya-antarmolekul','kimia-ikatan'],
    ['kimia-kelas-12-sifat-koligatif-larutan','kimia-kelas-12-kelarutan'],
    ['biologi-kelas-10-virus-bakteri-dan-jamur','biologi'],
    ['fisika-kelas-12-teori-dasar-digital','fisika-kelas-12-listrik-dan-magnet'],
    ['matematika-wajib-kelas-10-sistem-pertidaksamaan-linear-dua-variabel','matematika-wajib-kelas-10-persamaan-dan-pertidaksamaan'],
    ['matematika-wajib-kelas-10-kuartil-dan-box-plot','matematika-wajib-kelas-10-statistika-dan-peluang-dasar'],
    ['matematika-wajib-kelas-12-peluang-dasar','matematika-wajib-kelas-12-aturan-pencacahan'],
    ['matematika-tingkat-lanjut-kelas-12-distribusi-binomial','mtl-distribusi-peluang'],
    ['matematika-tingkat-lanjut-kelas-12-distribusi-normal','matematika-tingkat-lanjut-kelas-12-distribusi-binomial']
  ]) {
    const module = lessons.find(lesson => lesson.id === id);
    const track = lessons.filter(lesson => lesson.subject === module.subject && lesson.level === module.level && lesson !== module)
      .sort((a,b) => a.order - b.order);
    const after = track.findIndex(lesson => lesson.id === afterId);
    if (after === -1) throw Error('Prasyarat tidak ditemukan: ' + afterId);
    track.splice(after + 1,0,module);
    track.forEach((lesson,index) => { lesson.order = index; });
  }
  roadmapTopics.splice(0,roadmapTopics.length,...expected.values());
}
