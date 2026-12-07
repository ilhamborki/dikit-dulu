'use strict';

{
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
  for (const [subject,level,title,concept,example,steps,pitfall,questions,lang,audio] of [...remainingLanguage,...remainingSchool]) {
    const topic = key({subject,level,title});
    if (!expected.delete(topic)) throw Error('Topik tidak terdaftar atau ganda: ' + topic);
    if (!concept || !example || steps.length !== 3 || steps.some(step => !step) || !pitfall ||
      questions.length !== 3 || questions.some(([q,right,wrong,reason]) => !q || !right || !wrong || !reason || right === wrong)) {
      throw Error('Isi modul belum lengkap: ' + topic);
    }
    const id = [subject,level,title].map(slug).join('-');
    if (identifiers.has(id)) throw Error('Tautan modul ganda: ' + id);
    identifiers.add(id);
    const [first,...checks] = questions;
    const [question,right,wrong,reason] = first;
    const track = lessons.filter(lesson => lesson.subject === subject && lesson.level === level);
    const order = Math.max(-1,...track.map((lesson,index) => lesson.order ?? index)) + 1;
    lessons.push({id,subject,level,title,order,goal:'Pelajari ' + title.toLocaleLowerCase('id') + ' melalui contoh dan latihan.',
      material:[concept],example,steps,pitfall,
      practice:[question,[wrong,right],['Coba baca petunjuk pada contoh, lalu pilih kembali.','Tepat. ' + reason],1],
      quiz:checks.map(([q,a,b,explanation],index) => index === 0 ? [q,[a,b],0,explanation] : [q,[b,a],1,explanation]),
      ...(lang ? {lang,audio} : {})});
  }
  roadmapTopics.splice(0,roadmapTopics.length,...expected.values());
}
