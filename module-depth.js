// Pendalaman materi: penjelasan lanjutan, soal terbimbing, ringkasan, dan soal kuis tambahan.
// Setiap mata pelajaran punya file depth-*.js sendiri yang memanggil addDepth({...}).
function addDepth(entries) {
  for (const [id, depth] of Object.entries(entries)) {
    const lesson = lessons.find(item => item.id === id);
    if (!lesson) throw new Error('addDepth: modul tidak dikenal ' + id);
    if (lesson.depthAdded) throw new Error('addDepth: modul sudah diperdalam ' + id);
    lesson.depthAdded = true;
    if (depth.explain) lesson.material = [...lesson.material, ...depth.explain];
    if (depth.examples) lesson.examples = depth.examples;
    if (depth.summary) lesson.summary = depth.summary;
    if (depth.quiz) lesson.quiz = [...lesson.quiz, ...depth.quiz];
  }
}
