import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Songhe Wang | Penn State University",
  description:
    "Academic homepage of Songhe Wang, a Computer Science Ph.D. candidate at Penn State University.",
};

const publications = [
  {
    venue: "CVPR submission",
    year: "2027",
    title: "WorldLifter: Photorealistic, Controllable, and Physics-Grounded Scene Generation from a Single Image",
    authors: [
      "Songhe Wang*", "Lifu Wei*", "Shixun Huang", "Siyuan Chen", "Heng Zhang",
      "Weijia Zeng", "Caoliwen Wang", "Yuyang Wang", "Kwang Moo Yi", "Chuang Gan",
      "Bo Dong", "Xiao Cui", "Chao Liu", "David J. Miller", "Peter Yichen Chen",
    ],
    image: "/pub-worldlifter.png",
    imagePosition: "center",
    imageFit: "contain" as const,
    links: [
      { label: "Paper", href: "/WorldLifter.pdf" },
    ],
  },
  {
    venue: "ICLR submission",
    year: "2027",
    title: "TripleFlow: Training-Free Video Object Removal by Bridging Residual Editing and Native Generation",
    authors: ["Songhe Wang*", "Lifu Wei*", "Shuolin Xu", "Charles A. Kamhoua", "David Miller"],
    image: "/pub-tripleflow.png",
    imagePosition: "center",
    imageFit: "contain" as const,
    links: [
      { label: "Paper", href: "https://arxiv.org/pdf/2609.39157" },
      { label: "arXiv", href: "https://arxiv.org/abs/2609.39157" },
    ],
  },
  {
    venue: "AAAI",
    year: "2027",
    title: "Cotangent Caching: Fast and Certified Many-Cotangent Differentiation for Recurrent Language Models",
    authors: ["Songhe Wang", "David J. Miller"],
    image: "/pub-cotangent-caching.png",
    imagePosition: "center",
    imageFit: "contain" as const,
    links: [],
  },
  {
    venue: "NeurIPS",
    year: "2026",
    title: "Deformable Contact-Aware 3D Object Placement",
    authors: ["Songhe Wang", "David Miller", "Charles A. Kamhoua"],
    image: "/pub-dcap.png",
    imagePosition: "center",
    imageFit: "contain" as const,
    links: [
      { label: "Paper", href: "https://arxiv.org/pdf/2611.08005" },
      { label: "arXiv", href: "https://arxiv.org/abs/2611.08005" },
    ],
  },
  {
    venue: "ECCV",
    year: "2026",
    title: "When 3D Gaussian Splatting Recovers Real Surfaces",
    authors: ["Songhe Wang", "David Jonathan Miller"],
    image: "/pub-3dgs.png",
    imagePosition: "center",
    links: [
      { label: "Paper", href: "https://arxiv.org/pdf/2608.30054" },
      { label: "arXiv", href: "https://arxiv.org/abs/2608.30054" },
    ],
  },
  {
    venue: "AAAI",
    year: "2024",
    title: "Temporal-Distributed Backdoor Attack Against Video Based Action Recognition",
    authors: ["Songhe Wang*", "Xi Li*", "Ruiquan Huang", "Mahanth Gowda", "George Kesidis"],
    image: "/pub-aaai-figure1.png",
    imagePosition: "center",
    links: [
      { label: "Paper", href: "https://ojs.aaai.org/index.php/AAAI/article/view/28104" },
      { label: "arXiv", href: "https://arxiv.org/abs/2308.11070" },
    ],
  },
  {
    venue: "NeurIPSW",
    year: "2023",
    title: "Backdoor Threats from Compromised Foundation Models to Federated Learning",
    authors: ["Xi Li", "Songhe Wang", "Chen Wu", "Hao Zhou", "Jiaqi Wang"],
    image: "/pub-fmfl.png",
    imagePosition: "center",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2311.00144" },
      { label: "Workshop", href: "https://neurips.cc/virtual/2023/79028" },
      { label: "Code", href: "https://github.com/lixi1994/backdoor_FM_FL" },
    ],
  },
  {
    venue: "ACM MM",
    year: "2021",
    title: "Armor: A Benchmark for Meta-evaluation of Artificial Music",
    authors: ["Songhe Wang", "Zheng Bao", "Jingtong E"],
    image: "/pub-armor.png",
    imagePosition: "center",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2108.12973" },
      { label: "ACM", href: "https://doi.org/10.1145/3474085.3475700" },
    ],
  },
  {
    venue: "CICTP",
    year: "2021",
    title: "A Spatial-Temporal Analysis of COVID-19's Impact on Human Mobility: The Case of the United States",
    authors: ["Songhe Wang", "Kangda Wei", "Lei Lin", "Weizi Li"],
    image: "/pub-mobility.png",
    imagePosition: "center",
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2010.03707" },
      { label: "Proceedings", href: "https://ascelibrary.org/doi/book/10.1061/9780784483565" },
    ],
  },
  {
    venue: "EMNLP",
    year: "2019",
    title: "Revealing the Importance of Semantic Retrieval for Machine Reading at Scale",
    authors: ["Yixin Nie", "Songhe Wang", "Mohit Bansal"],
    image: "/pub-semantic-retrieval.png",
    imagePosition: "center",
    links: [
      { label: "Paper", href: "https://aclanthology.org/D19-1258/" },
      { label: "Code", href: "https://github.com/easonnie/semanticRetrievalMRS" },
    ],
  },
];

