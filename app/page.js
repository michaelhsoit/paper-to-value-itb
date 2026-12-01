import Link from "next/link";
import Calculator from "@/components/Calculator";
import { GuessGame, SortGame, MythCards, RecycleClicker, PledgeCard } from "@/components/Interactive";
import { SCENES } from "@/components/StoryArt";
import { PLEDGE_URL, TEAM, PROJECT_TAG } from "@/lib/site";
import { getAllPosts, formatDate } from "@/lib/posts";

const STEPS = [
  {
    tag: "Monday, 07:40",
    title: "It starts as a lecture handout.",
    body: "Warm from the photocopy shop, it holds this week's lecture. 83% of the students we asked print at least once a week, mostly lecture materials, modules and lab reports.",
    cite: "Group 3 survey, 6 respondents, 24–25 Nov 2026",
  },
  {
    tag: "Two weeks later",
    title: "It gets kept, for a while.",
    body: "57% of students keep their paper for a while before throwing it away. For those days it is still clean, still dry, still valuable. That is our window.",
    cite: "Group 3 survey, 7 respondents, 23–24 Nov 2026",
  },
  {
    tag: "End of semester",
    title: "Then it meets the trash.",
    body: "Into the nearest bin, next to leftover rice and fruit peel. Mixed with food waste, paper gets wet and dirty, and one contaminated load can ruin a whole batch of recycled material.",
    cite: "Knickmeyer (2020)",
  },
  {
    tag: "The next morning",
    title: "Someone sorts it by hand.",
    body: "Behind every mixed bin is a person. Workers who sort mixed waste by hand face injury, infection and long hours, often with weak protection. Every sheet we sort at the source is one less thing in their hands.",
    cite: "Black et al. (2019) · SDG 8",
  },
  {
    tag: "And then",
    title: "It goes nowhere.",
    body: "IPST ITB Jatinangor turns organic waste into compost, but paper has no processing route on campus. So it is simply thrown away.",
    cite: "IPST staff, personal communication, Nov 2026",
  },
  {
    tag: "But it didn't have to",
    title: "Paper can live five to seven times.",
    body: "Paper fibres can be recycled five to seven times before they wear out. Every sheet collected replaces new fibre and, sold to a waste bank, earns value for the campus.",
    cite: "U.S. EPA (n.d.)",
  },
];

function Donut({ value, label, sub, tone = "teal" }) {
  return (
    <figure className={`donut ${tone}`} data-reveal style={{ "--p": value }}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="48" className="track" />
        <circle cx="60" cy="60" r="48" className="value" pathLength="100" />
      </svg>
      <div className="donut-center">
        <b><span data-count={value}>0</span>%</b>
      </div>
      <figcaption>
        <strong>{label}</strong>
        <span>{sub}</span>
      </figcaption>
    </figure>
  );
}

function Person({ off }) {
  return (
    <svg viewBox="0 0 24 48" className={off ? "person off" : "person"} aria-hidden="true">
      <circle cx="12" cy="7" r="6" />
      <path d="M3 46 V24 a9 9 0 0 1 18 0 V46 z" />
    </svg>
  );
}

