import { LEVEL, Skills, CATEGORY } from "./models.js";

new Skills(CATEGORY.HARD_SKILL, "Spring", LEVEL.EXPERT);
new Skills(CATEGORY.HARD_SKILL, "Angular 17 & 20", LEVEL.EXPERT);
new Skills(CATEGORY.HARD_SKILL, "NestJs", LEVEL.ACQUIS);
new Skills(CATEGORY.HARD_SKILL, "Git", LEVEL.EXPERT);
new Skills(CATEGORY.HARD_SKILL, "Shells (pwsh, bash, zsh)", LEVEL.MAITRISE);
new Skills(CATEGORY.HARD_SKILL, "Python", LEVEL.EXPERT);
new Skills(CATEGORY.HARD_SKILL, "Jenkins", LEVEL.PARTIELLEMENT_ACQUIS);
new Skills(CATEGORY.HARD_SKILL, "Docker", LEVEL.PARTIELLEMENT_ACQUIS);
new Skills(CATEGORY.HARD_SKILL, "Unity", LEVEL.EN_DEVELOPPEMENT);
new Skills(CATEGORY.HARD_SKILL, "Godot Engine", LEVEL.EN_DEVELOPPEMENT);
new Skills(CATEGORY.HARD_SKILL, "Android", LEVEL.EN_DEVELOPPEMENT);
new Skills(CATEGORY.HARD_SKILL, "Kotlin", LEVEL.EN_DEVELOPPEMENT);
new Skills(CATEGORY.HARD_SKILL, "FreeCad", LEVEL.PARTIELLEMENT_ACQUIS);
new Skills(CATEGORY.HARD_SKILL, "HTML/CSS/JS", LEVEL.EXPERT);

new Skills(CATEGORY.SOFT_SKILL, "Autonomie", LEVEL.MAITRISE);
new Skills(CATEGORY.SOFT_SKILL, "Travail en équipe", LEVEL.MAITRISE);
new Skills(CATEGORY.SOFT_SKILL, "Rigueur", LEVEL.EXPERT);
new Skills(CATEGORY.SOFT_SKILL, "Esprit critique", LEVEL.MAITRISE);
new Skills(CATEGORY.SOFT_SKILL, "Communication", LEVEL.EXPERT);
new Skills(CATEGORY.SOFT_SKILL, "Gestion du temps", LEVEL.MAITRISE);
new Skills(CATEGORY.SOFT_SKILL, "Leadership", LEVEL.PARTIELLEMENT_ACQUIS);
new Skills(CATEGORY.SOFT_SKILL, "Adaptabilité", LEVEL.ACQUIS);
new Skills(CATEGORY.SOFT_SKILL, "Curiosité", LEVEL.MAITRISE);

const skillsByCategory = Object.groupBy(Skills.all, (s) => s.category);
const softSkills = skillsByCategory[CATEGORY.SOFT_SKILL].sort(Skills.sort);
const hardSkills = skillsByCategory[CATEGORY.HARD_SKILL].sort(Skills.sort);

/**
 *
 * @param {Skills} el
 * @param {HTMLDivElement} div
 */
function addSkill(el, div) {
  const blocSkill = document.createElement("div");
  const spanName = document.createElement("span");
  const spanMaitrise = document.createElement("span");
  spanName.textContent = el.name;
  for (let i = 0; i < el.maitrise.nbStars; i++) {
    spanMaitrise.textContent += "\u2605";
  }
  blocSkill.classList.add("bloc_skill");
  blocSkill.appendChild(spanName);
  blocSkill.appendChild(spanMaitrise);
  div.appendChild(blocSkill);
}

const destination = document.getElementById("compétences");
const divSoft = document.createElement("div");
softSkills.forEach((el) => addSkill(el, divSoft));
const divHard = document.createElement("div");
hardSkills.forEach((el) => addSkill(el, divHard));

destination.appendChild(divHard);
destination.appendChild(divSoft);
