import React from 'react';
import {
    XpMyComputer, XpUser, XpFolder, XpGears,
    XpBriefcase, XpBook, XpCertificate, XpMail
} from './components/desktop/XpIcons';

// Import all sections
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Education from './components/Education';
import Certificates from './components/Certificates';

export const APPS = [
    { id: 'welcome', title: 'Welcome Center', icon: <XpMyComputer />, component: <Hero /> },
    { id: 'about', title: 'About Me', icon: <XpUser />, component: <About /> },
    { id: 'projects', title: 'Projects', icon: <XpFolder />, component: <Projects /> },
    { id: 'skills', title: 'Skills', icon: <XpGears />, component: <Skills /> },
    { id: 'experience', title: 'Experience', icon: <XpBriefcase />, component: <Experience /> },
    { id: 'education', title: 'Education', icon: <XpBook />, component: <Education /> },
    { id: 'certificates', title: 'Certificates', icon: <XpCertificate />, component: <Certificates /> },
    { id: 'contact', title: 'Contact', icon: <XpMail />, component: <Contact /> },
];
