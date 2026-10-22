'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Code2,
  Layers,
  Database,
  FolderGit2,
  BarChart3,
  Sparkles,
  Zap,
  CheckCircle2,
  Globe,
  Smartphone,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react'

// ─── Brand Icons ───
function BrandIcon({ name, color }: { name: string; color: string }) {
  switch (name) {
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M7 16.5c.5.8 1.2 1.3 2.1 1.3 1.1 0 1.9-.6 1.9-1.8v-6h1.8v6c0 2.1-1.3 3.1-3.6 3.1-1.6 0-2.8-.7-3.4-2l1.2-.6zm8.8-4.9c-.9 0-1.5.4-1.5 1.1 0 .8.6 1.1 1.7 1.5 1.7.6 2.7 1.4 2.7 2.9 0 1.8-1.5 2.9-3.6 2.9-1.5 0-2.7-.6-3.4-1.9l1.4-.8c.4.8 1.1 1.2 2 1.2 1 0 1.7-.5 1.7-1.4 0-.8-.6-1.1-1.6-1.5-1.7-.6-2.8-1.3-2.8-2.9 0-1.7 1.4-2.7 3.3-2.7 1.3 0 2.4.5 3 1.5l-1.3.8c-.4-.7-.9-.9-1.6-.9z"
            fill="#000000"
          />
        </svg>
      )
    case 'PHP':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <ellipse cx="12" cy="12" rx="11" ry="8.5" fill="#777BB4" />
          <text x="12" y="14.5" fontSize="7" fontWeight="bold" fill="#ffffff" textAnchor="middle" fontFamily="Arial, sans-serif">php</text>
        </svg>
      )
    case 'HTML / CSS':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M2.5 2L4 19l8 3 8-3 1.5-17H2.5z" fill="#E34F26" />
          <path d="M12 3.8v16.5l6.7-2.5L19.8 3.8H12z" fill="#EF652A" />
          <path d="M6 7.5h12l-.3 3.2H9.2l.3 3.3h7.8l-.6 6-4.7 1.5-4.7-1.5-.3-3.8h2.6l.1 1.9 2.3.7 2.3-.7.3-3.2H6.4L6 7.5z" fill="#ffffff" />
        </svg>
      )
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M11.8 2c-4 0-3.7 1.7-3.7 1.7l.01 1.8h3.8v.5H6.3S2.5 5.6 2.5 9.7c0 4 3.3 3.9 3.3 3.9h1.1v-1.6s-.1-1.9 1.9-1.9h3.7s1.8.03 1.8-1.8V4.3s.4-2.3-2.5-2.3zm-1.8 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z" fill="#3776AB" />
          <path d="M12.2 22c4 0 3.7-1.7 3.7-1.7l-.01-1.8h-3.8v-.5h5.6s3.8.4 3.8-3.7c0-4-3.3-3.9-3.3-3.9h-1.1v1.6s.1 1.9-1.9 1.9h-3.7s-1.8-.03-1.8 1.8v3.9s-.4 2.3 2.5 2.3zm1.8-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z" fill="#FFD43B" />
        </svg>
      )
    case 'Dart':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M4 4l6.5 16 9.5-6.5L16.5 4H4z" fill="#0175C2" />
          <path d="M10.5 20l9.5-6.5-6-3.5-3.5 10z" fill="#02569B" />
          <path d="M4 4l6.5 16 3.5-10L4 4z" fill="#29B6F6" />
        </svg>
      )
    case 'React':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(90 12 12)" />
          <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(150 12 12)" />
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
        </svg>
      )
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <circle cx="12" cy="12" r="10" fill="#000000" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <path d="M8 7v10h2.2V11.2l6.2 5.8h1.6V7h-2.2v5.8L9.6 7H8z" fill="#ffffff" />
        </svg>
      )
    case 'React Native':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect x="5" y="2" width="14" height="20" rx="3" stroke="#61DAFB" strokeWidth="1.6" />
          <circle cx="12" cy="18" r="1" fill="#61DAFB" />
          <ellipse cx="12" cy="9.5" rx="1.8" ry="4.5" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(45 12 9.5)" />
          <ellipse cx="12" cy="9.5" rx="1.8" ry="4.5" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(-45 12 9.5)" />
          <circle cx="12" cy="9.5" r="1" fill="#61DAFB" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M12 2l9 5.2v10.4l-9 5.2-9-5.2V7.2L12 2z" fill="#539E43" />
          <path d="M12 6.5l5.5 3.2v6.4L12 19.3l-5.5-3.2V9.7L12 6.5z" fill="#333333" />
          <path d="M10 9h4v1.8h-4zM10 12h4v3h-4z" fill="#539E43" />
        </svg>
      )
    case 'Laravel':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M4.5 6.5l7-4 7 4-7 4-7-4zm0 5.5l7 4 7-4v4l-7 4-7-4v-4zm0-2.5l7 4v3.5l-7-4v-3.5zm14 0v3.5l-7 4v-3.5l7-4z" fill="#FF2D20" />
        </svg>
      )
    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M14 2L4 12l3.2 3.2L19.5 3h-5.5z" fill="#02569B" />
          <path d="M13.5 11.5L9.2 15.8 13.5 20H19l-5.5-5.5 5.5-5.5h-5.5z" fill="#0175C2" />
          <path d="M9.2 15.8L6.8 18.2 10.6 22h5.5l-3.8-3.8-3.1-2.4z" fill="#29B6F6" />
        </svg>
      )
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect width="24" height="24" rx="4" fill="#00618A" />
          <path d="M6 16.5c2.5-3.5 6-4.5 11-2.5-1.5 1.5-3.5 2.5-6.5 2.5h-4.5zm0-8c3.5 0 6.5 1.5 8 4-3 1-6.5.5-8-4z" fill="#E48E00" />
          <circle cx="8" cy="9.5" r="1" fill="#ffffff" />
        </svg>
      )
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M12 2C11.5 4 6 8.5 6 13.8c0 4.2 3.1 7.2 6 8.2 2.9-1 6-4 6-8.2C18 8.5 12.5 4 12 2z" fill="#47A248" />
          <path d="M12 2v20c-.3-.1-1-.4-1.3-.7-2.3-1.6-3.7-4.2-3.7-7.5C7 9.8 11.5 5 12 2z" fill="#499D4A" />
          <path d="M11.8 12.8v8.8c.1.1.2.2.3.3V12.8h-.3z" fill="#ffffff" />
        </svg>
      )
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <circle cx="12" cy="12" r="10" fill="#336791" />
          <path d="M12 5.5c-3.5 0-5.5 2.2-5.5 5.5 0 2.2 1.2 4.2 3 5v3h2.5v-2.2c1.8-.2 3.2-1.5 3.5-3.3h-1.8c-.3.8-1 1.2-1.7 1.2s-1.5-.5-1.5-1.5v-.5h5.5c.3-1.2 0-2.8-.5-3.7-.8-1.5-2.2-3.5-3.5-3.5zm-2 4.5c.5 0 1 .4 1 1s-.5 1-1 1-1-.4-1-1 .5-1 1-1z" fill="#ffffff" />
        </svg>
      )
    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M4.5 17.5L7 3.5l3.8 6.5-6.3 7.5z" fill="#FFC400" />
          <path d="M19.5 17.5L16 6.5l-5.2 3.5 8.7 7.5z" fill="#FFA000" />
          <path d="M10.8 10l-3.8-6.5-2.5 14 15 0-8.7-7.5z" fill="#FF8F00" />
          <path d="M4.5 17.5l7.5 4.5 7.5-4.5-7.5-4-7.5 4z" fill="#FF6F00" />
        </svg>
      )
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M21.6 10.9L13.1 2.4a1.6 1.6 0 00-2.3 0L8.6 4.6l3 3a1.9 1.9 0 012.4 2.4l2.9 2.9a1.9 1.9 0 011.8 3.1 1.9 1.9 0 01-2.7 0 1.9 1.9 0 010-2.7l-2.8-2.8v-3.8a1.9 1.9 0 01-1.3-1.8c0-.7.4-1.3.9-1.6L9.9 6.2 2.4 13.7a1.6 1.6 0 000 2.3l8.5 8.5a1.6 1.6 0 002.3 0l8.4-8.4a1.6 1.6 0 000-2.3z" fill="#F05032" />
        </svg>
      )
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fill="#24292E" />
        </svg>
      )
    case 'Trello':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect width="24" height="24" rx="4" fill="#0052CC" />
          <rect x="4.5" y="4.5" width="6" height="12" rx="1.5" fill="#ffffff" />
          <rect x="13.5" y="4.5" width="6" height="8" rx="1.5" fill="#ffffff" />
        </svg>
      )
    case 'Excel':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect width="24" height="24" rx="4" fill="#107C41" />
          <path d="M5 6l9-2v16l-9-2V6z" fill="#0C592E" />
          <text x="9.5" y="15" fontSize="9" fontWeight="bold" fill="#ffffff" textAnchor="middle" fontFamily="Arial, sans-serif">X</text>
          <path d="M14 6h5v12h-5V6z" fill="#185C37" />
          <path d="M15.5 8h2.5M15.5 11h2.5M15.5 14h2.5" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />
        </svg>
      )
    case 'Power BI':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect x="3" y="12" width="4.5" height="9" rx="1" fill="#F2C811" />
          <rect x="9.5" y="7" width="4.5" height="14" rx="1" fill="#E8B500" />
          <rect x="16" y="3" width="4.5" height="18" rx="1" fill="#D99B00" />
        </svg>
      )
    case 'Tableau':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect width="24" height="24" rx="4" fill="#E97627" />
          <path d="M12 4v4m0 8v4M4 12h4m8 0h4" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M12 9v6M9 12h6" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    case 'Google Analytics':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect width="24" height="24" rx="4" fill="#E37400" />
          <rect x="5" y="14" width="3" height="6" rx="1" fill="#FFC107" />
          <rect x="10.5" y="9" width="3" height="11" rx="1" fill="#FFA000" />
          <circle cx="17.5" cy="6.5" r="2.5" fill="#ffffff" />
          <rect x="16" y="9" width="3" height="11" rx="1" fill="#ffffff" />
        </svg>
      )
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect width="24" height="24" rx="5" fill="#ED8B00" />
          <path d="M8.5 7.2c.4 1-.5 1.8-1 2.3-.4.4-.6.8-.4 1.3.2.4.7.6 1.2.5-.5.7-1.3.8-1.8.5-.6-.3-.8-.9-.6-1.5.2-.6.7-1.2 1.1-1.7.4-.5.7-.9.7-1.3l-.2-.1z" fill="#ffffff" />
          <path d="M12.5 5.8c.6 1.2-.5 2.2-1.2 2.8-.5.5-.7 1-.5 1.5.3.5.9.7 1.5.6-.7.8-1.6 1-2.2.6-.7-.4-.9-1.1-.7-1.8.3-.8.9-1.5 1.4-2.1.4-.5.8-1 .8-1.5l-.1-.1z" fill="#ffffff" />
          <path d="M6 14.2c2.5 1.2 8.5 1.2 11 0-.9 1.8-3.2 2.6-5.5 2.6s-4.6-.8-5.5-2.6z" fill="#ffffff" />
          <path d="M7.2 17.5c2.2.8 6.4.8 8.6 0-.7 1.2-2.5 1.7-4.3 1.7s-3.6-.5-4.3-1.7z" fill="#ffffff" />
        </svg>
      )
    case 'C#':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect width="24" height="24" rx="5" fill="#68217A" />
          <path d="M11 8.5c-.8-.5-1.7-.7-2.6-.6-2.2.2-3.8 2-3.8 4.2 0 2.3 1.6 4.1 3.8 4.2.9.1 1.8-.1 2.6-.6.4-.3.6-.7.4-1.1-.2-.4-.7-.5-1.1-.3-.6.3-1.2.4-1.9.4-1.3-.1-2.3-1.2-2.3-2.6 0-1.4 1-2.5 2.3-2.6.7 0 1.3.1 1.9.4.4.2.9.1 1.1-.3.2-.4 0-.8-.4-1.1z" fill="#ffffff" />
          <path d="M14.5 9.2h1.1l-.3 1.8h1.6l.3-1.8h1.1l-.3 1.8h1v1.1h-1.2l-.3 1.8h1.2v1.1h-1.4l-.3 1.8h-1.1l.3-1.8h-1.6l-.3 1.8h-1.1l.3-1.8h-1v-1.1h1.2l.3-1.8h-1.2V11h1.4l.3-1.8zm.8 2.9l-.3 1.8h1.6l.3-1.8h-1.6z" fill="#ffffff" />
        </svg>
      )
    default:
      return (
        <div style={{
          width: 28, height: 28, borderRadius: 6,
          background: `linear-gradient(135deg, ${color || '#a8472d'}, ${color || '#a8472d'}88)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 'bold', fontSize: 11,
        }}>
          {name.slice(0, 2).toUpperCase()}
        </div>
      )
  }
}

// ─── Categories data ───
const categories = [
  {
    id: 'langages',
    title: 'Langages',
    icon: Code2,
    gradient: 'linear-gradient(135deg, #e06c4b, #c75b3c)',
    accent: '#e06c4b',
    lightBg: 'rgba(224, 108, 75, 0.1)',
    tagline: 'Socle fondamental pour construire des algorithmes robustes et performants.',
    items: [
      { name: 'JavaScript', desc: 'ES6+, Asynchrone, DOM & Logique moderne', badge: 'Frontend & Backend', brandColor: '#F7DF1E' },
      { name: 'PHP', desc: 'POO, MVC, Architectures serveur robustes', badge: 'Backend Web', brandColor: '#777BB4' },
      { name: 'Java', desc: 'POO robuste, Spring Boot, microservices & APIs serveur d\'entreprise', badge: 'Backend Enterprise', brandColor: '#ED8B00' },
      { name: 'C#', desc: 'Écosystème .NET, APIs REST performantes & programmation orientée objet', badge: 'Backend .NET', brandColor: '#68217A' },
      { name: 'HTML / CSS', desc: 'HTML5 sémantique, CSS3 moderne, Flexbox, Grid & Responsive', badge: 'Structure & Style', brandColor: '#E34F26' },
      { name: 'Python', desc: 'Scripts, automatisation de tâches & manipulation de données', badge: 'Scripting & Data', brandColor: '#3776AB' },
      { name: 'Dart', desc: 'Typage strict & POO au cœur de Flutter', badge: 'Mobile First', brandColor: '#0175C2' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Bibliothèques',
    icon: Layers,
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    accent: '#6366f1',
    lightBg: 'rgba(99, 102, 241, 0.1)',
    tagline: 'Écosystèmes modernes pour accélérer le développement web et mobile.',
    items: [
      { name: 'React', desc: 'Composants dynamiques, state management & UI réactives', badge: 'SPA & Web App', brandColor: '#61DAFB' },
      { name: 'Next.js', desc: 'App Router, SSR, SSG, API routes & performance SEO', badge: 'Full Stack React', brandColor: '#000000' },
      { name: 'React Native', desc: 'Applications mobiles natives cross-platform iOS & Android', badge: 'Mobile App', brandColor: '#61DAFB' },
      { name: 'Node.js', desc: 'APIs REST rapides, middlewares & microservices légers', badge: 'Runtime Backend', brandColor: '#539E43' },
      { name: 'Laravel', desc: 'Architecture MVC, Eloquent ORM, sécurité & APIs robustes', badge: 'PHP Framework', brandColor: '#FF2D20' },
      { name: 'Flutter', desc: 'Interfaces mobiles riches, animations à 60 fps & pixel-perfect', badge: 'iOS & Android', brandColor: '#02569B' },
    ],
  },
  {
    id: 'databases',
    title: 'Bases de données',
    icon: Database,
    gradient: 'linear-gradient(135deg, #0ea5e9, #06b6d4)',
    accent: '#0ea5e9',
    lightBg: 'rgba(14, 165, 233, 0.1)',
    tagline: 'Modélisation, persistance et intégrité optimale des données.',
    items: [
      { name: 'MySQL', desc: 'SGBD relationnel, requêtes SQL complexes & indexation', badge: 'SQL Relationnel', brandColor: '#00618A' },
      { name: 'MongoDB', desc: 'Base NoSQL orientée documents, schémas flexibles JSON/BSON', badge: 'NoSQL Cloud', brandColor: '#47A248' },
      { name: 'PostgreSQL', desc: 'Relations avancées, conformité ACID & haute fiabilité', badge: 'Enterprise SQL', brandColor: '#336791' },
      { name: 'Firebase', desc: 'Firestore, authentification, temps réel & Cloud Storage', badge: 'BaaS / Realtime', brandColor: '#FFCA28' },
    ],
  },
  {
    id: 'organisation',
    title: 'Organisation & Collaboration',
    icon: FolderGit2,
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    accent: '#10b981',
    lightBg: 'rgba(16, 185, 129, 0.1)',
    tagline: 'Rigueur de versioning, travail d\'équipe agile et gestion de sprints.',
    items: [
      { name: 'Git', desc: 'Contrôle de versioning, branches, merges & résolution de conflits', badge: 'Versioning', brandColor: '#F05032' },
      { name: 'GitHub', desc: 'Dépôts distants, pull requests, revues de code & CI/CD', badge: 'Collaboration', brandColor: '#24292E' },
      { name: 'Trello', desc: 'Méthodes Agile / Kanban, découpage de tâches & suivi', badge: 'Gestion Agile', brandColor: '#0052CC' },
    ],
  },
  {
    id: 'donnees',
    title: 'Données & Business Intelligence',
    icon: BarChart3,
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    accent: '#f59e0b',
    lightBg: 'rgba(245, 158, 11, 0.1)',
    tagline: 'Transformation des données brutes en indicateurs stratégiques clairs.',
    items: [
      { name: 'Excel', desc: 'Tableaux croisés dynamiques, formules avancées & nettoyage', badge: 'Analyse Avancée', brandColor: '#107C41' },
      { name: 'Power BI', desc: 'Tableaux de bord interactifs, mesures DAX & modélisation', badge: 'Data Visualisation', brandColor: '#F2C811' },
      { name: 'Tableau', desc: 'Data storytelling, dashboards analytiques & KPIs métier', badge: 'Visual Analytics', brandColor: '#E97627' },
      { name: 'Google Analytics', desc: 'Suivi des conversions, acquisition de trafic & UX metrics', badge: 'Web Analytics', brandColor: '#E37400' },
    ],
  },
]

// ─── Skill Card with 3D tilt ───
function SkillCard({ skill, index }: {
  skill: { name: string; desc: string; badge: string; brandColor: string };
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -6
    const rotateY = ((x - centerX) / centerX) * 6
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    const glowEl = card.querySelector('.sk-card-glow') as HTMLElement
    if (glowEl) {
      glowEl.style.background = `radial-gradient(circle at ${x}px ${y}px, ${skill.brandColor}18 0%, transparent 70%)`
    }
  }, [skill.brandColor])

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    const glowEl = card.querySelector('.sk-card-glow') as HTMLElement
    if (glowEl) {
      glowEl.style.background = 'transparent'
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className="sk-skill-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        '--sk-brand': skill.brandColor,
        '--sk-delay': `${index * 60}ms`,
      } as React.CSSProperties}
    >
      <div className="sk-card-glow" />
      <div className="sk-card-inner">
        {/* Top row: icon + badge */}
        <div className="sk-card-top">
          <div className="sk-icon-container">
            <BrandIcon name={skill.name} color={skill.brandColor} />
          </div>
          <span className="sk-badge-tag" style={{
            background: `${skill.brandColor}14`,
            color: skill.brandColor === '#000000' || skill.brandColor === '#24292E' ? '#17211d' : skill.brandColor,
            borderColor: `${skill.brandColor}28`,
          }}>
            {skill.badge}
          </span>
        </div>

        {/* Name */}
        <h4 className="sk-card-name">{skill.name}</h4>

        {/* Description */}
        <p className="sk-card-desc">{skill.desc}</p>
      </div>
    </div>
  )
}


export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0].id)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const activeCat = categories.find(c => c.id === activeCategory)!
  const ActiveIcon = activeCat.icon
  const totalSkills = categories.reduce((sum, c) => sum + c.items.length, 0)

  return (
    <section id="competences" className="sk-section" ref={sectionRef}>

      {/* Animated background orbs */}
      <div className="sk-bg-orbs">
        <div className="sk-orb sk-orb-1" />
        <div className="sk-orb sk-orb-2" />
        <div className="sk-orb sk-orb-3" />
      </div>

      {/* Floating grid pattern */}
      <div className="sk-grid-pattern" />

      <div className={`sk-container ${isVisible ? 'sk-visible' : ''}`}>

        {/* ════ Header ════ */}
        <div className="sk-header">
          <div className="sk-label-badge">
            <Sparkles size={13} />
            <span>Compétences</span>
          </div>

          <h2 className="sk-heading">
            Outils & <em>Technologies</em>
          </h2>

          <p className="sk-subheading">
            Ce que j&apos;utilise au quotidien pour concevoir, développer et livrer des applications
            web et mobiles robustes, esthétiques et orientées résultats.
          </p>

          {/* Stats ribbon */}
          <div className="sk-stats-ribbon">
            <div className="sk-stat">
              <span className="sk-stat-number">{totalSkills}+</span>
              <span className="sk-stat-text">Technologies</span>
            </div>
            <div className="sk-stat-sep" />
            <div className="sk-stat">
              <Globe size={16} className="sk-stat-icon" />
              <span className="sk-stat-text">Full Stack Web</span>
            </div>
            <div className="sk-stat-sep" />
            <div className="sk-stat">
              <Smartphone size={16} className="sk-stat-icon" />
              <span className="sk-stat-text">Mobile Cross-Platform</span>
            </div>
            <div className="sk-stat-sep" />
            <div className="sk-stat">
              <BarChart3 size={16} className="sk-stat-icon" />
              <span className="sk-stat-text">Data & Analytics</span>
            </div>
          </div>
        </div>

        {/* ════ Category Navigation ════ */}
        <div className="sk-cat-nav">
          {categories.map((cat) => {
            const CatIcon = cat.icon
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                className={`sk-cat-btn ${isActive ? 'sk-cat-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                style={isActive ? {
                  background: cat.gradient,
                  borderColor: 'transparent',
                  boxShadow: `0 8px 24px ${cat.accent}33`,
                } : {}}
              >
                <CatIcon size={18} />
                <span className="sk-cat-btn-text">{cat.title}</span>
                <span className="sk-cat-count">{cat.items.length}</span>
              </button>
            )
          })}
        </div>

        {/* ════ Active Category Section ════ */}
        <div className="sk-active-section" key={activeCategory}>
          {/* Category hero bar */}
          <div className="sk-cat-hero" style={{ '--cat-gradient': activeCat.gradient, '--cat-accent': activeCat.accent } as React.CSSProperties}>
            <div className="sk-cat-hero-left">
              <div className="sk-cat-hero-icon" style={{ background: activeCat.lightBg, color: activeCat.accent }}>
                <ActiveIcon size={24} />
              </div>
              <div>
                <h3 className="sk-cat-hero-title">{activeCat.title}</h3>
                <p className="sk-cat-hero-tagline">{activeCat.tagline}</p>
              </div>
            </div>
            <div className="sk-cat-hero-right">
              <span className="sk-cat-hero-count">{activeCat.items.length}</span>
              <span className="sk-cat-hero-label">technologies</span>
            </div>
          </div>

          {/* Skills grid */}
          <div className="sk-cards-grid">
            {activeCat.items.map((skill, i) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* ════ Workflow Pillars ════ */}
        <div className="sk-pillars">
          <div className="sk-pillar">
            <div className="sk-pillar-icon">
              <Zap size={22} />
            </div>
            <h4 className="sk-pillar-title">Performance & Réactivité</h4>
            <p className="sk-pillar-desc">
              Code léger, architecture modulaire et optimisation continue pour des temps de chargement ultra-rapides.
            </p>
            <span className="sk-pillar-link">
              En savoir plus <ArrowUpRight size={13} />
            </span>
          </div>

          <div className="sk-pillar">
            <div className="sk-pillar-icon sk-pillar-icon-2">
              <CheckCircle2 size={22} />
            </div>
            <h4 className="sk-pillar-title">Architecture & Clarté</h4>
            <p className="sk-pillar-desc">
              Organisation rigoureuse avec Git/GitHub, respect des standards modernes et maintenabilité long terme.
            </p>
            <span className="sk-pillar-link">
              En savoir plus <ArrowUpRight size={13} />
            </span>
          </div>

          <div className="sk-pillar">
            <div className="sk-pillar-icon sk-pillar-icon-3">
              <BarChart3 size={22} />
            </div>
            <h4 className="sk-pillar-title">Approche Data-Driven</h4>
            <p className="sk-pillar-desc">
              Intégration d&apos;outils d&apos;analyse pour transformer l&apos;expérience utilisateur en croissance mesurable.
            </p>
            <span className="sk-pillar-link">
              En savoir plus <ArrowUpRight size={13} />
            </span>
          </div>
        </div>

      </div>

      {/* ════ Styles ════ */}
      <style>{`
        /* ─── Section ─── */
        .sk-section {
          position: relative;
          padding: 7rem 1.5rem 6rem;
          background: #eceee8;
          overflow: hidden;
          transition: background 0.3s ease;
        }

        .sk-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* ─── Entrance animations ─── */
        .sk-container > * {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .sk-visible > *:nth-child(1) { opacity: 1; transform: translateY(0); transition-delay: 0s; }
        .sk-visible > *:nth-child(2) { opacity: 1; transform: translateY(0); transition-delay: 0.12s; }
        .sk-visible > *:nth-child(3) { opacity: 1; transform: translateY(0); transition-delay: 0.24s; }
        .sk-visible > *:nth-child(4) { opacity: 1; transform: translateY(0); transition-delay: 0.36s; }

        /* ─── Background orbs ─── */
        .sk-bg-orbs {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .sk-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.35;
          animation: sk-orb-float 18s ease-in-out infinite;
        }

        .sk-orb-1 {
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, #e06c4b44, transparent);
          top: -100px;
          right: -80px;
          animation-delay: 0s;
        }

        .sk-orb-2 {
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, #6366f133, transparent);
          bottom: -60px;
          left: -40px;
          animation-delay: -6s;
        }

        .sk-orb-3 {
          width: 220px;
          height: 220px;
          background: radial-gradient(circle, #0ea5e933, transparent);
          top: 45%;
          left: 55%;
          animation-delay: -12s;
        }

        @keyframes sk-orb-float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -40px) scale(1.08); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
          75% { transform: translate(15px, 35px) scale(1.05); }
        }

        /* ─── Grid pattern ─── */
        .sk-grid-pattern {
          position: absolute;
          inset: 0;
          z-index: 1;
          opacity: 0.03;
          background-image:
            linear-gradient(rgba(23, 33, 29, 1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(23, 33, 29, 1) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        /* ─── Header ─── */
        .sk-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 3rem;
        }

        .sk-label-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 16px;
          background: rgba(168, 71, 45, 0.08);
          border: 1px solid rgba(168, 71, 45, 0.22);
          border-radius: 999px;
          color: #a8472d;
          font-family: 'Syne', sans-serif;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
          animation: sk-badge-glow 3s ease-in-out infinite;
        }

        @keyframes sk-badge-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(168, 71, 45, 0); }
          50% { box-shadow: 0 0 20px 2px rgba(168, 71, 45, 0.12); }
        }

        .sk-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.4rem, 5vw, 3.6rem);
          font-weight: 800;
          color: #17211d;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin: 0 0 1rem;
        }

        .sk-heading em {
          font-style: italic;
          color: #a8472d;
          font-weight: 700;
          position: relative;
        }

        .sk-heading em::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #a8472d, transparent);
          border-radius: 999px;
          opacity: 0.5;
        }

        .sk-subheading {
          font-size: clamp(1rem, 1.8vw, 1.12rem);
          color: #58635d;
          max-width: 680px;
          line-height: 1.7;
          margin: 0 0 2rem;
        }

        /* Stats ribbon */
        .sk-stats-ribbon {
          display: inline-flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(23, 33, 29, 0.1);
          border-radius: 999px;
          padding: 0.55rem 1.4rem;
          gap: 1.1rem;
          flex-wrap: wrap;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(23, 33, 29, 0.05);
        }

        .sk-stat {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 500;
          color: #17211d;
        }

        .sk-stat-number {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          color: #a8472d;
          font-size: 1rem;
        }

        .sk-stat-icon {
          color: #a8472d;
        }

        .sk-stat-sep {
          width: 1px;
          height: 16px;
          background: rgba(23, 33, 29, 0.12);
        }

        /* ─── Category Navigation ─── */
        .sk-cat-nav {
          display: flex;
          gap: 0.6rem;
          margin-bottom: 2rem;
          overflow-x: auto;
          padding: 4px 4px 12px;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .sk-cat-nav::-webkit-scrollbar { display: none; }

        .sk-cat-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0.7rem 1.2rem;
          border-radius: 12px;
          border: 1px solid rgba(23, 33, 29, 0.12);
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #58635d;
          font-family: 'Syne', sans-serif;
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .sk-cat-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent, rgba(255,255,255,0.3));
          opacity: 0;
          transition: opacity 0.3s;
        }

        .sk-cat-btn:hover {
          transform: translateY(-2px);
          border-color: rgba(23, 33, 29, 0.25);
          box-shadow: 0 6px 16px rgba(23, 33, 29, 0.08);
        }

        .sk-cat-btn:hover::before {
          opacity: 1;
        }

        .sk-cat-active {
          color: #ffffff !important;
          border-color: transparent !important;
          transform: translateY(-2px);
        }

        .sk-cat-active .sk-cat-count {
          background: rgba(255, 255, 255, 0.2);
          color: #ffffff;
        }

        .sk-cat-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 22px;
          height: 22px;
          border-radius: 6px;
          background: rgba(23, 33, 29, 0.06);
          font-size: 0.72rem;
          font-weight: 700;
          color: #58635d;
          transition: all 0.3s;
        }

        /* ─── Active Category Section ─── */
        .sk-active-section {
          animation: sk-slide-in 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes sk-slide-in {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Category hero bar */
        .sk-cat-hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(23, 33, 29, 0.08);
          border-radius: 16px;
          padding: 1.4rem 1.8rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 8px 32px rgba(23, 33, 29, 0.04);
          position: relative;
          overflow: hidden;
        }

        .sk-cat-hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--cat-gradient);
          border-radius: 16px 16px 0 0;
        }

        .sk-cat-hero-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .sk-cat-hero-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 12px;
          flex-shrink: 0;
          transition: transform 0.3s;
        }

        .sk-cat-hero:hover .sk-cat-hero-icon {
          transform: scale(1.1) rotate(-5deg);
        }

        .sk-cat-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: #17211d;
          margin: 0 0 0.2rem;
        }

        .sk-cat-hero-tagline {
          font-size: 0.86rem;
          color: #58635d;
          margin: 0;
          max-width: 480px;
        }

        .sk-cat-hero-right {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.15rem;
        }

        .sk-cat-hero-count {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          background: var(--cat-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
        }

        .sk-cat-hero-label {
          font-size: 0.72rem;
          color: #89918b;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        /* ─── Cards Grid ─── */
        .sk-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.2rem;
        }

        /* ─── Skill Card ─── */
        .sk-skill-card {
          position: relative;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(23, 33, 29, 0.08);
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          will-change: transform;
          cursor: default;
          animation: sk-card-enter 0.5s cubic-bezier(0.4, 0, 0.2, 1) backwards;
          animation-delay: var(--sk-delay, 0ms);
        }

        @keyframes sk-card-enter {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.97);
          }
        }

        .sk-skill-card:hover {
          border-color: var(--sk-brand);
          box-shadow:
            0 16px 40px rgba(23, 33, 29, 0.08),
            0 0 0 1px var(--sk-brand),
            inset 0 0 0 1px rgba(255, 255, 255, 0.5);
        }

        .sk-card-glow {
          position: absolute;
          inset: 0;
          z-index: 0;
          transition: background 0.3s ease;
          pointer-events: none;
        }

        .sk-card-inner {
          position: relative;
          z-index: 1;
          padding: 1.4rem;
        }

        /* Card top */
        .sk-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .sk-icon-container {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(23, 33, 29, 0.06);
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(23, 33, 29, 0.05);
          transition: all 0.3s ease;
        }

        .sk-skill-card:hover .sk-icon-container {
          transform: scale(1.08) rotate(-3deg);
          box-shadow: 0 6px 16px rgba(23, 33, 29, 0.08);
        }

        .sk-badge-tag {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 8px;
          border: 1px solid;
          letter-spacing: 0.02em;
        }

        /* Card name */
        .sk-card-name {
          font-family: 'Syne', sans-serif;
          font-size: 1.15rem;
          font-weight: 700;
          color: #17211d;
          margin: 0 0 0.45rem;
          transition: color 0.3s;
        }

        .sk-skill-card:hover .sk-card-name {
          color: var(--sk-brand);
        }

        /* Card description */
        .sk-card-desc {
          font-size: 0.85rem;
          color: #58635d;
          line-height: 1.55;
          margin: 0;
        }

        /* ─── Workflow Pillars ─── */
        .sk-pillars {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.2rem;
          margin-top: 3.2rem;
        }

        .sk-pillar {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(23, 33, 29, 0.08);
          border-radius: 16px;
          padding: 1.6rem;
          display: flex;
          flex-direction: column;
          transition: all 0.35s ease;
          position: relative;
          overflow: hidden;
        }

        .sk-pillar::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #a8472d, #e06c4b);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .sk-pillar:nth-child(2)::before {
          background: linear-gradient(90deg, #6366f1, #8b5cf6);
        }

        .sk-pillar:nth-child(3)::before {
          background: linear-gradient(90deg, #f59e0b, #ef4444);
        }

        .sk-pillar:hover {
          transform: translateY(-4px);
          border-color: rgba(23, 33, 29, 0.15);
          box-shadow: 0 16px 40px rgba(23, 33, 29, 0.08);
        }

        .sk-pillar:hover::before {
          opacity: 1;
        }

        .sk-pillar-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: linear-gradient(135deg, rgba(168, 71, 45, 0.1), rgba(168, 71, 45, 0.05));
          color: #a8472d;
          margin-bottom: 1rem;
          transition: transform 0.3s;
        }

        .sk-pillar:hover .sk-pillar-icon {
          transform: scale(1.1);
        }

        .sk-pillar-icon-2 {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(99, 102, 241, 0.05));
          color: #6366f1;
        }

        .sk-pillar-icon-3 {
          background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.05));
          color: #f59e0b;
        }

        .sk-pillar-title {
          font-family: 'Syne', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #17211d;
          margin: 0 0 0.5rem;
        }

        .sk-pillar-desc {
          font-size: 0.85rem;
          color: #58635d;
          line-height: 1.55;
          margin: 0 0 1rem;
          flex-grow: 1;
        }

        .sk-pillar-link {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #a8472d;
          cursor: pointer;
          transition: gap 0.2s;
        }

        .sk-pillar:nth-child(2) .sk-pillar-link { color: #6366f1; }
        .sk-pillar:nth-child(3) .sk-pillar-link { color: #f59e0b; }

        .sk-pillar:hover .sk-pillar-link {
          gap: 8px;
        }

        /* ─── Responsive ─── */
        @media (max-width: 1024px) {
          .sk-cat-nav {
            flex-wrap: nowrap;
          }

          .sk-cat-btn-text {
            max-width: 120px;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }

        @media (max-width: 768px) {
          .sk-section {
            padding: 5rem 1rem 4rem;
          }

          .sk-pillars {
            grid-template-columns: 1fr;
          }

          .sk-cat-hero {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .sk-cat-hero-left {
            flex-direction: column;
            align-items: center;
          }

          .sk-cat-hero-tagline {
            text-align: center;
          }

          .sk-cards-grid {
            grid-template-columns: 1fr;
          }

          .sk-stats-ribbon {
            border-radius: 16px;
            padding: 0.8rem 1rem;
          }

          .sk-stat-sep {
            display: none;
          }

          .sk-cat-btn {
            padding: 0.55rem 0.9rem;
            font-size: 0.78rem;
          }
        }

        @media (max-width: 480px) {
          .sk-heading {
            font-size: 2rem;
          }

          .sk-cat-btn-text {
            display: none;
          }

          .sk-cat-btn {
            padding: 0.6rem;
            border-radius: 10px;
          }
        }
      `}</style>
    </section>
  )
}
