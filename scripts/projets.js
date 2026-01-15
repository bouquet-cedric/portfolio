import { Projet, Entreprise } from "./models.js";

new Entreprise("Nordnet", "Villeneuve d'Ascq");
new Entreprise("SNCF", "Lille Hellemmes");
new Entreprise("Worldline", "Noyelles-Lès-Seclin");
new Entreprise("Wezaart", "Lens");
new Entreprise("A.G.H Croix-Rousse", "Lyon");
new Entreprise("Projets personnels");
new Entreprise("Projets personnels (Python)");
new Entreprise("Extia", "Lille");

new Projet(
  "Medem",
  "Projets personnels",
  "Jeu vidéo Poke-like en 2D en cours de réalisation",
  "Développeur, Musicien, Modéliste, ...",
  new Date("06/01/2022")
).addTechnologies("Unity", "Godot", "PostgreSql", "Git", "SQLite");

new Projet(
  "Memento",
  "Projets personnels",
  "Application mobile pour marquer les différentes courses quotidiennes faites et avoir un historique pour ma comptabilité personnelle",
  "Développeur mobile"
).addTechnologies("Android", "Kotlin");

new Projet(
  "Osis",
  "Nordnet",
  "Application pour les téléconseillers (SAV, ...)",
  "Développeur Frontend",
  new Date("10/01/2022"),
  new Date("01/31/2023")
)
  .addTechnologies("Php Symfony", "Angular JS")
  .addEmployeur("Extia");

new Projet(
  "Offre Edison",
  "Nordnet",
  "Nouvelle gamme de produits Nordnet dans une application web existante",
  "Développeur Frontend",
  new Date("10/01/2022"),
  new Date("01/31/2023")
)
  .addTechnologies("Angular 12", "Rxjs")
  .addEmployeur("Extia");

new Projet(
  "Digicost",
  "SNCF",
  `Application web de comptabilité permettant la répartition budgétaire entre les différentes parties, avec un processus 
  de validation, une gestion d'enveloppes budgétaires, ...`,
  "Développeur Fullstack, Lead Developer",
  new Date("03/09/2023"),
  new Date("09/10/2025")
)
  .addTechnologies("Spring", "Angular 17", "Git", "Jenkins", "PostgreSql")
  .addEmployeur("Extia");

new Projet(
  "Visionneuse",
  "SNCF",
  `Création d'une application en autonomie pour gérer l'affichage des packs médias tel que construit à bord du moteur SIVE 
  intégré dans les trains afin de faciliter les échanges et les demandes entre le client et son système`,
  "Lead Developer Fullstack",
  new Date("10/09/2025")
)
  .addTechnologies("NestJs", "Angular 20", "Git", "Jenkins", "PostgreSql")
  .addEmployeur("Extia");

new Projet(
  "WL Contact",
  "Worldline",
  "Application symbolisant un distributeur automatique d'appel entre 2 agents, en fonction de compétences, ...",
  "Alternant (Master 2) en développement informatique",
  new Date("10/16/2021"),
  new Date("09/07/2022")
)
  .addTechnologies("Angular 12", "Git", "Spring")
  .addLien(
    "https://worldline.com/content/dam/worldline/global/documents/factsheet/factsheet-WL-Contact-fiche-produit-globale-fr.pdf",
    "Voir le descriptif"
  );

new Projet(
  "Groovythèque",
  "Worldline",
  "Application web permettant d'historiser les fichiers groovy dans un espace dédié",
  "Stagiaire (Master 1) en développement informatique",
  new Date("03/23/2021"),
  new Date("07/31/2021")
).addTechnologies("Angular 12", "Git", "PHP", "Spring");

new Projet(
  "Wezaart",
  "Wezaart",
  "Application dans une startup",
  "Stagiaire (Licence 3) en développement informatique",
  new Date("03/23/2020"),
  new Date("05/31/2021")
).addTechnologies("Angular 12", "Git", "PostgreSql", "PHP");

new Projet(
  "AGH Croix-Rousse",
  "A.G.H Croix-Rousse",
  "Site vitrine pour une résidence étudiante",
  "Stagiaire (Bac +1)",
  new Date("06/01/2016"),
  new Date("07/31/2016")
)
  .addTechnologies("HTML", "CSS", "JavaScript")
  .addLien(
    "https://lyon4.github.io/AGH-RESIDENCE-CROIX-ROUSSE",
    "Voir le site web"
  );

new Projet(
  "MasterMind",
  "Projets personnels (Python)",
  "Jeu du mastermind avec fenêtre graphique",
  "Développeur"
)
  .addTechnologies("Python", "Tkinter")
  .addLien("https://pypi.org/project/mastermind-tk", "Voir la page du projet");

