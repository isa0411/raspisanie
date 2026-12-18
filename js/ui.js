import { state, getSchedule, TEACHERS, DEFAULT_GROUPS, save } from "./state.js";

function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

function findTeacher(subject) {
  for (const t in TEACHERS) {
    for (let i = 0; i < TEACHERS[t].length; i++) {
      if (TEACHERS[t][i].toLowerCase() === subject.toLowerCase()) return t;
    }
  }
  return "";
}

export function render() {
  const el = document.getElementById("schedule");
  if (!el) return;

  const courses = Object.keys(state.data);
  const groups = Object.keys(state.data[state.course]);

  let html = '<div class="controls">';
  html += '<select id="courseSelect">';
  courses.forEach(function (c) {
    html += '<option value="' + c + '"' + (c === state.course ? ' selected' : '') + '>' + c + '</option>';
  });
  html += '</select>';
  html += '<select id="groupSelect">';
  groups.forEach(function (g) {
    html += '<option value="' + g + '"' + (g === state.group ? ' selected' : '') + '>' + g + '</option>';
  });
  html += '</select>';
  html += '</div>';

  const schedule = getSchedule();
  html += '<div class="days">';
  schedule.forEach(function (day, di) {
    html += '<section class="day" data-di="' + di + '">';
    html += '<h2>' + esc(day.day) + '</h2>';
    day.lessons.forEach(function (l, li) {
      const teacher = l.teacher || findTeacher(l.subject);
      html += '<div class="lesson" data-li="' + li + '">';
      html += '<span class="num">' + (li + 1) + '</span>';
      html += '<div class="info"><div class="subject">' + esc(l.subject) + '</div>';
      if (teacher) html += '<div class="teacher">' + esc(teacher) + '</div>';
      html += '</div>';
      html += '<div class="actions">';
      html += '<button class="ic" data-a="edit">✎</button>';
      html += '<button class="ic" data-a="del">✕</button>';
      html += '</div>';
      html += '</div>';
    });
    html += '<div class="add" data-a="add"><span class="plus">+</span><span>Добавить пару</span></div>';
    html += '</section>';
  });
  html += '</div>';

  el.innerHTML = html;

  document.getElementById("courseSelect").onchange = function (e) {
    state.course = e.target.value;
    state.group = Object.keys(state.data[state.course])[0];
    save();
    render();
  };

  document.getElementById("groupSelect").onchange = function (e) {
    state.group = e.target.value;
    save();
    render();
  };
}