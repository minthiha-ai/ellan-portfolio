"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Section } from "@/components/Section";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const experienceItems = [
  {
    period: "Nov 2024 – Present",
    title: "IELTS & General English Tutor | Content Contributor",
    org: "Rupa's English",
    desc: "Teach IELTS (4 skills) and General English; deliver one-on-one and online group classes. Design lesson plans, provide writing feedback with band scores, and create educational content and podcast materials for marketing and student engagement.",
  },
  {
    period: "May 2025 – Sept 2025",
    title: "Content Marketing Internship",
    org: "British Academic Center & ABAC Study Abroad",
    desc: "Created TikTok campaigns, Canva posters, and Burmese-language content to support student recruitment. Assisted with website updates, Google Ads, alumni promotions, and customer service.",
  },
  {
    period: "Oct 2024 – Jan 2025",
    title: "Moderator & Administration",
    org: "Take Your Time Youth Organization",
    desc: "Moderated monthly live webinar sessions with guest speakers (20+ participants/session). Produced the Insightful Interview Series—four interview videos—and coordinated guest speakers, scheduling, and audience Q&A.",
  },
  {
    period: "2024 – Present",
    title: "Vice President",
    org: "RIC Music Club, Rangsit University International College",
    desc: "Oversee HR, PR/Marketing, Events, and Creative/Media departments. Coordinate with Student Union and university staff; manage performances, rehearsals, and proposals. Led The Songbirds' Paradise choir concert (300+ attendees), member photoshoots (60+ members), and executive podcast series.",
  },
  {
    period: "Jan 2023 – April 2025",
    title: "Team Leader",
    org: "Rangsit University English Language Center",
    desc: "Managed a team of students and mentors, coordinated class activities, and ensured smooth communication between staff and learners.",
  },
  {
    period: "Dec 2022 – Dec 2023",
    title: "IGCSE Tutor (On Campus)",
    org: "RISE Education Center",
    desc: "Tutored IGCSE & Pre-IGCSE students in Business, Maths, and Physics. Taught 30+ one-to-one students, supported group Physics classes, and led one full Business class. Created practice materials and helped students achieve A and A+ results.",
  },
];

const awardsCards = [
  {
    title: "Dean's List Award",
    subtitle: "Rangsit University International College, 2025",
    description: "First-Class Honors with GPA 3.8; recognition for outstanding academic performance, national and international activities, and exceptional leadership and conduct.",
    image: "https://placehold.co/400x240/e8e4e0/c4b8a8?text=Dean%27s+List+Award",
    alt: "Ellen Dean's List Award Rangsit University International College First-Class Honors GPA 3.8",
  },
  {
    title: "1st Runner-Up – OR Seeding the Future ASEAN Camp",
    subtitle: "Business Pitching Competition, 2024",
    description: "Secured 1st Runner-Up in an ASEAN-wide competition focused on sustainability and entrepreneurship.",
    image: "https://placehold.co/400x240/e8e4e0/c4b8a8?text=OR+Seeding+the+Future+ASEAN+Camp",
    alt: "Ellen at OR Seeding the Future ASEAN Camp business pitching competition, 1st Runner-Up 2024",
  },
  {
    title: "ICT Hackathon Winner",
    subtitle: "Hack the Zodiac, Rangsit University International College, 2024",
    description: "Developed innovative tech solutions that won first place in a competitive hackathon.",
    image: "https://placehold.co/400x240/e8e4e0/c4b8a8?text=ICT+Hackathon+Winner",
    alt: "Ellen ICT Hackathon Winner – Hack the Zodiac at Rangsit University International College 2024",
  },
  {
    title: "TNSC Semi-Finalist",
    subtitle: "Thailand Negotiation & Sales Competition, 2023",
    description: "Advanced to semi-final round for effective communication and business pitching skills.",
    image: "https://placehold.co/400x240/e8e4e0/c4b8a8?text=TNSC+Semi-Finalist",
    alt: "Ellen Semi-Finalist at Thailand Negotiation and Sales Competition TNSC 2023",
  },
];

