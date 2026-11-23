"use client";

import { motion } from "framer-motion";
import { FaHandshake, FaPills, FaGlobeAfrica, FaCode } from "react-icons/fa";
import styles from "./About.module.css";

const highlights = [
    {
        icon: <FaHandshake />,
        title: "Client & C-Suite Leadership",
        description: "Primary point of contact for client CEOs, turning business objectives into clear, prioritised specifications",
        color: "#00d4ff",
    },
    {
        icon: <FaPills />,
        title: "Health-Tech & Pharma Trade",
        description: "Medical-rep, distribution and trade workflows, pharmaceutical R&D operations and diagnostics",
        color: "#a855f7",
    },
    {
        icon: <FaGlobeAfrica />,
        title: "International Rollouts",
        description: "Adapting platforms to local practices across markets in India, Africa and Europe",
        color: "#00ff88",
    },
    {
        icon: <FaCode />,
        title: "Technical Foundation",
        description: "Full-stack, data engineering and GenAI experience that keeps every commitment realistic",
        color: "#ff006e",
    },
];

export default function About() {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className="container">
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">About Me</h2>
                    <p className="section-subtitle">
                        Bridging what a client&apos;s business needs with what the team delivers
                    </p>
                </motion.div>

                <div className={styles.content}>
                    <motion.div
                        className={styles.bio}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className={styles.bioCard}>
                            <p>
                                I&apos;m a <strong>Business &amp; Project Lead</strong> in health-tech and pharmaceutical trade,
                                with 3+ years helping pharma companies, diagnostics networks and healthcare providers across
                                India, Africa and Europe bring their operations onto digital platforms.
                            </p>
                            <p>
                                At <strong>BytePanda Technologies</strong> I lead the <strong>Democratic Republic of Congo
                                engagement for MRX Neo</strong>, a medical-rep and pharmaceutical trade management platform live
                                in multiple African and European markets, working directly with client CEOs and senior leadership.
                            </p>
                            <p>
                                Client CEOs trust me to understand what their business truly needs and to see it delivered:
                                from leading the Bliss GVS Pharma research platform end to end, to shipping <strong>38 change
                                requests in a single quarter</strong> for Pathkind Labs and cutting key procedures from
                                <strong> 25–30 seconds to under 2 seconds</strong>.
                            </p>
                            <p>
                                My grounding in pharma trade, R&amp;D and diagnostics, together with a full-stack and data
                                engineering foundation, keeps every commitment I make realistic.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        className={styles.highlights}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {highlights.map((item, index) => (
                            <motion.div
                                key={item.title}
                                className={styles.highlightCard}
                                style={{ "--accent-color": item.color } as React.CSSProperties}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                                whileHover={{ y: -5, scale: 1.02 }}
                            >
                                <div className={styles.iconWrapper}>
                                    {item.icon}
                                </div>
                                <div className={styles.cardContent}>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
