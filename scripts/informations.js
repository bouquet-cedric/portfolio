import { Entreprise, Information } from "./models.js";

const informations = new Information(
  "Bouquet",
  "Cédric",
  new Date("05/20/1998"),
  "Master Informatique en Logiciellerie Internet",
  new Entreprise("Université Jean Perrin", "Lens"),
  2022
);

const intro = document.getElementById("intro");
intro.innerHTML = `<h1>${informations.nom.toUpperCase()} ${
  informations.prenom
}</h1>
<h2><i>Développeur Fullstack</i></h2>`;
const destination = document.getElementById("a_propos");

destination.innerHTML = `<span>
Âgé de ${informations.age} ans, j'ai obtenu un <strong>${informations.diplome}</strong> au sein de 
l'<strong>${informations.lieu.name}</strong> (${informations.lieu.lieu}) en ${informations.annee_obtention}.
Fort de mon expérience en tant que <strong>développeur fullstack</strong> avec une appétence particulière pour le 
<strong>développement frontend</strong>, j'ai participé à divers projets comme vous le trouverez sur mon site personnel ici. 
J'aime travailler en équipe ou en solitaire, et ma curiosité me pousse toujours plus loin sur mon degré d'exigence technique.
</span>
<div id="diplome"> 
  <img 
    width="150" 
    src="resources/bafa.png" 
    title="Brevet d'Aptitude aux Fonctions d'Animateur" />

  <img 
    width="125" 
    height="75" 
    src="resources/bac.png" 
    title="Baccalauréat Scientifique" 
    alt="Baccalauréat Scientifique" />

  <img 
    width="75" 
    src="resources/master.png" 
    title="Master Informatique Ingénierie Logicielle pour Internet" 
    alt="Master Informatique Ingénierie Logicielle pour Internet" />
</div>
`;
