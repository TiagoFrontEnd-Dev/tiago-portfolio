"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const email = "tiago.engsoft@outlook.com";
const githubUrl = "https://github.com/TiagoFrontEnd-Dev?tab=repositories";
const linkedinUrl = "#";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Next.js",
  "TailwindCSS",
  "Git",
  "GitHub",
  "Vercel",
];

const projects = [
  {
    title: "Kit Festa WebApp",
    description:
      "Sistema completo para reservas e administração de kits de festa, com área administrativa, carrinho, clientes, reservas e relatórios.",
    link: "https://kit-festa-webapp.vercel.app/",
    image: "/projeto-kit-festa.svg",
  },
  {
    title: "Tiago & Anny",
    description:
      "Site romântico interativo com galeria, cartas secretas, polaroides, animações especiais e experiência personalizada.",
    link: "#",
    image: "/projeto-tiago-anny.svg",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className="min-h-screen overflow-hidden text-white">
      <div className="fixed inset-0 -z-10 bg-[#050816]">
        <div className="absolute left-[-180px] top-[-160px] h-[520px] w-[520px] rounded-full bg-purple-700/30 blur-[120px]" />
        <div className="absolute right-[-180px] top-[260px] h-[520px] w-[520px] rounded-full bg-fuchsia-700/20 blur-[120px]" />
        <div className="absolute bottom-[-220px] left-[35%] h-[520px] w-[520px] rounded-full bg-violet-700/20 blur-[120px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#050816]/75 backdrop-blur-2xl">
        <div className="container-width flex h-20 items-center justify-between">
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-3 text-2xl font-black"
          >
            <span className="rounded-2xl bg-purple-600 px-3 py-2 text-sm shadow-lg shadow-purple-600/30">
              {"</>"}
            </span>
            Tiago.dev
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-white/70 md:flex">
            <a href="#home" className="transition hover:text-purple-400">
              Início
            </a>
            <a href="#sobre" className="transition hover:text-purple-400">
              Sobre
            </a>
            <a href="#habilidades" className="transition hover:text-purple-400">
              Habilidades
            </a>
            <a href="#projetos" className="transition hover:text-purple-400">
              Projetos
            </a>
            <a href="#contato" className="transition hover:text-purple-400">
              Contato
            </a>
          </nav>

          <a
            href="#contato"
            className="hidden rounded-2xl border border-purple-500/40 bg-purple-500/10 px-5 py-3 text-sm font-bold transition hover:border-purple-400 hover:bg-purple-500/20 md:block"
          >
            Vamos conversar
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl md:hidden"
            aria-label="Abrir menu"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-white/10 bg-[#050816]/95 px-6 py-6 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-5 text-lg font-bold text-white/80">
              <a onClick={closeMenu} href="#home">
                Início
              </a>
              <a onClick={closeMenu} href="#sobre">
                Sobre
              </a>
              <a onClick={closeMenu} href="#habilidades">
                Habilidades
              </a>
              <a onClick={closeMenu} href="#projetos">
                Projetos
              </a>
              <a onClick={closeMenu} href="#contato">
                Contato
              </a>
              <a
                onClick={closeMenu}
                href={`mailto:${email}`}
                className="rounded-2xl bg-purple-600 px-5 py-4 text-center text-white"
              >
                Enviar email
              </a>
            </div>
          </motion.nav>
        )}
      </header>

      <section
        id="home"
        className="container-width flex min-h-screen items-center pt-28"
      >
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
          >
            <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-3 text-xs font-black uppercase tracking-[3px] text-purple-300">
              Desenvolvedor Front-End Júnior
            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
              Olá, eu sou <br />
              <span className="gradient-text">Tiago Oliveira</span>
            </h1>

            <p className="mt-6 text-2xl font-semibold text-white/80">
              Construindo interfaces modernas para web
            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
              Crio sites modernos, responsivos e aplicações web profissionais
              utilizando React, Next.js, TailwindCSS e Vercel.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <a
                href="#projetos"
                className="rounded-2xl bg-purple-600 px-8 py-4 font-bold shadow-2xl shadow-purple-600/30 transition hover:scale-105 hover:bg-purple-500"
              >
                Ver Projetos →
              </a>

              <a
                href={`mailto:${email}`}
                className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-bold transition hover:scale-105 hover:bg-white/10"
              >
                Entrar em contato
              </a>
            </div>

            <div className="mt-10 flex gap-5 text-3xl">
              <a
                href={githubUrl}
                target="_blank"
                className="transition hover:-translate-y-1"
              >
                🐙
              </a>
              <a
                href={linkedinUrl}
                className="transition hover:-translate-y-1"
              >
                💼
              </a>
              <a
                href={`mailto:${email}`}
                className="transition hover:-translate-y-1"
              >
                💬
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute left-0 top-16 glass rounded-2xl px-6 py-4 text-sm font-bold"
            >
              Next.js
            </motion.div>

            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute left-14 top-48 glass rounded-2xl px-6 py-4 text-sm font-bold"
            >
              TailwindCSS
            </motion.div>

            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute right-0 top-28 glass rounded-2xl px-8 py-5 text-xl font-black"
            >
              React
            </motion.div>

            <div className="glow mx-auto w-[560px] rounded-[36px] border border-purple-500/30 bg-gradient-to-br from-[#111827] to-[#020617] p-8">
              <div className="rounded-3xl border border-white/10 bg-black/40 p-7 font-mono text-sm text-white/70">
                <div className="mb-6 flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>

                <p className="text-purple-400">{"<developer>"}</p>

                <p className="ml-5 mt-4">
                  name:
                  <span className="text-purple-300"> "Tiago Oliveira"</span>
                </p>

                <p className="ml-5 mt-4">
                  stack:
                  <span className="text-cyan-300">
                    {" "}
                    ["React", "Next.js", "TailwindCSS"]
                  </span>
                </p>

                <p className="ml-5 mt-4">
                  level:
                  <span className="text-green-300"> "Junior Developer"</span>
                </p>

                <p className="ml-5 mt-4">
                  focus:
                  <span className="text-yellow-300"> "Front-End"</span>
                </p>

                <p className="mt-6 text-purple-400">{"</developer>"}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <motion.section
        id="sobre"
        className="container-width py-24"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="glass grid gap-12 rounded-[36px] p-8 md:grid-cols-[320px_1fr] md:p-12">
          <div className="overflow-hidden rounded-[30px] border border-purple-500/30 shadow-2xl shadow-purple-600/20">
            <img
              src="/foto-tiago.svg"
              alt="Tiago Oliveira"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-sm font-black uppercase tracking-[3px] text-purple-400">
              Sobre mim
            </span>

            <h2 className="mt-4 text-4xl font-black">
              Criando experiências modernas para web
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/65">
              Sou um desenvolvedor front-end em início de carreira apaixonado
              por transformar ideias em interfaces modernas, funcionais e
              experiências digitais incríveis.
            </p>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/65">
              Tenho experiência prática criando projetos reais com React,
              Next.js, TailwindCSS e deploy profissional na Vercel.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3">
                ⚡ Front-End Moderno
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3">
                📱 Responsividade
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3">
                🚀 Performance
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <section id="habilidades" className="container-width py-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-sm font-black uppercase tracking-[3px] text-purple-400">
            Habilidades
          </span>

          <h2 className="mt-4 text-4xl font-black">
            Tecnologias que utilizo
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="glass flex h-32 items-center justify-center rounded-[28px] border border-white/10 text-center text-lg font-black"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projetos" className="container-width py-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-sm font-black uppercase tracking-[3px] text-purple-400">
            Projetos
          </span>

          <h2 className="mt-4 text-4xl font-black">
            Projetos em destaque
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -10 }}
              className="glass overflow-hidden rounded-[36px] border border-white/10"
            >
              <div className="h-[260px] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-110"
                />
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-black">{project.title}</h3>

                <p className="mt-5 text-lg leading-relaxed text-white/65">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold">
                    Next.js
                  </span>
                  <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold">
                    React
                  </span>
                  <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-bold">
                    TailwindCSS
                  </span>
                </div>

                <div className="mt-8 flex gap-5">
                  <a
                    href={project.link}
                    target="_blank"
                    className="rounded-2xl bg-purple-600 px-6 py-3 font-bold transition hover:bg-purple-500"
                  >
                    Ver Projeto
                  </a>

                  <a
                    href={githubUrl}
                    target="_blank"
                    className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 font-bold transition hover:bg-white/10"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contato" className="container-width py-24">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass rounded-[36px] p-8 md:p-12"
        >
          <div className="text-center">
            <span className="text-sm font-black uppercase tracking-[3px] text-purple-400">
              Contato
            </span>

            <h2 className="mt-4 text-4xl font-black">
              Vamos trabalhar juntos?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
              Estou disponível para novos projetos, oportunidades e experiências
              profissionais.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ y: -8, scale: 1.03 }}
              className="rounded-[28px] border border-white/10 bg-white/5 p-7 text-center transition hover:border-purple-500/40"
            >
              <div className="text-4xl">📧</div>
              <h3 className="mt-5 text-xl font-black">Email</h3>
              <p className="mt-3 text-white/60">{email}</p>
            </motion.a>

            <motion.a
              href={linkedinUrl}
              whileHover={{ y: -8, scale: 1.03 }}
              className="rounded-[28px] border border-white/10 bg-white/5 p-7 text-center transition hover:border-purple-500/40"
            >
              <div className="text-4xl">💼</div>
              <h3 className="mt-5 text-xl font-black">LinkedIn</h3>
              <p className="mt-3 text-white/60">Em breve</p>
            </motion.a>

            <motion.a
              href={githubUrl}
              target="_blank"
              whileHover={{ y: -8, scale: 1.03 }}
              className="rounded-[28px] border border-white/10 bg-white/5 p-7 text-center transition hover:border-purple-500/40"
            >
              <div className="text-4xl">🐙</div>
              <h3 className="mt-5 text-xl font-black">GitHub</h3>
              <p className="mt-3 text-white/60">
                github.com/TiagoFrontEnd-Dev
              </p>
            </motion.a>
          </div>
        </motion.div>
      </section>

      <footer className="container-width flex flex-col items-center justify-between gap-5 border-t border-white/10 py-10 text-white/50 md:flex-row">
        <div className="flex items-center gap-3 text-2xl font-black text-white">
          <span className="rounded-xl bg-purple-600 px-3 py-2 text-sm">
            {"</>"}
          </span>
          Tiago.dev
        </div>

        <p>© 2026 Tiago Oliveira — Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}