new Projet(
  "DecimalCalcul",
  "Projets personnels (Python)",
  "Correction des calculs numériques dans une classe dédiée",
  "Développeur"
)
  .addTechnologies("Python")
  .addLien("https://pypi.org/project/DecimalCalcul", "Voir la page du projet");

new Projet(
  "TurtleFr",
  "Projets personnels (Python)",
  "Version simplifée en français du module turtle",
  "Développeur"
)
  .addTechnologies("Python", "Turtle")
  .addLien("https://pypi.org/project/turtle-fr", "Voir la page du projet");

new Projet(
  "Solveur",
  "Projets personnels (Python)",
  "Solveur d'équations de second degré",
  "Développeur"
)
  .addTechnologies("Python")
  .addLien("https://pypi.org/project/solveur", "Voir la page du projet");

new Projet(
  "Day Date",
  "Projets personnels (Python)",
  "Calcule le jour de la semaine d'une date donnée",
  "Développeur"
)
  .addTechnologies("Python")
  .addLien("https://pypi.org/project/day-date", "Voir la page du projet");

new Projet(
  "Colorate Console",
  "Projets personnels (Python)",
  "Colorateur de textes dans un terminal",
  "Développeur"
)
  .addTechnologies("Python")
  .addLien(
    "https://pypi.org/project/colorate-console",
    "Voir la page du projet"
  );

new Projet(
  "Treezor",
  "Projets personnels (Python)",
  "Liste les répertoires d'un dossier",
  "Développeur"
)
  .addTechnologies("Python", "big-tree")
  .addLien("https://pypi.org/project/treezor", "Voir la page du projet");

let previous = null;

/**
 *
 * @param {Projet} el
 * @param {HTMLDivElement} destination
 */
function addProjet(el, destination) {
  const isNewSociety = !previous || previous !== el.societe.name;
  previous = el.societe.name;

  const bloc = isNewSociety
    ? document.createElement("div")
    : document.getElementById(el.societe.name);

  if (isNewSociety) {
    bloc.classList.add("societe");
    const subBlocGrid = document.createElement("div");
    subBlocGrid.classList.add("grid");
    bloc.id = el.societe.name;
    const societe = document.createElement("h4");
    societe.textContent = el.societe.reference;
    societe.style.position = "relative";
    societe.style.zIndex = "0";
    bloc.appendChild(societe);
    if (el.isMission) {
      const span = document.createElement("span");
      span.textContent = el.employeur.name;
      span.title = el.employeur.reference;
      span.classList.add("employeur");
      bloc.appendChild(span);
    }
    bloc.appendChild(subBlocGrid);
  }

  const blocProjet = document.createElement("div");
  blocProjet.classList.add("projet");

  Array.from(bloc.children)
    .find((el) => el.classList.contains("grid"))
    .appendChild(blocProjet);
  destination.appendChild(bloc);

  const titre = document.createElement("span");
  const dates = document.createElement("h5");
  const desc = document.createElement("p");
  dates.textContent = el.date_format
    ? `${el.date_format} - ${el.name}`
    : el.name;
  desc.textContent = el.description;
  desc.classList.add("description");
  titre.appendChild(dates);
  if (el.poste) {
    const poste = document.createElement("span");
    poste.classList.add("poste");
    poste.textContent = el.poste;
    titre.appendChild(poste);
  }
  titre.appendChild(desc);
  blocProjet.appendChild(titre);

  if (el.lien) {
    const lien = document.createElement("a");
    lien.href = el.lien;
    lien.classList.add("ressource");
    lien.target = "_blank";
    lien.textContent = el.ressource;
    blocProjet.appendChild(lien);
  }

  if (el.technologies && el.technologies.length > 0) {
    const technologies = document.createElement("div");
    technologies.classList.add("technos");
    el.technologies.forEach((el) => {
      const spanTech = document.createElement("div");
      spanTech.classList.add("tech");
      spanTech.textContent = el;
      technologies.appendChild(spanTech);
    });
    blocProjet.appendChild(technologies);
  }
}

const destination = document.getElementById("portfolio");
const blocProjetPro = document.createElement("div");
blocProjetPro.classList.add("portfolio");
const blocProjetPerso = document.createElement("div");
blocProjetPerso.classList.add("portfolio");
destination.appendChild(blocProjetPro);
destination.appendChild(blocProjetPerso);

Projet.all
  .filter((el) => !el.societe.name.startsWith("Projets personnels"))
  .sort(Projet.sort)
  .forEach((el) => {
    addProjet(el, blocProjetPro);
  });

Projet.all
  .filter((el) => el.societe.name.startsWith("Projets personnels"))
  .sort(Projet.sort)
  .forEach((el) => {
    addProjet(el, blocProjetPerso);
  });
