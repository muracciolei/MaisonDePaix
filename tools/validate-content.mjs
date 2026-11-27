// Validación rápida del contenido didáctico. Uso: node tools/validate-content.mjs
import { COURSE, TIPS, LEVEL_NAMES } from '../js/content.js';

const errors = [];
const ids = new Set();
const exerciseIds = new Set();
let exercises = 0;
let lessons = 0;

const check = (condition, message) => { if (!condition) errors.push(message); };

check(Array.isArray(COURSE?.units), 'COURSE.units debe ser un array');
check(Array.isArray(TIPS) && TIPS.length > 0, 'TIPS debe tener frases');
check(Array.isArray(LEVEL_NAMES) && LEVEL_NAMES.length > 0, 'LEVEL_NAMES debe tener niveles');

for (const unit of COURSE.units) {
  check(Boolean(unit.id) && !ids.has(unit.id), `ID de unidad inválido/duplicado: ${unit.id}`);
  ids.add(unit.id);
  check(Array.isArray(unit.lessons) && unit.lessons.length > 0, `Unidad ${unit.id} sin lecciones`);
  for (const lesson of unit.lessons || []) {
    lessons += 1;
    check(Boolean(lesson.id) && !ids.has(lesson.id), `ID de lección inválido/duplicado: ${lesson.id}`);
    ids.add(lesson.id);
    check(Array.isArray(lesson.exercises) && lesson.exercises.length >= 3, `Lección ${lesson.id} con pocos ejercicios`);
    for (const ex of lesson.exercises || []) {
      exercises += 1;
      const where = `Ejercicio ${ex.id} (${lesson.id})`;
      check(Boolean(ex.id) && !exerciseIds.has(ex.id), `${where}: ID duplicado o vacío`);
      exerciseIds.add(ex.id);
      check(Boolean(ex.prompt), `${where}: falta prompt`);
      check(['choice', 'write', 'bank', 'listen', 'match'].includes(ex.type), `${where}: tipo desconocido ${ex.type}`);

      if (ex.type === 'choice' || ex.type === 'listen') {
        check(Array.isArray(ex.options) && ex.options.length >= 2, `${where}: opciones inválidas`);
        check(Number.isInteger(ex.answer) && ex.answer >= 0 && ex.answer < ex.options.length, `${where}: answer fuera de rango`);
        if (ex.type === 'listen') check(Boolean(ex.audioText), `${where}: falta audioText`);
      }
      if (ex.type === 'write') {
        check(Boolean(ex.answer), `${where}: falta answer`);
        check(!ex.alternatives || Array.isArray(ex.alternatives), `${where}: alternatives debe ser array`);
      }
      if (ex.type === 'bank') {
        check(Boolean(ex.answer), `${where}: falta answer`);
        check(Array.isArray(ex.tokens) && ex.tokens.length <= 9, `${where}: tokens inválidos`);
        const answerWords = ex.answer.toLowerCase().replace(/[.,!?¿¡]/g, '').split(/\s+/);
        const tokenWords = (ex.tokens || []).map((t) => t.toLowerCase());
        for (const word of answerWords) {
          check(tokenWords.includes(word), `${where}: la palabra "${word}" no está en tokens`);
        }
      }
      if (ex.type === 'match') {
        check(Array.isArray(ex.pairs) && ex.pairs.length >= 3 && ex.pairs.length <= 5, `${where}: pairs inválidos`);
        for (const pair of ex.pairs || []) check(Array.isArray(pair) && pair.length === 2, `${where}: par mal formado`);
      }
    }
  }
}

console.log(`Unidades: ${COURSE.units.length} · Lecciones: ${lessons} · Ejercicios: ${exercises} · Tips: ${TIPS.length}`);
if (errors.length) {
  console.error(`\n${errors.length} problemas:`);
  for (const error of errors.slice(0, 40)) console.error(` - ${error}`);
  process.exit(1);
}
console.log('✅ Contenido válido');
