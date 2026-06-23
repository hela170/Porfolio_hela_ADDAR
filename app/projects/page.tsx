'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Code, Database, Network, Users, Package, Sparkles } from 'lucide-react'
import ProjectModal from '../../components/project-modal'

// Correspondance technologie -> compétence (cohérente avec la page Skills)
const techToCompetence: Record<string, { id: string; code: string; title: string }> = {
  'Vue.js': { id: 'c1', code: 'C1', title: 'Réaliser' },
  Java: { id: 'c1', code: 'C1', title: 'Réaliser' },
  PHP: { id: 'c1', code: 'C1', title: 'Réaliser' },
  Flask: { id: 'c1', code: 'C1', title: 'Réaliser' },
  HTML: { id: 'c1', code: 'C1', title: 'Réaliser' },
  CSS: { id: 'c1', code: 'C1', title: 'Réaliser' },
  JavaScript: { id: 'c1', code: 'C1', title: 'Réaliser' },
  CAS: { id: 'c1', code: 'C1', title: 'Réaliser' },
  Python: { id: 'c2', code: 'C2', title: 'Optimiser' },
  SQL: { id: 'c4', code: 'C4', title: 'Gérer' },
  TypeScript: { id: 'c2', code: 'C2', title: 'Optimiser' },
  Bash: { id: 'c3', code: 'C3', title: 'Administrer' },
  Linux: { id: 'c3', code: 'C3', title: 'Administrer' },
  Apache: { id: 'c3', code: 'C3', title: 'Administrer' },
  DNS: { id: 'c3', code: 'C3', title: 'Administrer' },
  DHCP: { id: 'c3', code: 'C3', title: 'Administrer' },
  MySQL: { id: 'c4', code: 'C4', title: 'Gérer' },
  Pandas: { id: 'c4', code: 'C4', title: 'Gérer' },
  Modélisation: { id: 'c5', code: 'C5', title: 'Conduire' },
  UML: { id: 'c5', code: 'C5', title: 'Conduire' },
  Analyse: { id: 'c5', code: 'C5', title: 'Conduire' },
  Trello: { id: 'c5', code: 'C5', title: 'Conduire' },
  'Gestion équipe': { id: 'c5', code: 'C5', title: 'Conduire' },
  Git: { id: 'c6', code: 'C6', title: 'Collaborer' },
  'Code review': { id: 'c6', code: 'C6', title: 'Collaborer' },
  Communication: { id: 'c6', code: 'C6', title: 'Collaborer' },
  POO: { id: 'c1', code: 'C1', title: 'Réaliser' },
  Algorithmique: { id: 'c2', code: 'C2', title: 'Optimiser' },
}