const activitiesData = [
  {
    period: "2024",
    title: "Delegate – OR Seeding the Future ASEAN Camp",
    org: "Bangkok, 2024",
    desc: "Selected as one of the Myanmar representatives; achieved 1st Runner-Up in the Business Pitching Competition.",
    image: "https://placehold.co/600x320/e8e4e0/c4b8a8?text=OR+Seeding+the+Future+ASEAN+Camp",
    alt: "Ellen as delegate at OR Seeding the Future ASEAN Camp, Bangkok 2024",
  },
  {
    period: "Dec 2024",
    title: "Japan Academic & Industry Exposure Program",
    org: "Rangsit University · Tokyo, Japan",
    desc: "One-week field trip: company visits (Yoshizawa Planning LLC, Tokyo Stock Exchange), Seijo High School session on Trends in Japanese Education, and Asuka Dance School. Strengthened cross-cultural communication and global mindset.",
    image: "https://placehold.co/600x320/e8e4e0/c4b8a8?text=Japan+Field+Trip+2024",
    alt: "Ellen Japan Academic and Industry Exposure Program Tokyo December 2024",
  },
  {
    period: "2024 – Present",
    title: "Vice President – RIC Music Club",
    org: "Rangsit University International College",
    desc: "Oversee HR, PR/Marketing, Events, and Creative/Media. Major events: Freshman Orientations, Valentine's Day, Club Fair, RSU Graduate Dinner (12 songs), Speech Contest, Open House, Movie Night, B2B Sales Competition, collaboration with Bangkok University.",
    image: "https://placehold.co/600x320/e8e4e0/c4b8a8?text=RIC+Music+Club+VP",
    alt: "Ellen as Vice President of RIC Music Club leading events and performances",
  },
  {
    period: "2024",
    title: "The Songbirds' Paradise – Choir Concert",
    org: "RIC Music Club · 300+ attendees",
    desc: "Led full-scale annual choir concert from concept to completion over four months. Collaborated with RIC Dance Club for opening performance. Audience rating 9.11/10. Directed Instagram Reels for promotion (2.7K–5K+ views).",
    image: "https://placehold.co/600x320/e8e4e0/c4b8a8?text=The+Songbirds+Paradise",
    alt: "The Songbirds' Paradise choir concert RIC Music Club Ellen",
  },
  {
    period: "Oct 2024 – Jan 2025",
    title: "Moderator – Take Your Time | Insightful Interview Series",
    org: "Take Your Time Youth Organization",
    desc: "Moderated monthly live webinars (20+ participants/session). Produced four interview videos: Community Leadership (Shin Thant Shwe Eain), Japan Universities (Khin Min Thiri), Study in UK (Rachel), AISL Harrow Scholarship (Swan Tayza Aung). Certificate of Appreciation, Feb 2025.",
    image: "https://placehold.co/600x320/e8e4e0/c4b8a8?text=Take+Your+Time+Interviews",
    alt: "Ellen moderating Take Your Time Insightful Interview Series",
  },
  {
    period: "2024",
    title: "Member Photoshoots & Recruitment",
    org: "RIC Music Club",
    desc: "Planned and led member photoshoot for 60+ members (solo and group). Coordinated schedules, locations, pose guidelines; collaborated with photographers for consistent visual style. Oversaw recruitment for singers, players, and new-gen executives (President, VP, HR, Brand, Performance, Finance, Social Media, Creative).",
    image: "https://placehold.co/600x320/e8e4e0/c4b8a8?text=Member+Photoshoots",
    alt: "Ellen leading RIC Music Club member photoshoot and recruitment",
  },
  {
    period: "2023–2025",
    title: "P2A Ambassador / MC & Volunteer Host",
    org: "Rangsit University International College",
    desc: "Represented the university in Passage to ASEAN (P2A) regional activities. Served as Master of Ceremonies for university events, orientations, and international student activities.",
    image: "https://placehold.co/600x320/e8e4e0/c4b8a8?text=P2A+Ambassador+%26+MC",
    alt: "Ellen as P2A Ambassador and MC at Rangsit University International College",
  },
];

