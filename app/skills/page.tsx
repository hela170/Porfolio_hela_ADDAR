"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Terminal, Cpu, Wrench, TrendingUp, Server, FolderKanban, Users, ArrowRight, ExternalLink } from "lucide-react"

function SkillsContent() {
  const searchParams = useSearchParams()
  const [highlightedComp, setHighlightedComp] = useState<string | null>(null)

  const technicalSkills = [
    {
      category: "Langages de Programmation",
      icon: Code,
      borderColor: "border-blue-500/30",
      titleColor: "text-blue-400",
      skills: [
        { name: "Java", but1Level: "40%", but2Level: "60%", color: "from-orange-400 to-orange-600" },
        { name: "Python", but1Level: "35%", but2Level: "55%", color: "from-yellow-400 to-yellow-600" },
        { name: "PHP", but1Level: "20%", but2Level: "50%", color: "from-indigo-400 to-indigo-600" },
        { name: "JavaScript", but1Level: "25%", but2Level: "45%", color: "from-yellow-300 to-yellow-500" },
        { name: "HTML/CSS", but1Level: "45%", but2Level: "80%", color: "from-orange-400 to-orange-600" },
        { name: "jQuery", but1Level: "15%", but2Level: "45%", color: "from-blue-400 to-blue-600" },
        { name: "Flask", but1Level: "10%", but2Level: "45%", color: "from-gray-400 to-gray-600" },
        { name: "C", but1Level: "30%", but2Level: "40%", color: "from-sky-400 to-sky-600" },
        { name: "Assembleur", but1Level: "20%", but2Level: "25%", color: "from-gray-400 to-gray-600" },
      ],
    },
    {
      category: "Bases de Données",
      icon: Database,
      borderColor: "border-purple-500/30",
      titleColor: "text-purple-400",
      skills: [
        { name: "SQL", but1Level: "50%", but2Level: "85%", color: "from-blue-400 to-blue-600" },
        { name: "Modélisation UML", but1Level: "45%", but2Level: "75%", color: "from-purple-400 to-purple-600" },
        { name: "MySQL", but1Level: "25%", but2Level: "55%", color: "from-blue-500 to-blue-700" },
        { name: "MCD / MLD", but1Level: "30%", but2Level: "60%", color: "from-purple-500 to-purple-700" },
        { name: "PostgreSQL", but1Level: "15%", but2Level: "40%", color: "from-blue-600 to-blue-800" },
      ],
    },
    {
      category: "Analyse de Données",
      icon: Cpu,
      borderColor: "border-yellow-500/30",
      titleColor: "text-yellow-400",
      skills: [
        { name: "Pandas", but1Level: "15%", but2Level: "50%", color: "from-yellow-400 to-yellow-600" },
        { name: "NumPy", but1Level: "10%", but2Level: "45%", color: "from-yellow-500 to-yellow-700" },
        { name: "Jupyter Notebook", but1Level: "20%", but2Level: "50%", color: "from-orange-400 to-orange-600" },
        { name: "Anaconda", but1Level: "15%", but2Level: "40%", color: "from-green-400 to-green-600" },
      ],
    },
    {
      category: "Web & Sécurité",
      icon: Code,
      borderColor: "border-pink-500/30",
      titleColor: "text-pink-400",
      skills: [
        { name: "Développement front-end", but1Level: "30%", but2Level: "65%", color: "from-pink-400 to-pink-600" },
        { name: "Développement back-end", but1Level: "20%", but2Level: "50%", color: "from-pink-500 to-pink-700" },
        { name: "Intégration responsive", but1Level: "25%", but2Level: "60%", color: "from-rose-400 to-rose-600" },
        { name: "Gestion des rôles", but1Level: "10%", but2Level: "45%", color: "from-rose-500 to-rose-700" },
      ],
    },
    {
      category: "Systèmes & Réseaux",
      icon: Terminal,
      borderColor: "border-green-500/30",
      titleColor: "text-green-400",
      skills: [
        { name: "Excel", but1Level: "70%", but2Level: "90%", color: "from-green-500 to-green-700" },
        { name: "Linux", but1Level: "40%", but2Level: "65%", color: "from-green-400 to-green-600" },
        { name: "Shell/Bash", but1Level: "30%", but2Level: "60%", color: "from-gray-400 to-gray-600" },
        { name: "Apache", but1Level: "20%", but2Level: "55%", color: "from-orange-500 to-orange-700" },
        { name: "DNS / DHCP", but1Level: "25%", but2Level: "50%", color: "from-teal-400 to-teal-600" },
      ],
    },
  ]

  const evolution = [
    {
      level: "BUT 1",
      period: "2025 - 2026",
      titleColor: "text-blue-400",
      borderColor: "border-blue-500/30",
      points: [
        "Bases de la programmation (Java, Python)",
        "Premiers modèles de données et requêtes SQL",
        "Découverte des systèmes Linux et des réseaux",
        "Travail d'équipe et gestion de projet (UML, Git)",
      ],
    },
    {
      level: "BUT 2",
      period: "2026 - 2027",
      titleColor: "text-pink-400",
      borderColor: "border-pink-500/30",
      points: [
        "Développement web complet (PHP, HTML/CSS responsive)",
        "Conception de bases de données plus riches (MCD/MLD, MySQL)",
        "Sécurité applicative : authentification CAS et gestion des rôles",
        "Projets proches du réel, de la modélisation à l'interface",
      ],
    },
  ]

  const tools = [
    { name: "Git", color: "border-red-500/50 text-red-400" },
    { name: "GitHub", color: "border-purple-500/50 text-purple-400" },
    { name: "VS Code", color: "border-blue-500/50 text-blue-400" },
    { name: "Eclipse", color: "border-indigo-500/50 text-indigo-400" },
    { name: "Jupyter Notebook", color: "border-orange-500/50 text-orange-400" },
    { name: "Anaconda", color: "border-green-500/50 text-green-400" },
    { name: "Linux Terminal", color: "border-green-500/50 text-green-400" },
    { name: "WordPress", color: "border-sky-500/50 text-sky-400" },
    { name: "Canva", color: "border-cyan-500/50 text-cyan-400" },
    { name: "Microsoft Office", color: "border-red-500/50 text-red-400" },
  ]

  const competences = [
    {
      id: "c1",
      code: "C1",
      title: "Réaliser",
      subtitle: "Développer des applications répondant à un besoin",
      icon: Code,
      color: "text-blue-400",
      border: "border-blue-500/30",
      tags: ["Vue.js", "Java", "PHP", "Flask"],
      experiences: [
        "SAÉ S3 — Application de suivi de colis",
        "SAÉ S2 — Moteur d'échecs Java",
        "SAÉ S1 — Scripts Python de traitement de données",
      ],
      preuves: [
        { label: "GitHub — Moteur d'échecs", slug: "jeu-echecs-java" },
        { label: "GitHub — Suivi de colis", slug: "suivi-colis" },
      ],
      reflexion: [
        {
          label: "Difficulté rencontrée",
          text: "En BUT 1, mon code fonctionnait mais n'était pas maintenable : tout dans des fonctions uniques sans découpage logique.",
        },
        {
          label: "Solution",
          text: "Apprentissage de la POO et du MVC via les SAÉ S2 et S3. Le projet de suivi de colis m'a obligée à structurer mes modèles, contrôleurs et vues de façon rigoureuse.",
        },
        {
          label: "Avant → Après",
          text: "Code procédural monolithique → Architecture MVC, classes Java polymorphes, composants Vue réutilisables.",
        },
        {
          label: "Ce qu'il me reste à améliorer",
          text: "Tester mes applications (tests unitaires, TDD).",
        },
      ],
    },
    {
      id: "c2",
      code: "C2",
      title: "Optimiser",
      subtitle: "Améliorer les performances ou la qualité",
      icon: TrendingUp,
      color: "text-yellow-400",
      border: "border-yellow-500/30",
      tags: ["Python", "SQL", "TypeScript"],
      experiences: [
        "SAÉ Pipeline Data — optimisation de traitement de données Python",
        "Typage strict TypeScript pour prévenir les erreurs runtime",
        "Moteur d'échecs — optimisation de l'algorithme de validation des coups",
      ],
      preuves: [
        { label: "GitHub — Pipeline Data Python", slug: "exploitation-base-donnees" },
        { label: "Résultat mesurable : temps de traitement ÷ 4 (Pandas vectorisé vs boucles)", slug: "exploitation-base-donnees" },
      ],
      reflexion: [
        {
          label: "Difficulté",
          text: "Données Excel hétérogènes avec des milliers de lignes : les boucles Python classiques étaient trop lentes.",
        },
        {
          label: "Solution",
          text: "Remplacement par des fonctions vectorielles Pandas + Regex. Gain de performance ×4 mesuré.",
        },
        {
          label: "Avant → Après",
          text: "Boucles for sur DataFrames → Opérations vectorisées, expressions régulières, requêtes SQL normalisées (3NF).",
        },
        {
          label: "Ce qu'il me reste à améliorer",
          text: "Indexation avancée des bases de données, profiling Python.",
        },
      ],
    },
    {
      id: "c3",
      code: "C3",
      title: "Administrer",
      subtitle: "Linux, réseau, virtualisation, déploiement",
      icon: Server,
      color: "text-green-400",
      border: "border-green-500/30",
      tags: ["Bash", "Linux"],
      experiences: [
        "SAÉ Administration Linux",
        "Déploiement de ce portfolio",
        "Scripts Bash en cours",
      ],
      preuves: [],
      reflexion: [
        {
          label: "Avant → Après",
          text: "Utilisation uniquement de l'interface graphique → Commandes Linux, scripts Bash d'automatisation, déploiement CI/CD basique.",
        },
        {
          label: "Ce qu'il me reste à améliorer",
          text: "Virtualisation (VMs, containers Docker), configuration réseau avancée.",
        },
      ],
    },
    {
      id: "c4",
      code: "C4",
      title: "Gérer",
      subtitle: "Concevoir et exploiter des bases de données",
      icon: Database,
      color: "text-purple-400",
      border: "border-purple-500/30",
      tags: ["SQL", "MySQL", "Pandas"],
      experiences: [
        "SAÉ Pipeline Data — modélisation relationnelle 3NF, requêtes SQL complexes, jointures",
        "SAÉ Suivi de colis — base MySQL, migrations",
        "Looping AGL pour modélisation",
      ],
      preuves: [
        { label: "GitHub — Pipeline Data (schéma BDD inclus)", slug: "exploitation-base-donnees" },
        { label: "GitHub — Migrations", slug: "suivi-colis" },
      ],
      reflexion: [
        {
          label: "Avant → Après",
          text: "Requêtes SELECT simples sans jointure → Modélisation 3NF, jointures multi-tables, procédures stockées basiques, ORM.",
        },
        {
          label: "Ce qu'il me reste à améliorer",
          text: "Bases NoSQL, optimisation d'index, procédures stockées avancées.",
        },
      ],
    },
    {
      id: "c5",
      code: "C5",
      title: "Conduire",
      subtitle: "Piloter un projet informatique",
      icon: FolderKanban,
      color: "text-orange-400",
      border: "border-orange-500/30",
      tags: ["Trello", "Gestion équipe"],
      experiences: [
        "SAÉ S3 (Suivi de colis en équipe) — organisation des tâches, répartition des rôles",
        "SAÉ en groupe BUT 1",
      ],
      preuves: [],
      reflexion: [
        {
          label: "Difficulté",
          text: "En groupe, les décisions techniques créent des conflits car chacun a sa façon de coder.",
        },
        {
          label: "Solution",
          text: "Mise en place d'une convention de code partagée dès le début du projet + board Trello pour la répartition.",
        },
        {
          label: "Avant → Après",
          text: "Travail solo ou sans méthode → Utilisation de Trello, répartition par fonctionnalités, réunions de point hebdomadaires.",
        },
      ],
    },
    {
      id: "c6",
      code: "C6",
      title: "Collaborer",
      subtitle: "Travailler en contexte professionnel",
      icon: Users,
      color: "text-pink-400",
      border: "border-pink-500/30",
      tags: ["Git", "Code review"],
      experiences: [
        "SAÉ collectives",
        "Professeure particulière — communication pédagogique adaptée",
        "Relais Santé — travail d'équipe institutionnel",
      ],
      preuves: [
        { label: "Retours positifs sur la communication et l'intégration rapide à l'équipe", slug: "sae-gestion-projet" },
      ],
      reflexion: [
        {
          label: "Ce que j'ai appris",
          text: "Relire le code de quelqu'un avant de modifier, ne pas committer sur main directement, poser des questions précises plutôt que générales.",
        },
        {
          label: "Avant → Après",
          text: "Git solo sur main → Branches de fonctionnalités, Pull Requests, revues de code, conventions de commit.",
        },
      ],
    },
  ]

  // Liens langage -> compétence + preuve (projet) associée, pour les jauges BUT1/BUT2
  const langageLinks: Record<
    string,
    { competenceId: string; competenceCode: string; competenceTitle: string; projectSlug: string }
  > = {
    Java: { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "jeu-echecs-java" },
    Python: { competenceId: "c2", competenceCode: "C2", competenceTitle: "Optimiser", projectSlug: "exploitation-base-donnees" },
    PHP: { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    JavaScript: { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    "HTML/CSS": { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    jQuery: { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    Flask: { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    C: { competenceId: "c2", competenceCode: "C2", competenceTitle: "Optimiser", projectSlug: "python-module-conception" },
    Assembleur: { competenceId: "c2", competenceCode: "C2", competenceTitle: "Optimiser", projectSlug: "python-module-conception" },
    SQL: { competenceId: "c4", competenceCode: "C4", competenceTitle: "Gérer", projectSlug: "exploitation-base-donnees" },
    "Modélisation UML": { competenceId: "c5", competenceCode: "C5", competenceTitle: "Conduire", projectSlug: "sae-gestion-projet" },
    MySQL: { competenceId: "c4", competenceCode: "C4", competenceTitle: "Gérer", projectSlug: "suivi-colis" },
    "MCD / MLD": { competenceId: "c4", competenceCode: "C4", competenceTitle: "Gérer", projectSlug: "exploitation-base-donnees" },
    PostgreSQL: { competenceId: "c4", competenceCode: "C4", competenceTitle: "Gérer", projectSlug: "exploitation-base-donnees" },
    Pandas: { competenceId: "c2", competenceCode: "C2", competenceTitle: "Optimiser", projectSlug: "exploitation-base-donnees" },
    NumPy: { competenceId: "c2", competenceCode: "C2", competenceTitle: "Optimiser", projectSlug: "exploitation-base-donnees" },
    "Jupyter Notebook": { competenceId: "c2", competenceCode: "C2", competenceTitle: "Optimiser", projectSlug: "exploitation-base-donnees" },
    Anaconda: { competenceId: "c2", competenceCode: "C2", competenceTitle: "Optimiser", projectSlug: "exploitation-base-donnees" },
    "Développement front-end": { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    "Développement back-end": { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    "Intégration responsive": { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    "Gestion des rôles": { competenceId: "c1", competenceCode: "C1", competenceTitle: "Réaliser", projectSlug: "suivi-colis" },
    Excel: { competenceId: "c2", competenceCode: "C2", competenceTitle: "Optimiser", projectSlug: "exploitation-base-donnees" },
    Linux: { competenceId: "c3", competenceCode: "C3", competenceTitle: "Administrer", projectSlug: "sae-systemes-reseaux" },
    "Shell/Bash": { competenceId: "c3", competenceCode: "C3", competenceTitle: "Administrer", projectSlug: "sae-systemes-reseaux" },
    Apache: { competenceId: "c3", competenceCode: "C3", competenceTitle: "Administrer", projectSlug: "sae-systemes-reseaux" },
    "DNS / DHCP": { competenceId: "c3", competenceCode: "C3", competenceTitle: "Administrer", projectSlug: "sae-systemes-reseaux" },
  }

  useEffect(() => {
    const target = searchParams.get("competence")
    if (target) {
      setHighlightedComp(target)
      const el = document.getElementById(`competence-${target}`)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "center" })
        }, 150)
      }
      const timeout = setTimeout(() => setHighlightedComp(null), 2500)
      return () => clearTimeout(timeout)
    }
  }, [searchParams])

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16">
          <h1 className="text-4xl font-bold md:text-5xl mb-4 text-justify">
            <span className="text-gray-500">$</span> <span className="gradient-text">cat skills.json</span>
          </h1>
          <p className="text-xl text-gray-300 text-justify">
            <span className="text-pink-400">{"// "}</span>Mes compétences techniques et outils maîtrisés
          </p>
        </div>

        {/* Compétences C1 à C6 */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-2">
            <span className="text-gray-500">$</span>{" "}
            <span className="gradient-text">cat competences.json</span>
          </h2>
          <p className="text-gray-400 font-mono text-sm mb-8 text-justify">
            <span className="text-purple-400">{"// "}</span>Les 6 compétences du BUT Informatique, illustrées par mes projets
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {competences.map((comp) => {
              const Icon = comp.icon
              return (
                <Card
                  key={comp.id}
                  id={`competence-${comp.id}`}
                  className={`bg-gray-800 border-2 ${comp.border} hover:${comp.border.replace("/30", "/50")} transition-all flex flex-col ${
                    highlightedComp === comp.id
                      ? "ring-2 ring-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.4)]"
                      : ""
                  }`}
                >
                  <CardHeader>
                    <CardTitle className={`${comp.color} flex items-center justify-between`}>
                      <span className="flex items-center font-mono">
                        <Icon className="mr-2 h-5 w-5" />
                        {comp.code} — {comp.title}
                      </span>
                    </CardTitle>
                    <p className="text-gray-400 text-sm">{comp.subtitle}</p>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {comp.tags.map((tag, i) => (
                        <Badge key={i} variant="outline" className={`font-mono text-xs ${comp.color.replace("text-", "border-")}/50 ${comp.color}`}>
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="mb-4">
                      <h4 className="text-white text-xs font-semibold mb-2 font-mono uppercase tracking-wide">
                        ◈ Expériences associées
                      </h4>
                      <ul className="space-y-1">
                        {comp.experiences.map((exp, i) => (
                          <li key={i} className="text-gray-400 text-xs flex items-start">
                            <span className={`mr-2 ${comp.color}`}>{">"}</span>
                            <span className="text-justify">{exp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-white text-xs font-semibold mb-2 font-mono uppercase tracking-wide">
                        ◈ Analyse réflexive
                      </h4>
                      <ul className="space-y-2">
                        {comp.reflexion.map((r, i) => (
                          <li key={i} className="text-gray-400 text-xs text-justify">
                            <span className={`font-semibold ${comp.color}`}>{r.label} : </span>
                            {r.text}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {comp.preuves.length > 0 && (
                      <div className="mt-auto pt-3 border-t border-gray-700 space-y-2">
                        <h4 className="text-white text-xs font-semibold mb-1 font-mono uppercase tracking-wide">
                          ◈ Preuves
                        </h4>
                        {comp.preuves.map((p, i) => (
                          <Link
                            key={i}
                            href={`/projects?project=${p.slug}`}
                            className={`flex items-center text-xs ${comp.color} hover:underline group`}
                          >
                            <ExternalLink className="mr-1.5 h-3 w-3" />
                            <span className="flex-1">{p.label}</span>
                            <ArrowRight className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Évolution des compétences : BUT1 -> BUT2 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2 text-justify">
            <span className="text-gray-500">$</span>{" "}
            <span className="gradient-text">cat technical-skills.json</span>
          </h2>
          <p className="text-gray-400 font-mono text-sm text-justify">
            <span className="text-cyan-400">{"// "}</span>Chaque langage : où j&apos;en étais en BUT 1, où j&apos;en suis en BUT 2.
            Cliquez sur une compétence pour aller à la fiche, ou sur « Voir la preuve » pour le projet associé.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="space-y-8 mb-16">
          {technicalSkills.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <Card
                key={categoryIndex}
                className={`bg-gray-800 border-2 ${category.borderColor} hover:${category.borderColor.replace("/30", "/50")} transition-all`}
              >
                <CardHeader>
                  <CardTitle className={`${category.titleColor} flex items-center`}>
                    <Icon className="mr-2 h-5 w-5" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {category.skills.map((skill, skillIndex) => {
                      const link = langageLinks[skill.name]
                      return (
                        <div
                          key={skillIndex}
                          className="bg-gray-700 rounded-lg p-4 border border-gray-600/50 hover:border-gray-500 transition-all flex flex-col"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-mono text-white font-semibold">{skill.name}</h4>
                            {link && (
                              <a
                                href={`#competence-${link.competenceId}`}
                                className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] transition-all hover:bg-gray-600/50 ${category.titleColor.replace("text-", "border-").replace("400", "500/50")} ${category.titleColor}`}
                              >
                                {link.competenceCode} {link.competenceTitle.toUpperCase()}
                                <ArrowRight className="ml-1 h-2.5 w-2.5" />
                              </a>
                            )}
                          </div>

                          {/* Jauge BUT 1 */}
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-mono text-[10px] text-gray-400 w-9">BUT1</span>
                            <div className="flex-1 bg-gray-600 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-gray-400 to-gray-300 h-2 rounded-full transition-all duration-500"
                                style={{ width: skill.but1Level }}
                              ></div>
                            </div>
                            <span className="font-mono text-[10px] text-gray-400 w-9 text-right">
                              {skill.but1Level}
                            </span>
                          </div>

                          {/* Jauge BUT 2 */}
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-gray-300 w-9">BUT2</span>
                            <div className="flex-1 bg-gray-600 rounded-full h-2">
                              <div
                                className={`bg-gradient-to-r ${skill.color} h-2 rounded-full transition-all duration-500`}
                                style={{ width: skill.but2Level }}
                              ></div>
                            </div>
                            <span className={`font-mono text-[10px] w-9 text-right ${category.titleColor}`}>
                              {skill.but2Level}
                            </span>
                          </div>

                          {link && (
                            <Link
                              href={`/projects?project=${link.projectSlug}`}
                              className={`mt-3 inline-flex items-center font-mono text-[11px] ${category.titleColor} hover:underline`}
                            >
                              <ExternalLink className="mr-1 h-3 w-3" />
                              Voir la preuve
                              <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Évolution BUT 1 -> BUT 2 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2 text-justify">
            <span className="text-gray-500">$</span>{" "}
            <span className="gradient-text">git log --oneline ./parcours</span>
          </h2>
          <p className="text-gray-400 font-mono text-sm text-justify">
            <span className="text-blue-400">{"// "}</span>Mon évolution de la 1re à la 2e année
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-16">
          {evolution.map((step, i) => (
            <Card key={i} className={`bg-gray-800 border-2 ${step.borderColor} transition-all`}>
              <CardHeader>
                <CardTitle className={`${step.titleColor} flex items-center justify-between`}>
                  <span className="font-mono">{step.level}</span>
                  <span className="text-gray-500 font-mono text-sm">{step.period}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {step.points.map((point, pi) => (
                    <li key={pi} className="text-gray-300 text-sm flex items-start">
                      <span className={`mr-2 ${step.titleColor}`}>{">"}</span>
                      <span className="text-justify">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tools */}
        <Card className="bg-gray-800 border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all mb-16">
          <CardHeader>
            <CardTitle className="text-cyan-400 flex items-center">
              <Cpu className="mr-2 h-5 w-5" />
              Outils & Technologies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className={`${tool.color} font-mono p-2 hover:scale-105 transition-transform`}
                >
                  {tool.name}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Final Comment */}
        <div className="text-center">
          <div className="bg-gray-800 border-2 border-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 rounded-lg p-6 inline-block">
            <p className="text-gray-300 font-mono">
              <span className="gradient-text">{"// "}</span>Les compétences évoluent continuellement grâce à la pratique
              et l'apprentissage
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SkillsPage() {
  return (
    <Suspense fallback={null}>
      <SkillsContent />
    </Suspense>
  )
}
