export class Entreprise {
  /**
   * Tableau interne à la classe permettant de conserver toutes les instances crées
   * @static
   * @type {Entreprise[]}
   */
  static all = [];

  /**
   *
   * @param {string} name Nom de l'entreprise
   * @param {string} lieu Localisation d'un projet
   */
  constructor(name, lieu) {
    this.uuid = crypto.randomUUID();
    this.name = name;
    this.lieu = lieu;
    this.reference = lieu ? `${name} (${lieu})` : name;
    Entreprise.all.push(this);
  }
}

export class Projet {
  /**
   * Tableau interne à la classe permettant de conserver toutes les instances crées
   * @static
   * @type {Projet[]}
   */
  static all = [];

  /**
   *
   * @param {string} name Nom du projet
   * @param {string} societe Nom de l'entreprise
   * @param {string} description Description du projet
   * @param {string} poste Poste au sein de l'entreprise
   * @param {Date} date_debut Date de début de la mission du projet
   * @param {Date} date_fin Date de fin de la mission du projet
   */
  constructor(name, societe, description, poste, date_debut, date_fin) {
    const entreprise = Entreprise.all.find((el) => el.name === societe);
    if (!entreprise) {
      throw new Error(`L'entreprise "${societe}" n'a pas été renseignée`);
    }
    this.uuid = crypto.randomUUID();
    this.name = name;
    this.societe = entreprise;
    this.date_debut = date_debut;
    this.date_fin = date_fin;
    const monthYearStart = date_debut?.toLocaleDateString("fr-FR", {
      month: "long",
      year: "numeric",
    });
    if (date_debut && date_fin) {
      const isSameYear = date_debut.getYear() === date_fin.getYear();
      const isSameMonth = date_debut.getMonth() === date_fin.getMonth();
      const monthStart = date_debut.toLocaleDateString("fr-FR", {
        month: "long",
      });
      const monthEnd = date_fin.toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric",
      });
      this.date_format =
        isSameMonth && isSameYear
          ? `En ${monthEnd}`
          : isSameYear
          ? `De ${monthStart} à ${monthEnd}`
          : `De ${monthYearStart} à ${monthEnd}`;
    } else if (date_debut) {
      this.date_format = `Depuis ${monthYearStart}`;
    }
    this.description = description;
    this.poste = poste;
    Projet.all.push(this);
  }

  /**
   * Permet de rajouter la liste des technologies apprises et/ou maîtrisées pendant un projet
   * @param {string[]} technologies
   */
  addTechnologies(...technologies) {
    this.technologies = technologies;
    return this;
  }

  /**
   * Permet de rajouter un lien vers une ressource liée au projet
   * @param {string} lien lien vers une URL
   * @param {string} ressource descriptif du lien
   */
  addLien(lien, ressource) {
    this.lien = lien;
    this.ressource = ressource;
    return this;
  }

  /**
   * Permet de rajouter un employeur principal dans le cadre d'une mission, par exemple
   */
  addEmployeur(employeur) {
    const entreprise = Entreprise.all.find((el) => el.name === employeur);
    if (!entreprise) {
      throw new Error(`L'entreprise "${societe}" n'a pas été renseignée`);
    }
    this.employeur = entreprise;
    this.isMission = true;
    return this;
  }

  /**
   * Méthode de tri afin de comparer 2 projets
   * @param {Projet} p1
   * @param {Projet} p2
   * @returns {number}
   */
  static sort(p1, p2) {
    if (p1.date_debut && p2.date_debut) {
      return p2.date_debut.getTime() - p1.date_debut.getTime();
    }
    return p2.date_debut ? 1 : 0;
  }
}

export class Information {
  /**
   *
   * @param {string} nom
   * @param {string} prenom
   * @param {Date} date_naissance
   * @param {string} diplome
   * @param {Entreprise} lieu
   * @param {number} annee_obtention
   */
  constructor(nom, prenom, date_naissance, diplome, lieu, annee_obtention) {
    this.nom = nom;
    this.prenom = prenom;
    this.date_naissance = date_naissance;
    this.diplome = diplome;
    this.lieu = lieu;
    this.annee_obtention = annee_obtention;
    this.age = Math.floor(
      (new Date().getTime() - this.date_naissance.getTime()) /
        1000 /
        3600 /
        24 /
        365.25
    );
  }
}

/**
 * @readonly
 * @enum {{value: string, nbStars: number}}
 */
export const LEVEL = Object.freeze({
  EN_DEVELOPPEMENT: { value: "En développement", nbStars: 1 },
  PARTIELLEMENT_ACQUIS: { value: "Partiellement acquis", nbStars: 2 },
  ACQUIS: { value: "Acquis", nbStars: 3 },
  MAITRISE: { value: "Maîtrise", nbStars: 4 },
  EXPERT: { value: "Expertise", nbStars: 5 },
});

/**
 * @readonly
 * @enum
 */
export const CATEGORY = Object.freeze({
  SOFT_SKILL: "Soft Skill",
  HARD_SKILL: "Compétences techniques",
});

export class Skills {
  /**
   * Tableau interne à la classe permettant de conserver toutes les instances crées
   * @static
   * @type {Skills[]}
   */
  static all = [];

  /**
   *
   * @param {CATEGORY} category catégorie de la compétence
   * @param {string} name nom de la compétence
   * @param {LEVEL} maitrise niveau de capacité dans la compétence
   */
  constructor(category, name, maitrise) {
    this.category = category;
    this.name = name;
    this.maitrise = maitrise;
    Skills.all.push(this);
  }

  /**
   * Méthode de tri afin de comparer 2 compétences
   * @param {Skills} s1
   * @param {Skills} s2
   */
  static sort(s1, s2) {
    const nbStars = s2.maitrise.nbStars - s1.maitrise.nbStars;
    return nbStars ? nbStars : s1.name.localeCompare(s2.name);
  }
}