const cardItemVariants = { 
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Home() {
  const lenis = useLenis();

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.querySelector("#contact") as HTMLElement | null;
    if (el) lenis?.scrollTo(el, { offset: -72, duration: 1.2 });
  };

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero: text left, profile image right */}
      <section className="relative flex min-h-screen flex-col px-4 pt-24 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <motion.div
            className="max-w-xl flex-1 text-left"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {},
            }}
          >
            <motion.p
              variants={fadeInUp}
              className="mb-2 text-sm font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400"
            >
              Hello, I&apos;m
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Ellen
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="mb-4 text-xl font-medium text-neutral-600 dark:text-neutral-300 sm:text-2xl"
            >
              Content Marketing Professional
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="mb-10 max-w-lg text-neutral-600 dark:text-neutral-400"
            >
              Passionate about leadership, marketing, and growth.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#"
                className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium transition hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-600 dark:hover:bg-neutral-800"
              >
                Download CV
              </a>
              <a
                href="#contact"
                onClick={scrollToContact}
                className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
              >
                Contact Me
              </a>
            </motion.div>
          </motion.div>
          <motion.div
            className="relative shrink-0"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="relative h-[320px] w-[280px] overflow-hidden rounded-2xl bg-neutral-200 shadow-xl dark:bg-neutral-700 sm:h-[380px] sm:w-[320px] lg:h-[420px] lg:w-[360px]">
              <Image
                src="https://placehold.co/360x420/e8e4e0/c4b8a8?text=Ellen"
                alt="Ellen, Content Marketing Professional"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 360px"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <Section
        id="about"
        className="border-t border-[var(--border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
            About Me
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-[var(--muted)]">
            I&apos;m an International Business student at Rangsit University with hands-on experience in 
            event planning, HR coordination, tutoring, and content creation. As Vice President of the 
            RIC Music Club, I helped organize university events—including freshman orientations, themed 
            campus activities, and a full-scale annual music concert, The Songbirds&apos; Paradise, with 300+ attendees. 
            I worked closely with the Student Union, professors, and performers to plan, coordinate, and 
            execute successful events.
          </p>
          <p className="mb-6 text-lg leading-relaxed text-[var(--muted)]">
            I am a Dean&apos;s List student, graduating with First-Class Honors and a GPA of 3.8. 
            I also tutor English and IELTS, supporting students through personalized lessons and content 
            designed to improve communication and academic skills. I enjoy working with people, building 
            meaningful experiences, and turning ideas into organized action—nurturing talent and growing community.
          </p>
          <p className="text-lg leading-relaxed text-[var(--muted)]">
            I gained content marketing experience through an internship at British Academic Center (BAC) 
            and participated in the Japan Academic & Industry Exposure Program (Dec 2024), with company and 
            institutional visits in Tokyo. I&apos;m currently exploring opportunities in HR, marketing, events, 
            and customer-facing roles where I can continue learning and contributing.
          </p>
        </div>
      </Section>

      {/* Experience / Education – vertical timeline */}
      <Section
        id="experience"
        className="border-t border-[var(--border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">
            Experience & Education
          </h2>

          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-neutral-200 dark:bg-neutral-700 sm:left-6" />
            <ul className="space-y-10">
              {experienceItems.map((item, i) => (
                <li key={i} className="relative flex gap-6 pl-12 sm:pl-14">
                  <span className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-neutral-200 bg-[var(--background)] text-xs font-medium text-[var(--muted)] dark:border-neutral-700">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[var(--muted)]">
                      {item.period}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-[var(--muted)]">{item.org}</p>
                    <p className="mt-3 text-[var(--foreground)]">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Awards – responsive grid of cards */}
      <Section
        id="awards"
        className="border-t border-[var(--border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">
            Awards & Achievements
          </h2>
          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px 0px -60px 0px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
              hidden: {},
            }}
          >
            {awardsCards.map((card, i) => (
              <motion.article
                key={i}
                className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-sm transition-shadow hover:shadow-lg"
                variants={cardItemVariants}
              >
                <div className="relative aspect-[5/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </motion.div>
                  <span
                    className="pointer-events-none absolute inset-0 bg-neutral-900/0 transition-colors duration-300 group-hover:bg-neutral-900/25 dark:group-hover:bg-neutral-950/30"
                    aria-hidden
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold leading-snug">{card.title}</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {card.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-[var(--foreground)]">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Activities */}
      <Section
        id="activities"
        className="border-t border-[var(--border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Activities & Leadership
          </h2>
          <p className="mb-10 text-lg text-[var(--muted)]">
            Managed logistics, performers, and cross-department communication for major RIC events, highlighting event management and coordination abilities.
          </p>
          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px 0px -40px 0px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
              hidden: {},
            }}
          >
            {activitiesData.map((item, i) => (
              <motion.article
                key={i}
                className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-sm transition-shadow hover:shadow-lg"
                variants={cardItemVariants}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </motion.div>
                  <span
                    className="pointer-events-none absolute inset-0 bg-neutral-900/0 transition-colors duration-300 group-hover:bg-neutral-900/25 dark:group-hover:bg-neutral-950/30"
                    aria-hidden
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm font-medium text-[var(--muted)]">
                    {item.period}
                  </p>
                  <h3 className="mt-1 font-semibold">{item.title}</h3>
                  <p className="text-sm text-[var(--muted)]">{item.org}</p>
                  <p className="mt-2 text-[var(--foreground)]">{item.desc}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Certificates */}
      <Section
        id="certificates"
        className="border-t border-[var(--border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">
            Certificates
          </h2>
          <motion.ul
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px 0px -40px 0px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
              hidden: {},
            }}
          >
            {[
              { year: "2025", title: "Certificate of Appreciation – Volunteer", issuer: "Take Your Time Youth Organization (Feb 2025)" },
              { year: "2025", title: "Internship Completion Certificate", issuer: "British Academic Center (BAC)" },
              { year: "2024", title: "Certificate of Field Trip – Japan Academic & Industry Exposure", issuer: "Rangsit University (Tokyo, Dec 19–25, 2024)" },
              { year: "2024", title: "OR Seeding the Future ASEAN Camp", issuer: "PTT Oil and Retail Business Public Company Limited" },
              { year: "2024", title: "RSU Buddy Training Program – Leadership & Learning Skills", issuer: "Rangsit University International Office" },
              { year: "2023", title: "Thailand Negotiation and Sales Competition (TNSC) – Certificate of Excellence", issuer: "Rangsit University & SEASAC Project (EU)" },
              { year: "2023", title: "Passage to ASEAN (P2A) Journey Ambassador", issuer: "Rangsit University" },
              { year: "2023", title: "RSU Buddy Ambassador", issuer: "Rangsit University International College" },
              { year: "2021", title: "Certificate of Completion – HR Officer", issuer: "Better For Youth (Jan–Apr 2021)" },
            ].map((item, i) => (
              <motion.li
                key={i}
                className="flex flex-wrap items-baseline gap-2"
                variants={listItemVariants}
              >
                <span className="text-sm font-medium text-[var(--muted)]">
                  {item.year}
                </span>
                <span className="text-neutral-400 dark:text-neutral-500">·</span>
                <span className="font-medium">{item.title}</span>
                <span className="text-sm text-[var(--muted)]">
                  — {item.issuer}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Section>

      {/* Projects */}
      <Section
        id="projects"
        className="border-t border-[var(--border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Projects & Content
          </h2>
          <p className="mb-10 text-lg text-[var(--muted)]">
            Creative content, marketing campaigns, and media production.
          </p>
          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px 0px -40px 0px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
              hidden: {},
            }}
          >
            {[
              {
                title: "Insightful Interview Series",
                org: "Take Your Time",
                desc: "Produced four interview videos: Community Leadership (Shin Thant Shwe Eain), Japan Universities & Education (Khin Min Thiri), Study in UK (Rachel), AISL Harrow Scholarship (Swan Tayza Aung). Moderated and filmed for educational content.",
                image: "https://placehold.co/400x240/e8e4e0/c4b8a8?text=Insightful+Interview+Series",
                alt: "Ellen Insightful Interview Series Take Your Time",
              },
              {
                title: "RIC Music Club Podcasts",
                org: "YouTube · Executive Series",
                desc: "Speaker and coordinator for RIC Music Club executive podcast (English). Episode 3 Slumber Party theme; content planning, participant coordination, on-camera communication. Supports club marketing and member engagement.",
                image: "https://placehold.co/400x240/e8e4e0/c4b8a8?text=RIC+Music+Club+Podcast",
                alt: "Ellen RIC Music Club YouTube podcast series",
              },
              {
                title: "Social Media Marketing – Concert Reels",
                org: "RIC Music Club · Instagram",
                desc: "Directed short-form Instagram Reels to promote The Songbirds' Paradise concert. 2.7K+, 5K+, 2.4K, 3.7K views. Strengthened brand presence and audience engagement.",
                image: "https://placehold.co/400x240/e8e4e0/c4b8a8?text=Social+Media+Reels",
                alt: "Ellen Instagram Reels for RIC Music Club concert promotion",
              },
              {
                title: "New Gen Executive Recruitment Campaign",
                org: "RIC Music Club",
                desc: "Marketing videos for new executive recruitment (1.2K+ and 2.1K+ views). Roles: President, VP, HR, Brand, Performance, Finance, Social Media, Graphic Designer, Visual Media.",
                image: "https://placehold.co/400x240/e8e4e0/c4b8a8?text=Recruitment+Campaign",
                alt: "Ellen RIC Music Club new gen executive recruitment marketing",
              },
            ].map((item, i) => (
              <motion.article
                key={i}
                className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-sm transition-shadow hover:shadow-lg"
                variants={cardItemVariants}
              >
                <div className="relative aspect-[5/3] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </motion.div>
                  <span
                    className="pointer-events-none absolute inset-0 bg-neutral-900/0 transition-colors duration-300 group-hover:bg-neutral-900/25 dark:group-hover:bg-neutral-950/30"
                    aria-hidden
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.org}</p>
                  <p className="mt-3 text-sm text-[var(--foreground)]">{item.desc}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Contact */}
      <Section
        id="contact"
        className="border-t border-[var(--border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mb-12 text-lg text-[var(--muted)]">
            Let&apos;s connect and explore opportunities together.
          </p>
          <div className="grid gap-12 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 font-semibold">Contact Information</h3>
              <ul className="space-y-3 text-[var(--foreground)]">
                <li>
                  <span className="text-[var(--muted)]">Email</span>
                  <br />
                  <a
                    href="mailto:ellen@example.com"
                    className="hover:underline"
                  >
                    ellen@example.com
                  </a>
                </li>
                <li>
                  <span className="text-[var(--muted)]">Phone</span>
                  <br />
                  <a href="tel:+1234567890" className="hover:underline">
                    +1 234 567 890
                  </a>
                </li>
                <li>
                  <span className="text-[var(--muted)]">Location</span>
                  <br />
                  Bangkok, Thailand
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Send a Message</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-500"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-500"
                />
                <textarea
                  placeholder="Your message"
                  rows={4}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:focus:ring-neutral-500"
                />
                <button
                  type="submit"
                  className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </Section>

      <footer className="border-t border-[var(--border)] py-8 text-center text-sm text-[var(--muted)]">
        © {new Date().getFullYear()} Ellen. All rights reserved.
      </footer>
    </div>
  );
}