function ProjectsContent() {
  const searchParams = useSearchParams()
  const [highlighted, setHighlighted] = useState<string | null>(null)

  const projects = [
    {
      slug: 'cosmos',
      title: 'cosmos.md',
      subtitle: 'Chaosmos — Site interactif de découverte spatiale',
      description:
        'Site web interactif présentant l\u2019univers, ses phénomènes et ses mystères de façon pédagogique et immersive.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      status: '✓ Completed',
      borderColor: 'border-purple-500/30',
      hoverColor: 'hover:border-purple-400/50',
      externalLink: 'https://zbd6.github.io/chaosmos/fr/index.html',
      details: [
        'Conception d\u2019une interface immersive autour du thème spatial',
        'Navigation fluide entre les différentes sections du site',
        'Contenu pédagogique vulgarisé sur l\u2019astronomie',
      ],
      apport: [
        'Construire une expérience utilisateur cohérente autour d\u2019un thème fort',
        'Travailler le design et le contenu en parallèle du code',
      ],
    },
    {
      slug: 'suivi-colis',
      title: 'suivi-colis-iut.md',
      subtitle: 'Site web de suivi de colis pour l\u2019IUT',
      description:
        "Application web responsive de suivi des commandes et des livraisons de l'IUT, de la modélisation de la base de données jusqu'à l'interface et la sécurisation des accès.",
      technologies: ['PHP', 'HTML', 'CSS', 'MySQL', 'CAS'],
      status: '✓ Completed',
      borderColor: 'border-cyan-500/30',
      hoverColor: 'hover:border-cyan-400/50',
      externalLink: 'https://github.com/JasperPetit/SAE401',
      linkLabel: 'Voir le dépôt GitHub',
      details: [
        'Modélisation du schéma relationnel (fournisseurs, bons de commande, livraisons) sous MySQL',
        'Développement d\u2019une interface responsive en PHP, HTML et CSS',
        'Suivi en temps réel de l\u2019état des commandes et des livraisons',
        'Authentification via CAS avec gestion fine des rôles utilisateurs',
      ],
      apport: [
        'Traduire un vrai besoin utilisateur en fonctionnalités précises plutôt qu\u2019en suppositions',
        'Structurer et contrôler des données sensibles à chaque étape, du modèle à l\u2019interface',
        'Gagner en autonomie en intégrant CAS sans documentation toute prête',
      ],
    },
    {
      slug: 'jeu-echecs-java',
      title: 'jeu-echecs-java.md',
      subtitle: "SAE R 201 - Jeu d'Échecs en Java",
      description:
        "Développement d'un jeu d'échecs complet en Java avec interface graphique, gestion des règles et des déplacements de chaque pièce.",
      technologies: ['Java', 'UML', 'POO', 'Modélisation'],
      status: '✓ Completed',
      borderColor: 'border-blue-500/30',
      hoverColor: 'hover:border-blue-400/50',
      pdfPath: '/Jeu_echec_Java.pdf',
      details: [
        'Modélisation UML complète des pièces et du plateau',
        'Implémentation des règles de déplacement et de capture en POO',
        'Interface graphique pour jouer une partie complète',
      ],
      apport: [
        'Penser une architecture orientée objet claire avant de coder',
        'Découper un problème complexe en classes et responsabilités distinctes',
      ],
    },
    {
      slug: 'exploitation-base-donnees',
      title: 'exploitation-base-donnees.md',
      subtitle: "SAE 1.03 - Exploitation d'une Base de Données",
      description:
        "Conception, création et exploitation d'une base de données relationnelle, du modèle conceptuel jusqu'aux requêtes d'analyse.",
      technologies: ['SQL', 'MySQL', 'Python', 'Modélisation'],
      status: '✓ Completed',
      borderColor: 'border-purple-500/30',
      hoverColor: 'hover:border-purple-400/50',
      pdfUnavailable: true,
      details: [
        'Conception du modèle conceptuel et logique des données',
        'Création de la base et insertion des jeux de données',
        'Requêtes SQL d\u2019extraction et d\u2019analyse',
      ],
      apport: [
        'Comprendre comment une donnée bien modélisée simplifie tout le reste',
        'Écrire des requêtes SQL fiables pour répondre à une question métier',
      ],
    },
    {
      slug: 'sae-systemes-reseaux',
      title: 'sae-systemes-reseaux.md',
      subtitle: 'SAE 2.03 & 1.03 - Systèmes & Réseaux',
      description:
        "Configuration et déploiement complet de services réseau avec Linux : serveur web, DNS et DHCP.",
      technologies: ['Linux', 'Apache', 'DNS', 'DHCP'],
      status: '✓ Completed',
      borderColor: 'border-green-500/30',
      hoverColor: 'hover:border-green-400/50',
      pdfUnavailable: true,
      details: [
        'Configuration de serveurs Linux',
        'Mise en place des services DNS et DHCP',
        'Déploiement d\u2019un serveur web Apache',
      ],
      apport: [
        'Démystifier ce qui se passe « derrière » une connexion réseau',
        'Travailler en ligne de commande avec méthode et prudence',
      ],
    },
    {
      slug: 'sae-gestion-projet',
      title: 'sae-gestion-projet.md',
      subtitle: "SAE 1.05 - Gestion de Projet & Travail d'Équipe",
      description:
        "Analyse et recueil des besoins pour améliorer les services de l'IUT, en équipe et avec une démarche structurée.",
      technologies: ['Analyse', 'UML', 'Git', 'Communication'],
      status: '✓ Completed',
      borderColor: 'border-pink-500/30',
      hoverColor: 'hover:border-pink-400/50',
      pdfUnavailable: true,
      details: [
        'Recueil et analyse des besoins utilisateurs',
        'Formalisation avec des diagrammes UML',
        'Organisation du travail d\u2019équipe et versionnage avec Git',
      ],
      apport: [
        'Écouter un besoin avant de proposer une solution',
        'Coordonner un travail à plusieurs et tenir des délais',
      ],
    },
    {
      slug: 'python-module-conception',
      title: 'SAE_Python_ModuleConception',
      subtitle: 'SAE Python - Conception Modulaire',
      description:
        'Développement modulaire en Python avec analyse de la complexité algorithmique des solutions.',
      technologies: ['Python', 'POO', 'Algorithmique'],
      status: '✓ Completed',
      borderColor: 'border-cyan-500/30',
      hoverColor: 'hover:border-cyan-400/50',
      pdfUnavailable: true,
      details: [
        'Découpage du code en modules réutilisables',
        'Analyse de la complexité algorithmique',
        'Tests des différentes fonctions développées',
      ],
      apport: [
        'Écrire du code lisible et réutilisable plutôt que « qui marche »',
        'Évaluer le coût d\u2019un algorithme avant de le choisir',
      ],
    },
  ]

  useEffect(() => {
    const target = searchParams.get('project')
    if (target) {
      setHighlighted(target)
      const el = document.getElementById(`project-${target}`)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }, 150)
      }
      const timeout = setTimeout(() => setHighlighted(null), 2500)
      return () => clearTimeout(timeout)
    }
  }, [searchParams])

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16">
          <h1 className="text-4xl font-bold md:text-5xl mb-4">
            <span className="text-gray-500">$</span>{' '}
            <span className="gradient-text">ls -la ./projects/</span>
          </h1>
          <p className="text-xl text-gray-300">
            <span className="text-green-400">// </span>
            Mes projets universitaires et réalisations techniques
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => {
            return (
              <ProjectModal key={index} project={project}>
                <Card
                  id={`project-${project.slug}`}
                  className={`bg-gray-800 border-2 ${project.borderColor} ${project.hoverColor} transition-all group cursor-pointer ${
                    highlighted === project.slug
                      ? 'ring-2 ring-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.4)]'
                      : ''
                  }`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="gradient-text font-mono text-lg flex items-center">
                          {/* Icône conditionnelle selon le titre */}
                          {project.title.includes('colis') && (
                            <Package className="mr-2 h-5 w-5" />
                          )}
                          {project.title.includes('java') && (
                            <Code className="mr-2 h-5 w-5" />
                          )}
                          {project.title.includes('donnees') && (
                            <Database className="mr-2 h-5 w-5" />
                          )}
                          {project.title.includes('reseaux') && (
                            <Network className="mr-2 h-5 w-5" />
                          )}
                          {project.title.includes('projet') && (
                            <Users className="mr-2 h-5 w-5" />
                          )}
                          {project.title.includes('cosmos') && (
                            <Sparkles className="mr-2 h-5 w-5" />
                          )}
                          {project.title}
                        </CardTitle>
                        {project.subtitle && (
                          <p className="text-gray-400 text-sm mt-1 font-mono">
                            {project.subtitle}
                          </p>
                        )}
                        <CardDescription className="text-gray-400 flex items-center space-x-4 mt-2">
                          <span>{project.status}</span>
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-300 text-sm leading-relaxed text-justify">
                      {project.description}
                    </p>
                    <div>
                      <h4 className="text-white font-semibold mb-2 text-sm">
                        Réalisations :
                      </h4>
                      <ul className="space-y-1">
                        {project.details.map((detail, detailIndex) => (
                          <li
                            key={detailIndex}
                            className="text-gray-400 text-xs flex items-start"
                          >
                            <span
                              className={`mr-2 ${
                                detailIndex % 4 === 0
                                  ? 'text-blue-400'
                                  : detailIndex % 4 === 1
                                  ? 'text-green-400'
                                  : detailIndex % 4 === 2
                                  ? 'text-purple-400'
                                  : 'text-pink-400'
                              }`}
                            >
                              •
                            </span>
                            <span className="text-justify">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-white font-semibold mb-2 text-sm">
                        Ce que ça m&apos;a apporté :
                      </h4>
                      <ul className="space-y-1">
                        {project.apport.map((item, apportIndex) => (
                          <li
                            key={apportIndex}
                            className="text-gray-400 text-xs flex items-start"
                          >
                            <span className="mr-2 text-cyan-400">{'>'}</span>
                            <span className="text-justify">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => {
                        const comp = techToCompetence[tech]
                        const colorClass =
                          techIndex % 5 === 0
                            ? 'border-blue-500/50 text-blue-400'
                            : techIndex % 5 === 1
                            ? 'border-green-500/50 text-green-400'
                            : techIndex % 5 === 2
                            ? 'border-purple-500/50 text-purple-400'
                            : techIndex % 5 === 3
                            ? 'border-pink-500/50 text-pink-400'
                            : 'border-orange-500/50 text-orange-400'

                        if (comp) {
                          return (
                            <Link
                              key={techIndex}
                              href={`/skills?competence=${comp.id}#competence-${comp.id}`}
                              onClick={(e) => e.stopPropagation()}
                              title={`Voir la compétence ${comp.code} — ${comp.title}`}
                            >
                              <Badge
                                variant="outline"
                                className={`font-mono text-xs cursor-pointer transition-all hover:scale-105 hover:bg-gray-700 ${colorClass}`}
                              >
                                {tech}
                              </Badge>
                            </Link>
                          )
                        }

                        return (
                          <Badge
                            key={techIndex}
                            variant="outline"
                            className={`font-mono text-xs ${colorClass}`}
                          >
                            {tech}
                          </Badge>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </ProjectModal>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={null}>
      <ProjectsContent />
    </Suspense>
  )
}
