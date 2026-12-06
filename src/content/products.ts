import type { Product } from "./types";

export const products: Product[] = [
  {
    slug: "ico-it-academy",
    name: { uz: "ICO IT Academy", en: "ICO IT Academy" },
    status: "faol",
    tagline: {
      uz: "Dasturchilar uchun toʻliq mentorlik: C, C++, syscall va kernel, DevOps, Docker, Java, intervyuga tayyorlov.",
      en: "Full mentorship for programmers: C, C++, syscalls and kernel, DevOps, Docker, Java and interview preparation.",
    },
    description: {
      uz: "ICO IT Academy — noldan jiddiy darajagacha olib boradigan mentorlik dasturi. Asosiy eʼtibor til emas, tizimni tushunishga: xotira, jarayonlar, syscall, kernel va ishlab chiqarish muhitiga qaratiladi. Yakunda intervyuga tayyorlov va real loyiha tajribasi bor.",
      en: "ICO IT Academy is a mentorship programme that takes you from zero to a serious level. The focus is not just syntax but understanding the system: memory, processes, syscalls, the kernel and production environments. It ends with interview preparation and real project experience.",
    },
    audience: {
      uz: "Dasturlashni jiddiy oʻrganmoqchi boʻlganlar, tizimli bilim kerak boʻlgan juniorlar va intervyuga tayyorlanayotganlar.",
      en: "People who want to learn programming seriously, juniors who need system-level knowledge, and anyone preparing for interviews.",
    },
    highlights: {
      uz: ["C · C++ · syscall · kernel", "DevOps · Docker · Java", "Intervyuga tayyorlov"],
      en: ["C · C++ · syscalls · kernel", "DevOps · Docker · Java", "Interview preparation"],
    },
    // TODO(gooma): add the ICO IT Academy website URL.
    siteUrl: null,
  },
  {
    slug: "gooma-it-team",
    name: { uz: "Gooma IT Team", en: "Gooma IT Team" },
    status: "faol",
    tagline: {
      uz: "Mijozlar uchun saytlar, CRM tizimlar va maxsus dasturlar.",
      en: "Websites, CRM systems and custom software for clients.",
    },
    description: {
      uz: "Gooma IT Team — kompaniyaning mijoz loyihalari boʻlimi. Har bir loyihaga ikki dasturchidan iborat mini jamoa biriktiriladi. Ish reja va arxitekturadan boshlanadi, bosqichma-bosqich topshiriladi va ishga tushirilgandan keyin ham qoʻllab-quvvatlanadi.",
      en: "Gooma IT Team is the client delivery arm of the company. Every project gets a mini team of two developers. Work starts with a plan and architecture, is delivered stage by stage, and is supported after launch.",
    },
    audience: {
      uz: "Sayt, CRM yoki oʻz jarayoniga mos dastur kerak boʻlgan bizneslar.",
      en: "Businesses that need a website, a CRM or software tailored to their process.",
    },
    highlights: {
      uz: ["Saytlar", "CRM tizimlar", "Maxsus dasturlar"],
      en: ["Websites", "CRM systems", "Custom software"],
    },
    // TODO(gooma): add a dedicated Gooma IT Team URL if one exists.
    siteUrl: null,
  },
  {
    slug: "gooma-code",
    name: { uz: "Gooma Code", en: "Gooma Code" },
    status: "ishlab",
    tagline: {
      uz: "Dasturlashni oʻrganish uchun Linux asosidagi terminal va kod muharriri.",
      en: "A Linux-based terminal and code editor made for learning to program.",
    },
    description: {
      uz: "Gooma Code — oʻrganishga moslashtirilgan ish muhiti. Terminal va muharrir bitta joyda, ortiqcha sozlamalarsiz. Maqsad — oʻquvchini muhit bilan kurashishdan xalos qilib, kod va tizim tushunchasiga eʼtiborini qaratish.",
      en: "Gooma Code is a learning-oriented environment. Terminal and editor in one place, without unnecessary setup. The goal is to free the learner from fighting the environment and keep attention on code and system concepts.",
    },
    audience: {
      uz: "Yangi boshlovchilar va oʻquv jarayonida terminal bilan ishlashni xohlovchilar.",
      en: "Beginners and learners who want to work in the terminal as part of their studies.",
    },
    highlights: {
      uz: ["Linux asosida", "Terminal + muharrir", "Oʻrganish uchun"],
      en: ["Linux-based", "Terminal + editor", "Built for learning"],
    },
    siteUrl: null,
    // TODO(gooma): confirm the final product name (working name "Gooma Code").
  },
  {
    slug: "yechimlar-platformasi",
    name: { uz: "Yechimlar platformasi", en: "Problem-solving platform" },
    status: "ishlab",
    tagline: {
      uz: "Oʻquvchilar real masalalarni oladi va oʻz yechimini quradi.",
      en: "Students get real problems and build their own solutions.",
    },
    description: {
      uz: "Yechimlar platformasi — amaliyotga asoslangan oʻquv maydoni. Oʻquvchiga tayyor javob emas, real masala beriladi. U oʻz yechimini quradi, tekshiradi va natijasini koʻrsatadi. Maqsad — mustaqil fikrlash va muhandislik odati.",
      en: "The problem-solving platform is a practice-first learning space. Instead of a ready answer, the student gets a real problem, builds a solution, tests it and shows the result. The goal is independent thinking and engineering habits.",
    },
    audience: {
      uz: "Amaliyot orqali oʻrganmoqchi boʻlgan oʻquvchilar va mentorlar.",
      en: "Students and mentors who want to learn through practice.",
    },
    highlights: {
      uz: ["Real masalalar", "Mustaqil yechim", "Tekshiruv va natija"],
      en: ["Real problems", "Independent solutions", "Review and results"],
    },
    siteUrl: null,
    // TODO(gooma): the product name has not been chosen yet.
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