function PledgeButton({ big }) {
  const ready = Boolean(PLEDGE_URL);
  return (
    <a
      className={`btn ${big ? "btn-big" : ""}`}
      href={ready ? PLEDGE_URL : "#pledge"}
      {...(ready ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      Sign the pledge <span aria-hidden="true">→</span>
    </a>
  );
}

export default function Home() {
  const posts = getAllPosts();

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="hero">
        <div className="sheets" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => <span key={i} style={{ "--i": i }} />)}
        </div>
        <div className="wrap hero-inner">
          <p className="eyebrow">ITB Jatinangor · Sustainability campaign</p>
          <h1>
            Your used paper<br />deserves a <em>second life.</em>
          </h1>
          <p className="lede">
            12 of the 13 students we asked throw their used paper in the trash. On our campus,
            there is no route for it yet. We want to change that, one sheet at a time.
          </p>
          <div className="hero-cta">
            <PledgeButton />
            <a className="btn ghost" href="#story">Follow one sheet ↓</a>
          </div>
        </div>
        <div className="hero-stat wrap" data-reveal>
          <div><b><span data-count="92">0</span>%</b><span>throw used paper away</span></div>
          <div><b><span data-count="83">0</span>%</b><span>know no drop point</span></div>
          <div><b><span data-count="4.5">0</span>/5</b><span>willing to hand it in</span></div>
        </div>
      </section>

      {/* ───────── STORY ───────── */}
      <section id="story" className="story">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Chapter 1</p>
            <h2>The life of one sheet of paper</h2>
            <p>Scroll to follow a single lecture handout from the printer to wherever it ends up.</p>
          </header>
        </div>
        <div className="wrap story-grid">
          <div className="stage" data-stage data-active="0" aria-hidden="true">
            <div className="stage-card">
              {SCENES.map((Scene, i) => (
                <div key={i} className={`scene scene-${i}`}><Scene /></div>
              ))}
              <div className="stage-dots">
                {STEPS.map((_, i) => <i key={i} className={`dot dot-${i}`} />)}
              </div>
            </div>
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={i} data-step={i} className={i === 5 ? "step turn" : "step"}>
                <p className="step-tag">{s.tag}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <cite>{s.cite}</cite>
              </li>
            ))}
          </ol>
        </div>
        <div className="wrap" data-reveal><GuessGame /></div>
      </section>

      {/* ───────── DATA ───────── */}
      <section id="data" className="data dark">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Chapter 2 · What we found</p>
            <h2>We asked students. The answer was almost unanimous.</h2>
            <p>Two short Google Form surveys, 13 ITB students across 5 faculties, 23 to 25 November 2026.</p>
          </header>

          <div className="people-card" data-reveal>
            <div className="people">
              {Array.from({ length: 13 }, (_, i) => <Person key={i} off={i === 12} />)}
            </div>
            <p className="people-caption">
              <b>12 of 13</b> students throw their used paper away. Only one keeps it out of the bin.
            </p>
          </div>

          <div className="donuts">
            <Donut value={92} label="throw paper away" sub="12 of 13 respondents" tone="rust" />
            <Donut value={29} label="sort their paper" sub="only 2 of 7" tone="lime" />
            <Donut value={83} label="know no drop point" sub="5 of 6 respondents" tone="teal" />
          </div>

          <div className="split">
            <div className="panel" data-reveal>
              <h3>They <em>want</em> to help</h3>
              <div className="gauge">
                <b><span data-count="4.5">0</span><small>/5</small></b>
                <div className="gauge-bar"><i style={{ "--w": "90%" }} /></div>
                <p>Average willingness to hand in used paper.</p>
              </div>
              <p className="panel-note">
                The problem isn't caring. It is that there is nowhere to put it.
              </p>
            </div>
            <div className="panel" data-reveal>
              <h3>What would make students join</h3>
              <ul className="bars">
                <li style={{ "--w": `${(5 / 6) * 100}%` }}>
                  <span>A drop point nearby</span><b>5 of 6</b><i />
                </li>
                <li style={{ "--w": `${(4 / 6) * 100}%` }}>
                  <span>No extra effort needed</span><b>4 of 6</b><i />
                </li>
                <li style={{ "--w": `${(2 / 6) * 100}%` }}>
                  <span>Knowing where the paper goes</span><b>2 of 6</b><i />
                </li>
              </ul>
              <p className="panel-note">
                This matches the research: changing the physical setting works better than
                information alone (Varotto &amp; Spagnolli, 2017).
              </p>
            </div>
          </div>

          <div className="national" data-reveal>
            <div className="national-text">
              <p className="eyebrow">The bigger picture</p>
              <h3>About <b>11%</b> of Indonesia&apos;s waste in 2025 was paper and cardboard.</h3>
              <p>
                The fourth largest type, after food, plastic and wood. A large, steady stream
                that a campus can actually collect.
              </p>
              <cite>Kementerian Lingkungan Hidup (2025)</cite>
            </div>
            <div className="stack" aria-label="Paper and cardboard: about 11 percent of Indonesia's waste">
              <div className="stack-bar">
                <i className="paper" style={{ "--w": "11%" }}><span>Paper &amp; cardboard ±11%</span></i>
                <i className="rest"><span>All other waste</span></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── TWO PATHS ───────── */}
      <section id="paths" className="paths">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Chapter 3 · Two futures for the same sheet</p>
            <h2>Same paper. Completely different ending.</h2>
          </header>
          <div className="path-grid">
            <div className="path today" data-reveal>
              <h3>Today</h3>
              <ol>
                <li><b>Printed</b><span>Lecture notes, modules, lab reports</span></li>
                <li><b>Mixed bin</b><span>Next to food waste, gets wet and dirty</span></li>
                <li><b>Sorted by hand</b><span>Extra work and risk for cleaning staff</span></li>
                <li className="end"><b>Discarded</b><span>No paper route at IPST</span></li>
              </ol>
            </div>
            <div className="path future" data-reveal>
              <h3>With Paper to Value</h3>
              <ol>
                <li><b>Printed</b><span>Same lecture notes, same habits</span></li>
                <li><b>Drop box</b><span>In lecture halls, labs and org rooms. No sorting needed</span></li>
                <li><b>IPST pickup</b><span>Collected after labs and exams</span></li>
                <li className="end"><b>Waste bank → new paper</b><span>Clean fibre recycled up to 7 times, value back to campus</span></li>
              </ol>
            </div>
          </div>
          <div data-reveal><RecycleClicker /></div>
        </div>
      </section>

      {/* ───────── IMPACT CALCULATOR ───────── */}
      <section id="impact" className="impact">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Chapter 4 · Small sheets, big numbers</p>
            <h2>Each of us prints a little. Together, it adds up.</h2>
            <p>
              Most students print only 10 to 20 sheets a semester, so impact comes from reaching
              many students. Move the sliders to see what campus could collect.
            </p>
          </header>
          <div data-reveal><Calculator /></div>
        </div>
      </section>

      {/* ───────── WHO GAINS ───────── */}
      <section className="gains">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Who gains</p>
            <h2>One habit, five winners.</h2>
          </header>
          <div className="gain-grid">
            {[
              ["🧹", "Cleaning staff", "Less mixed waste to sort by hand, less exposure to injury and infection.", "SDG 8"],
              ["♻️", "IPST Jatinangor", "A clean paper stream, and more room for organics in compost.", "SDG 12"],
              ["🏦", "Local waste bank", "A steady supply of clean, dry paper from campus.", "SDG 8"],
              ["🌳", "Forests", "Every collected sheet replaces new fibre.", "SDG 15"],
              ["🎓", "Students", "An easy way to act on something they already care about.", "SDG 4"],
            ].map(([icon, who, what, sdg]) => (
              <article key={who} className="gain" data-reveal>
                <span className="gain-icon" aria-hidden="true">{icon}</span>
                <h3>{who}</h3>
                <p>{what}</p>
                <small>{sdg}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── MYTHS ───────── */}
      <section className="myth-section">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Myth vs fact</p>
            <h2>Things we hear a lot. Tap to bust them.</h2>
          </header>
          <div data-reveal><MythCards /></div>
        </div>
      </section>

      {/* ───────── SOLUTION ───────── */}
      <section id="solution" className="solution dark">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Chapter 5 · Our proposal</p>
            <h2>Three steps, ranked by impact, feasibility and cost.</h2>
          </header>
          <div className="recs">
            {[
              ["01", "Highest impact", "Paper drop boxes", "Placed in lecture buildings, labs and org rooms. No sorting needed. Right where paper is used."],
              ["02", "Builds trust", "A flow label on every box", "Shows exactly where the paper goes: collection, then the waste bank, then new paper."],
              ["03", "Keeps it running", "Pickups after labs and exams", "IPST collects the boxes and sells the paper to a local waste bank."],
            ].map(([n, kicker, title, text]) => (
              <article key={n} className="rec" data-reveal>
                <span className="rec-n">{n}</span>
                <p className="rec-kicker">{kicker}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="habits" data-reveal>
            <h3>Until the boxes arrive, three small habits</h3>
            <ul>
              <li><b>Keep it clean &amp; dry</b> Dry paper keeps its value.</li>
              <li><b>Use both sides</b> Half the sheets, same notes.</li>
              <li><b>Keep it out of food waste</b> One dirty load can ruin a batch.</li>
            </ul>
          </div>
          <div data-reveal><SortGame /></div>
        </div>
      </section>

      {/* ───────── TIMELINE + PLEDGE ───────── */}
      <section id="pledge" className="pledge">
        <div className="wrap">
          <div className="pledge-card" data-reveal>
            <p className="eyebrow">Chapter 6 · Your turn</p>
            <h2>30 pledges can put the first paper box on campus.</h2>
            <p>
              Sign the pledge to hand in your used paper and vote where the first box should go.
              Our goal is at least 30 pledges by 9 December 2026. In mid December we bring every
              pledge and the box-location vote to IPST ITB Jatinangor as proof that students want
              a paper route.
            </p>
            <div className="goal">
              <div className="goal-bar"><i /></div>
              <div className="goal-labels"><span>Every pledge counts</span><span>Goal: 30 pledges</span></div>
            </div>
            <PledgeButton big />
            {!PLEDGE_URL && <p className="soon">Pledge form link coming soon.</p>}
          </div>

          <div className="pc-wrap" data-reveal>
            <header className="section-head">
              <p className="eyebrow">Make it yours</p>
              <h2>Design your pledge card.</h2>
              <p>Pick your habits, vote for the first box location, and share your card. Then submit the form so your pledge is counted.</p>
            </header>
            <PledgeCard pledgeUrl={PLEDGE_URL} />
          </div>

          <ol className="timeline">
            {[
              ["3 Dec", "Form & website go live", "Pledge form and this site launch, link in bio."],
              ["6 Dec", "Feed 1 · Where does your paper go?", "Our survey results, posted as a Collab."],
              ["7 Dec", "Feed 2 · Three small habits", "Simple tips, ending with the pledge link."],
              ["8 Dec", "Feed 3 · From scraps to new paper", "Our paper trial turns scraps into handmade paper."],
              ["9 Dec", "Campaign wraps", "Goal: at least 30 pledges and a box-location vote."],
              ["Mid Dec", "Results to IPST", "Pledges, vote and this site presented at IPST."],
            ].map(([d, t, s]) => (
              <li key={d} data-reveal>
                <time>{d}</time>
                <div><b>{t}</b><span>{s}</span></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── JOURNAL ───────── */}
      <section id="journal" className="journal-home">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Campaign journal</p>
            <h2>The stories behind each post.</h2>
          </header>
          <div className="journal-grid">
            {posts.map((p, i) => (
              <Link key={p.slug} href={`/journal/${p.slug}`} className={`jcard j${i % 3}`} data-reveal>
                <span className="jcard-kicker">{p.kicker}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <time>{formatDate(p.date)}</time>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── RESEARCH ───────── */}
      <section id="research" className="research">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Behind the campaign</p>
            <h2>Built on fieldwork and evidence.</h2>
          </header>
          <div className="rq" data-reveal>
            <div>
              <b>RQ1</b>
              <p>How do students at ITB Jatinangor use and dispose of their academic paper today, and how much of it ends up in the trash?</p>
              <small>Measures the problem · SDG 12</small>
            </div>
            <div>
              <b>RQ2</b>
              <p>What would make students hand in their used paper, and which barrier matters most: the distance, the effort, or not knowing where it goes?</p>
              <small>Explains the problem · SDG 12</small>
            </div>
          </div>
          <ol className="methods" data-reveal>
            <li><b>Interview</b>IPST manager and four workers</li>
            <li><b>Field observation</b>IPST and campus TPSS points</li>
            <li><b>Paper check</b>Paper found in mixed bins</li>
            <li><b>Student survey</b>Two forms, 13 students</li>
            <li><b>Paper trial</b>Scraps into handmade paper</li>
          </ol>
          <details className="lit" data-reveal>
            <summary>What the literature says <span>6 themes</span></summary>
            <table>
              <thead><tr><th>Theme</th><th>Evidence</th><th>What it means for us</th></tr></thead>
              <tbody>
                <tr><td>Scale of the problem</td><td>Paper and cardboard were about 11% of Indonesia&apos;s waste in 2025 (Kementerian Lingkungan Hidup, 2025).</td><td>A large, steady stream a campus can collect.</td></tr>
                <tr><td>Contamination at the source</td><td>Mixing waste contaminates recyclables; one dirty load can ruin a batch (Knickmeyer, 2020).</td><td>Collect paper on its own so it stays clean and dry.</td></tr>
                <tr><td>What drives sorting</td><td>Intention comes from attitude, social norm and perceived control; among students, perceived control shapes action (Ajzen, 1991; Ayob et al., 2017; Samsudin et al., 2021).</td><td>Make handing in paper easy, not only explain why.</td></tr>
                <tr><td>What campaigns work</td><td>Across 70 field interventions, social modelling and changes to the physical setting beat plain information (Varotto &amp; Spagnolli, 2017).</td><td>Nearby boxes and visible role models, not posters alone.</td></tr>
                <tr><td>Who carries the cost</td><td>Hand sorters face injury, infection and long hours (Black et al., 2019).</td><td>Source separation means less mixed waste for staff (SDG 8).</td></tr>
                <tr><td>Value in scraps</td><td>Handmade paper can be made from low-value fibre with simple equipment (Rajesh et al., 2024).</td><td>Scraps the waste bank won&apos;t buy can become handmade paper.</td></tr>
              </tbody>
            </table>
          </details>
          <p className="limit" data-reveal>
            <b>Limitation.</b> Our sample is small (13 students) and mostly from SBM (7 of 13), so
            results show a direction, not campus-wide rates. We keep collecting responses to widen
            the sample.
          </p>
        </div>
      </section>

      {/* ───────── TEAM ───────── */}
      <section id="team" className="team">
        <div className="wrap">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Group 3 · WI1103 Introduction to Principles of Sustainability</p>
            <h2>The people behind the boxes.</h2>
          </header>
          <ul className="team-grid">
            {TEAM.map((m) => (
              <li key={m.id} data-reveal>
                <span className="avatar" aria-hidden="true">
                  {m.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                </span>
                <b>{m.name}</b>
                <small>{m.id}</small>
                <span className="team-role">{m.role}</span>
              </li>
            ))}
          </ul>
          <p className="tags">
            {PROJECT_TAG} #ITBSustainability #ITBJatinangorSustainability #ITBNetZeroCampus #SBMITBforSDG8
          </p>
        </div>
      </section>

      {/* ───────── REFERENCES ───────── */}
      <section id="references" className="refs">
        <div className="wrap">
          <details>
            <summary>References (APA 7th edition)</summary>
            <ul>
              <li>Ajzen, I. (1991). The theory of planned behavior. <i>Organizational Behavior and Human Decision Processes, 50</i>(2), 179–211. <a href="https://doi.org/10.1016/0749-5978(91)90020-T">https://doi.org/10.1016/0749-5978(91)90020-T</a></li>
              <li>Ayob, S. F., Sheau-Ting, L., Abdul Jalil, R., &amp; Chin, H.-C. (2017). Key determinants of waste separation intention: Empirical application of TPB. <i>Facilities, 35</i>(11/12), 696–708. <a href="https://doi.org/10.1108/F-06-2016-0065">https://doi.org/10.1108/F-06-2016-0065</a></li>
              <li>Black, M., Karki, J., Lee, A. C. K., Makai, P., Baral, Y. R., Kritsotakis, E. I., Bernier, A., &amp; Fossier Heckmann, A. (2019). The health risks of informal waste workers in the Kathmandu Valley: A cross-sectional survey. <i>Public Health, 166</i>, 10–18. <a href="https://doi.org/10.1016/j.puhe.2018.09.026">https://doi.org/10.1016/j.puhe.2018.09.026</a></li>
              <li>Kementerian Lingkungan Hidup. (2025). <i>Komposisi sampah berdasarkan jenis sampah</i> [Data set]. Sistem Informasi Pengelolaan Sampah Nasional. <a href="https://sampahnasional.kemenlh.go.id">https://sampahnasional.kemenlh.go.id</a></li>
              <li>Knickmeyer, D. (2020). Social factors influencing household waste separation: A literature review on good practices to improve the recycling performance of urban areas. <i>Journal of Cleaner Production, 245</i>, Article 118605. <a href="https://doi.org/10.1016/j.jclepro.2019.118605">https://doi.org/10.1016/j.jclepro.2019.118605</a></li>
              <li>Rajesh, Y., Shivde, P., Daware, G., Mane, V., Mawal, V., &amp; Derle, S. (2024). Synthesis of handmade craft-paper from agricultural waste. <i>Indian Journal of Chemical Technology, 31</i>(4), 546–552. <a href="https://doi.org/10.56042/ijct.v31i4.2667">https://doi.org/10.56042/ijct.v31i4.2667</a></li>
              <li>Samsudin, N. A. A., Zaki, M. A., Shafie, F. A., Rashdi, N. W., &amp; Mohd Yatim, S. R. (2021). Waste separation behaviours at source among UiTM student: An application of theory of planned behaviour. <i>Healthscope, 4</i>(1), 82–87.</li>
              <li>U.S. Environmental Protection Agency. (n.d.). <i>Frequent questions about paper recycling</i>. Retrieved December 1, 2026, from <a href="https://archive.epa.gov/wastes/conserve/materials/paper/web/html/faqs.html">https://archive.epa.gov/wastes/conserve/materials/paper/web/html/faqs.html</a></li>
              <li>Varotto, A., &amp; Spagnolli, A. (2017). Psychological strategies to promote household recycling: A systematic review with meta-analysis of validated field interventions. <i>Journal of Environmental Psychology, 51</i>, 168–188. <a href="https://doi.org/10.1016/j.jenvp.2017.03.011">https://doi.org/10.1016/j.jenvp.2017.03.011</a></li>
            </ul>
          </details>
        </div>
      </section>
    </>
  );
}
