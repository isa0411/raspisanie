import { state, load, save, getSchedule } from "./state.js";
import { render } from "./ui.js";

load();
render();

document.getElementById("schedule").addEventListener("click", function (e) {
const dayEl = e.target.closest(".day");
if (!dayEl) return;

const di = Number(dayEl.dataset.di);
const schedule = getSchedule();
const day = schedule[di];
if (!day) return;

const lessonEl = e.target.closest(".lesson");
const li = lessonEl ? Number(lessonEl.dataset.li) : -1;
const btn = e.target.closest("[data-a]");
const action = btn ? btn.dataset.a : null;

if (action === "add") {
day.lessons.push({ subject: "Новая пара", teacher: "" });
save();
render();
return;
}

if (action === "del" && li >= 0) {
day.lessons.splice(li, 1);
save();
render();
return;
}

if (action === "edit" && li >= 0) {
const lesson = day.lessons[li];
const num = lessonEl.querySelector(".num").textContent;

lessonEl.innerHTML =
  '<span class="num">' + num + '</span>' +
  '<div class="edit">' +
    '<input type="text" data-f="subject" placeholder="Предмет" value="' + lesson.subject + '">' +
    '<input type="text" data-f="teacher" placeholder="Преподаватель" value="' + (lesson.teacher || "") + '">' +
    '<div class="row">' +
      '<button class="save" data-a="save">Сохранить</button>' +
      '<button class="cancel" data-a="cancel">Отмена</button>' +
    '</div>' +
  '</div>';

lessonEl.querySelector("input").focus();
return;
}

if (action === "save" && li >= 0) {
const edit = e.target.closest(".edit");
const subject = edit.querySelector('[data-f="subject"]').value.trim();
const teacher = edit.querySelector('[data-f="teacher"]').value.trim();
if (!subject) { alert("Введите предмет"); return; }
day.lessons[li] = { subject: subject, teacher: teacher };
save();
render();
return;
}

if (action === "cancel") {
render();
}
});