const experience = [
  {
    role: "Research Scientist Intern",
    organization: "Zelos Tech",
    date: "Oct. 2026 — Present",
    detail:
      "Developed geometry-conditioned video generation for WorldLifter, turning simulated robot interactions into photorealistic, action-controllable videos from a single image for robot policy learning.",
  },
  {
    role: "Research Scientist",
    organization: "BoostDraft",
    date: "Sept. 2024 — Oct. 2026",
    detail:
      "Built an LLM-powered multi-agent system for extracting structured data from legal clauses and answering natural-language queries with SQL. Developed document alignment, clustering, and term retrieval pipelines.",
  },
  {
    role: "Research Scientist Engineer",
    organization: "Intuit",
    date: "May 2024 — Aug. 2024",
    detail:
      "Trained, fine-tuned, and deployed language and vision-language models to extract structured data from financial documents.",
  },
  {
    role: "Research Assistant",
    organization: "Yale University",
    date: "May 2020 — Dec. 2020",
    detail: "Cross-domain adaptation for text-to-SQL semantic parsers.",
  },
];

const dreams = [
  { period: "1998–2011", dream: "Becoming a professional soccer player" },
  { period: "2011–2017", dream: "Getting into the Ivy League" },
  { period: "2017–2021", dream: "Becoming a researcher" },
  { period: "2021–Present", dream: "Becoming a great researcher", current: true },
];

function AuthorList({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((author, index) => {
        const isEqualContribution = author.endsWith("*");
        const name = isEqualContribution ? author.slice(0, -1) : author;
        const label = <>{name}{isEqualContribution ? <sup>*</sup> : null}</>;

        return (
          <span key={author}>
            {name === "Songhe Wang" ? <strong>{label}</strong> : label}
            {index < authors.length - 1 ? ", " : ""}
          </span>
        );
      })}
    </>
  );
}

export default function Home() {
  return (
    <div className="page-shell">
      <aside className="profile-sidebar">
        <div className="avatar">
          <img src="/profile.jpg" alt="Songhe Wang" />
        </div>
        <h1>Songhe Wang</h1>
        <p className="role">Ph.D. Candidate in Computer Science</p>
        <a className="affiliation" href="https://www.psu.edu/" target="_blank" rel="noreferrer">
          The Pennsylvania State University
        </a>
        <a className="email" href="mailto:sxw5765@psu.edu">
          sxw5765 (at) psu.edu
        </a>
        <div className="social-links" aria-label="Academic and social profiles">
          <a href="https://scholar.google.com/citations?hl=en&user=KbJERYoAAAAJ" target="_blank" rel="noreferrer">Scholar</a>
          <a href="/Songhe_Wang_CV.pdf">CV</a>
          <a href="https://github.com/songhew" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/songhe-wang-a6b3b9159" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <p className="location">University Park, PA</p>
      </aside>

      <main className="academic-content">
        <section>
          <h2>About Me</h2>
          <p>
            I am a Computer Science Ph.D. candidate at <a href="https://www.psu.edu/" target="_blank" rel="noreferrer">Penn State University</a>.
            My research interests lie in <strong>3D vision</strong>, <strong>video generation</strong>, and <strong>world models</strong>.
          </p>
          <p>
            Previously, I worked on semantic retrieval and image captioning.
          </p>
        </section>

        <section>
          <h2>Publications</h2>
          <p className="section-note">Selected publications. My name is shown in bold. * Equal contribution.</p>
          <div className="publication-list">
            {publications.map((paper) => (
              <article className="publication" key={paper.title}>
                <div className="publication-visual">
                  <img
                    src={paper.image}
                    alt={`Figure from ${paper.title}`}
                    style={{ objectPosition: paper.imagePosition, objectFit: paper.imageFit }}
                  />
                  <span className="venue-badge">{paper.venue}</span>
                </div>
                <div className="publication-details">
                  <h3>{paper.title}</h3>
                  {paper.authors.length > 0 ? (
                    <p className="authors"><AuthorList authors={paper.authors} /></p>
                  ) : null}
                  <p className="publication-venue"><em>{paper.venue}, {paper.year}.</em></p>
                  {paper.links.length > 0 && (
                    <div className="paper-links">
                      {paper.links.map((link) => (
                        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Research Experience</h2>
          <div className="experience-list">
            {experience.map((item) => (
              <article key={`${item.organization}-${item.date}`}>
                <div>
                  <h3>{item.role}, <span>{item.organization}</span></h3>
                  <p>{item.detail}</p>
                </div>
                <time>{item.date}</time>
              </article>
            ))}
          </div>
        </section>

        <section id="dream-timeline" className="dream-timeline" aria-labelledby="dream-title">
          <h2 id="dream-title">Dream Timeline</h2>
          <p className="dream-origin"><time dateTime="1998">1998</time> Born. The dreaming begins.</p>
          <ol className="dream-milestones" role="list">
            {dreams.map(({ period, dream, current }) => (
              <li key={period} aria-current={current ? "step" : undefined}>
                <span className="dream-period">{period}</span>
                <span className="dream-text">{dream}</span>
              </li>
            ))}
          </ol>
        </section>

        <footer>
          <p>Last updated December 2026 · © Songhe Wang</p>
        </footer>
      </main>
    </div>
  );
}
