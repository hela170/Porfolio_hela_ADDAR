"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Code, ExternalLink as ExternalLinkIcon } from "lucide-react"

// Correspondance technologie -> compétence (cohérente avec la page Skills)
const techToCompetence: Record<string, { id: string; code: string; title: string }> = {
  "Vue.js": { id: "c1", code: "C1", title: "Réaliser" },
  Java: { id: "c1", code: "C1", title: "Réaliser" },
  PHP: { id: "c1", code: "C1", title: "Réaliser" },
  Flask: { id: "c1", code: "C1", title: "Réaliser" },
  HTML: { id: "c1", code: "C1", title: "Réaliser" },
  CSS: { id: "c1", code: "C1", title: "Réaliser" },
  JavaScript: { id: "c1", code: "C1", title: "Réaliser" },
  CAS: { id: "c1", code: "C1", title: "Réaliser" },
  Python: { id: "c2", code: "C2", title: "Optimiser" },
  SQL: { id: "c4", code: "C4", title: "Gérer" },
  TypeScript: { id: "c2", code: "C2", title: "Optimiser" },
  Bash: { id: "c3", code: "C3", title: "Administrer" },
  Linux: { id: "c3", code: "C3", title: "Administrer" },
  Apache: { id: "c3", code: "C3", title: "Administrer" },
  DNS: { id: "c3", code: "C3", title: "Administrer" },
  DHCP: { id: "c3", code: "C3", title: "Administrer" },
  MySQL: { id: "c4", code: "C4", title: "Gérer" },
  Pandas: { id: "c4", code: "C4", title: "Gérer" },
  Modélisation: { id: "c5", code: "C5", title: "Conduire" },
  UML: { id: "c5", code: "C5", title: "Conduire" },
  Analyse: { id: "c5", code: "C5", title: "Conduire" },
  Trello: { id: "c5", code: "C5", title: "Conduire" },
  "Gestion équipe": { id: "c5", code: "C5", title: "Conduire" },
  Git: { id: "c6", code: "C6", title: "Collaborer" },
  "Code review": { id: "c6", code: "C6", title: "Collaborer" },
  Communication: { id: "c6", code: "C6", title: "Collaborer" },
  POO: { id: "c1", code: "C1", title: "Réaliser" },
  Algorithmique: { id: "c2", code: "C2", title: "Optimiser" },
}

interface ProjectModalProps {
  project: {
    title: string
    subtitle?: string
    description: string
    technologies: string[]
    details: string[]
    pdfPath?: string
    pdfUnavailable?: boolean
    externalLink?: string
    linkLabel?: string
    fullContent?: {
      objective: string
      context: string
      codeExample?: string
      sqlExample?: string
    }
  }
  children: React.ReactNode
}

export default function ProjectModal({ project, children }: ProjectModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleDownloadPDF = () => {
    if (project.pdfPath) {
      // Créer un lien de téléchargement
      const link = document.createElement("a")
      link.href = project.pdfPath
      link.download = `${project.title.replace(".md", "")}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-800 border-2 border-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30">
        <DialogHeader>
          <DialogTitle className="gradient-text font-mono text-xl">{project.subtitle || project.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => {
              const comp = techToCompetence[tech]
              const colorClass =
                index % 5 === 0
                  ? "border-blue-500/50 text-blue-400"
                  : index % 5 === 1
                    ? "border-green-500/50 text-green-400"
                    : index % 5 === 2
                      ? "border-purple-500/50 text-purple-400"
                      : index % 5 === 3
                        ? "border-pink-500/50 text-pink-400"
                        : "border-orange-500/50 text-orange-400"

              if (comp) {
                return (
                  <Link
                    key={index}
                    href={`/skills?competence=${comp.id}#competence-${comp.id}`}
                    title={`Voir la compétence ${comp.code} — ${comp.title}`}
                  >
                    <Badge
                      variant="outline"
                      className={`font-mono cursor-pointer transition-all hover:scale-105 hover:bg-gray-600 ${colorClass}`}
                    >
                      {tech}
                    </Badge>
                  </Link>
                )
              }

              return (
                <Badge key={index} variant="outline" className={`font-mono ${colorClass}`}>
                  {tech}
                </Badge>
              )
            })}
          </div>

          {/* Objective */}
          {project.fullContent?.objective && (
            <Card className="bg-gray-700 border-2 border-blue-500/20">
              <CardHeader>
                <CardTitle className="text-blue-400 text-lg">Objectif</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-justify">{project.fullContent.objective}</p>
              </CardContent>
            </Card>
          )}

          {/* Context */}
          {project.fullContent?.context && (
            <Card className="bg-gray-700 border-2 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-purple-400 text-lg">Contexte</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-justify">{project.fullContent.context}</p>
              </CardContent>
            </Card>
          )}

          {/* Code Example */}
          {project.fullContent?.codeExample && (
            <Card className="bg-gray-700 border-2 border-green-500/20">
              <CardHeader>
                <CardTitle className="text-green-400 text-lg flex items-center">
                  <Code className="mr-2 h-5 w-5" />
                  Exemple de Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto border border-cyan-500/20">
                  <code className="gradient-text text-sm font-mono">{project.fullContent.codeExample}</code>
                </pre>
              </CardContent>
            </Card>
          )}

          {/* SQL Example */}
          {project.fullContent?.sqlExample && (
            <Card className="bg-gray-700 border-2 border-orange-500/20">
              <CardHeader>
                <CardTitle className="text-orange-400 text-lg">Requêtes SQL Générées</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto border border-pink-500/20">
                  <code className="gradient-text text-sm font-mono">{project.fullContent.sqlExample}</code>
                </pre>
              </CardContent>
            </Card>
          )}

          {/* Download / External Link Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {project.pdfPath && (
              <Button
                onClick={handleDownloadPDF}
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 font-mono"
              >
                <Download className="mr-2 h-4 w-4" />
                Télécharger le PDF
              </Button>
            )}
            {project.pdfUnavailable && (
              <Button
                disabled
                title="PDF non disponible pour le moment"
                className="bg-gray-700 text-gray-400 font-mono cursor-not-allowed opacity-60 hover:bg-gray-700"
              >
                <Download className="mr-2 h-4 w-4" />
                PDF non disponible
              </Button>
            )}
            {project.externalLink && (
              <Button
                asChild
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white hover:from-purple-500 hover:via-pink-500 hover:to-orange-400 font-mono"
              >
                <a href={project.externalLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLinkIcon className="mr-2 h-4 w-4" />
                  {project.linkLabel || "Voir le site"}
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
