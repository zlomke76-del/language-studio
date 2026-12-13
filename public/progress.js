import {home,lesson} from './lesson.js';

const ids = new Set(lesson.map(item => item.id));
const known = values => Array.isArray(values) ? [...new Set(values.filter(x => ids.has(x)))] : [];

export function restoreProgress(saved) {
  const legacy = Number.isInteger(saved?.step) ? home.slice(0,Math.max(0,saved.step)).map(item=>item.id) : [];
  return {completed:known(saved?.completed ?? legacy), review:known(saved?.review)};
}

export function finishExercise(progress,id,assisted) {
  return {
    completed:known([...progress.completed,id]),
    review:known(assisted ? [...progress.review,id] : progress.review.filter(value=>value!==id))
  };
}
