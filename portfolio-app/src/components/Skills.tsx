"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import * as SiIcons from "react-icons/si";
import * as FaIcons from "react-icons/fa";
import { FaLink, FaTerminal } from "react-icons/fa";
import { skillCategories, type SkillCardSize } from "@/lib/data";
import styles from "./Skills.module.css";

// Robust icon resolver
const getIcon = (name: string) => {
    return (SiIcons as any)[name] || (FaIcons as any)[name] || FaLink;
};

// Prominent icons for each category header
const CATEGORY_ICONS: Record<string, React.ElementType> = {
    leadership: FaIcons.FaUserTie,
    domain: FaIcons.FaPills,
    databases: SiIcons.SiPostgresql,
    engineering: SiIcons.SiReact,
    analytics: FaIcons.FaChartBar,
    genai: SiIcons.SiOpenai,
};

const SIZE_CLASS: Record<SkillCardSize, string> = {
    "2x2": styles.item2x2,
    "1x2": styles.item1x2,
    "2x1": styles.item2x1,
    "1x1": styles.item1x1,
};

export default function Skills() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    return (
        <section id="skills" className={styles.skills}>
            <div className="container">
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.categoryBadge}>Skills &amp; Expertise</span>
                    <h2 className="section-title">Leadership, Domain &amp; Technology</h2>
                    <p className="section-subtitle">
                        Client and delivery leadership in health-tech and pharmaceutical trade, backed by a hands-on technical foundation.
                    </p>
                </motion.div>

                <div className={styles.bentoGrid}>
                    {skillCategories.map((cat, i) => {
                        const CategoryIcon = CATEGORY_ICONS[cat.id] || FaTerminal;
                        const gridClass = SIZE_CLASS[cat.size];

                        return (
                            <motion.div
                                key={cat.id}
                                className={`${styles.card} ${gridClass}`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05, duration: 0.5 }}
                            >
                                <div
                                    className={styles.cardGlow}
                                    style={{ background: `radial-gradient(circle at 100% 0%, ${cat.color}10 0%, transparent 60%)` }}
                                />

                                <div className={styles.cardHeader}>
                                    <div className={styles.headerTop}>
                                        <div className={styles.iconBox} style={{ color: cat.color }}>
                                            <CategoryIcon size={22} />
                                        </div>
                                        <span className={styles.countBadge} style={{ color: cat.color, borderColor: `${cat.color}20` }}>
                                            {cat.skills.length} Skills
                                        </span>
                                    </div>
                                    <h3 className={styles.cardTitle}>{cat.name}</h3>
                                </div>

                                <div className={styles.skillsPool}>
                                    {cat.skills.map((skill) => {
                                        const SkillIcon = getIcon(skill.icon);
                                        return (
                                            <motion.div
                                                key={skill.name}
                                                className={styles.skillChip}
                                                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                                                style={{ '--chip-accent': cat.color } as any}
                                            >
                                                <SkillIcon size={14} color={cat.color} />
                                                <span className={styles.skillName}>{skill.name}</span>
                                            </motion.div>
                                        );
                                    })}
                                </div>

                                <div className={styles.cardFooter}>
                                    <div className={styles.progressTrack} style={{ backgroundColor: `${cat.color}10` }}>
                                        <motion.div
                                            className={styles.progressThumb}
                                            style={{ backgroundColor: cat.color, boxShadow: `0 0 10px ${cat.color}40` }}
                                            initial={{ width: 0 }}
                                            whileInView={{ width: '100%' }}
                                            transition={{ duration: 1.5, delay: 0.3 + i * 0.1 }}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
