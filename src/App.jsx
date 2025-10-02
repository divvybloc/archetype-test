import React, { useState } from "react";

/* -----------------------------
   12 QUESTIONS (multiple choice)
------------------------------ */
const QUESTIONS = [
  {
    id: 1,
    text: "When a group project is falling apart, what do you naturally do?",
    options: [
      { label: "Step in and take charge", trait: "Skills" },
      { label: "Offer emotional support", trait: "Empathy" },
      { label: "Teach or advise logically", trait: "Wisdom" },
      { label: "Brainstorm a creative solution", trait: "Creativity" },
      { label: "Do your own thing independently", trait: "Independence" },
    ],
  },
  {
    id: 2,
    text: "You’ve been given an unexpected free weekend. How do you spend it?",
    options: [
      { label: "Plan something for family/community", trait: "Empathy" },
      { label: "Deep dive into books/podcasts", trait: "Wisdom" },
      { label: "Adventure somewhere new", trait: "Independence" },
      { label: "Work on a creative project", trait: "Creativity" },
      { label: "Recharge quietly", trait: "Wisdom" },
    ],
  },
  {
    id: 3,
    text: "A friend calls you in crisis at midnight. First instinct?",
    options: [
      { label: "Drive over and help", trait: "Skills" },
      { label: "Comfort and listen", trait: "Empathy" },
      { label: "Walk them through steps logically", trait: "Wisdom" },
      { label: "Lighten the mood with humor", trait: "Creativity" },
      { label: "Give them space and check in later", trait: "Independence" },
    ],
  },
  {
    id: 4,
    text: "How do you usually measure success?",
    options: [
      { label: "Leadership/impact", trait: "Skills" },
      { label: "Knowledge/wisdom gained", trait: "Wisdom" },
      { label: "Creative output/innovation", trait: "Creativity" },
      { label: "Relationships strengthened", trait: "Empathy" },
      { label: "Freedom to live on my terms", trait: "Independence" },
    ],
  },
  {
    id: 5,
    text: "What frustrates you most?",
    options: [
      { label: "Disorganization and chaos", trait: "Skills" },
      { label: "People not listening to reason", trait: "Wisdom" },
      { label: "Restrictions on my independence", trait: "Independence" },
      { label: "Loved ones being neglected", trait: "Empathy" },
      { label: "No room for original ideas", trait: "Creativity" },
    ],
  },
  {
    id: 6,
    text: "When in conflict, you tend to…",
    options: [
      { label: "Set clear boundaries and take control", trait: "Skills" },
      { label: "Use humor to defuse tension", trait: "Creativity" },
      { label: "Seek to deeply understand feelings", trait: "Empathy" },
      { label: "Look for the long-term lesson", trait: "Wisdom" },
      { label: "Step back and handle it solo", trait: "Independence" },
    ],
  },
  {
    id: 7,
    text: "Role you most often play in your friend group?",
    options: [
      { label: "Leader/organizer", trait: "Skills" },
      { label: "Counselor/advice-giver", trait: "Empathy" },
      { label: "Adventurer/risk-taker", trait: "Independence" },
      { label: "Entertainer/joker", trait: "Creativity" },
      { label: "Quiet observer/strategist", trait: "Wisdom" },
    ],
  },
  {
    id: 8,
    text: "Which motto fits you best?",
    options: [
      { label: "Knowledge is power", trait: "Wisdom" },
      { label: "Freedom above all", trait: "Independence" },
      { label: "Love is the answer", trait: "Empathy" },
      { label: "Lead with vision", trait: "Skills" },
      { label: "Create something new", trait: "Creativity" },
    ],
  },
  {
    id: 9,
    text: "After financial freedom, you…",
    options: [
      { label: "Build institutions/charities", trait: "Skills" },
      { label: "Travel and explore", trait: "Independence" },
      { label: "Study/teach", trait: "Wisdom" },
      { label: "Invent/create", trait: "Creativity" },
      { label: "Deepen relationships", trait: "Empathy" },
    ],
  },
  {
    id: 10,
    text: "How do others most often describe you?",
    options: [
      { label: "Wise", trait: "Wisdom" },
      { label: "Bold", trait: "Independence" },
      { label: "Compassionate", trait: "Empathy" },
      { label: "Creative", trait: "Creativity" },
      { label: "Organized", trait: "Skills" },
    ],
  },
  {
    id: 11,
    text: "In your work style, you value most…",
    options: [
      { label: "Independence to do things my way", trait: "Independence" },
      { label: "Stability and loyalty", trait: "Empathy" },
      { label: "Recognition of leadership/authority", trait: "Skills" },
      { label: "Skill growth and mastery", trait: "Wisdom" },
      { label: "Freedom to experiment and create", trait: "Creativity" },
    ],
  },
  {
    id: 12,
    text: "Your legacy ideally is…",
    options: [
      { label: "Wisdom I passed on", trait: "Wisdom" },
      { label: "Lives I helped/nurtured", trait: "Empathy" },
      { label: "Freedom I carved out", trait: "Independence" },
      { label: "Innovations I left behind", trait: "Creativity" },
      { label: "Communities/systems I built", trait: "Skills" },
    ],
  },
];

/* -----------------------------------------
   TRAIT→ARCHETYPE (single & top-two combos)
------------------------------------------ */
const COMBOS = {
  Creativity: "Creator",
  Skills: "Builder",
  Wisdom: "Sage",
  Empathy: "Healer",
  Independence: "Explorer",

  "Creativity+Skills": "Creator",
  "Skills+Independence": "Warrior",
  "Creativity+Empathy": "Jester",
  "Wisdom+Creativity": "Magician",
  "Empathy+Skills": "Caregiver",
  "Wisdom+Independence": "Seeker",
  "Skills+Wisdom": "Ruler",
};

const DRIVER_LABEL = {
  Creator: "Creativity-driven",
  Builder: "Skills/Structure-driven",
  Sage: "Wisdom-driven",
  Healer: "Empathy-driven",
  Explorer: "Independence-driven",
  Jester: "Creativity + Empathy",
  Ruler: "Skills + Leadership",
  Magician: "Wisdom + Creativity",
  Lover: "Empathy + Passion",
  Warrior: "Skills + Independence",
  Seeker: "Wisdom + Independence",
  Caregiver: "Empathy + Skills",
};

/* -----------------------------------------
   FULL ARCHETYPE FIT MATRIX CONTENT
------------------------------------------ */
const MATRIX_ROWS = [
  { archetype: "Creator", career: "Innovator, entrepreneur, artist, product visionary.", friendship: "Inspires, brings fresh ideas, fun to brainstorm with.", romance: "Needs partner who appreciates imagination and freedom.", strengths: "Originality, passion, vision.", pitfalls: "Can get lost in ideas, struggle with follow-through." },
  { archetype: "Builder", career: "Engineer, manager, organizer, systems architect.", friendship: "Reliable, loyal, practical support.", romance: "Needs partner who values stability and consistency.", strengths: "Dependable, disciplined, protective.", pitfalls: "Can become rigid or controlling." },
  { archetype: "Sage", career: "Teacher, strategist, researcher, advisor.", friendship: "Thoughtful, reflective, gives sound advice.", romance: "Best with someone who respects intellect and patience.", strengths: "Insightful, calm, perspective.", pitfalls: "Can be overly detached or slow to act." },
  { archetype: "Healer", career: "Therapist, counselor, community leader, mediator.", friendship: "Compassionate, nurturing, safe listener.", romance: "Strong with a partner who needs emotional depth and care.", strengths: "Kindness, connection, sensitivity.", pitfalls: "Can be overwhelmed by others’ needs, neglect self." },
  { archetype: "Explorer", career: "Traveler, pioneer, startup founder, risk-taker.", friendship: "Adventurous, spontaneous, always up for new things.", romance: "Needs partner who can handle freedom and unpredictability.", strengths: "Brave, open-minded, fun-loving.", pitfalls: "Can be restless, non-committal." },
  { archetype: "Jester", career: "Performer, marketer, entertainer, storyteller.", friendship: "Life of the party, keeps things light.", romance: "Works with partner who enjoys humor and play.", strengths: "Joyful, engaging, socially magnetic.", pitfalls: "Can avoid seriousness or responsibility." },
  { archetype: "Ruler", career: "Executive, politician, CEO, institution-builder.", friendship: "Organizes, leads, takes responsibility.", romance: "Match is someone who respects authority but softens them.", strengths: "Strong leader, visionary, protector.", pitfalls: "Can become domineering or power-hungry." },
  { archetype: "Magician", career: "Scientist, innovator, spiritual leader, futurist.", friendship: "Inspires awe, shares deep insights, transformative.", romance: "Partner who believes in mystery and transformation.", strengths: "Visionary, transformative, inspiring.", pitfalls: "Can become manipulative or unrealistic." },
  { archetype: "Lover", career: "Artist, caregiver, partner-focused roles.", friendship: "Deeply devoted, attentive, affectionate.", romance: "Strongest with someone who reciprocates intensity.", strengths: "Connection, intimacy, devotion.", pitfalls: "Can lose self in relationships, over-idealize love." },
  { archetype: "Warrior", career: "Military, athlete, startup founder, activist.", friendship: "Fierce defender of friends, loyal, brave.", romance: "Match is someone who respects strength but balances gentleness.", strengths: "Courage, perseverance, loyalty.", pitfalls: "Can be combative or stubborn." },
  { archetype: "Seeker", career: "Philosopher, explorer, researcher, pilgrim.", friendship: "Curious, asks big questions, adventurous.", romance: "Partner who supports their quest for meaning.", strengths: "Open-minded, reflective, adventurous.", pitfalls: "Can be aloof or perpetually dissatisfied." },
  { archetype: "Caregiver", career: "Nurse, doctor, nonprofit leader, parent.", friendship: "Always there, dependable emotional support.", romance: "Partner who values nurturing and reliability.", strengths: "Selfless, caring, responsible.", pitfalls: "Risk of burnout, martyrdom." },
];

/* -----------------------------------------
   COMPATIBILITY (simple curated rules)
------------------------------------------ */
const MATCHES = {
  Creator:    { career: ["Builder", "Ruler"], friendship: ["Jester", "Explorer"], romance: ["Lover", "Sage"] },
  Builder:    { career: ["Creator", "Ruler"], friendship: ["Caregiver", "Sage"], romance: ["Lover", "Healer"] },
  Sage:       { career: ["Creator", "Magician"], friendship: ["Seeker", "Builder"], romance: ["Lover", "Creator"] },
  Healer:     { career: ["Builder", "Caregiver"], friendship: ["Lover", "Jester"], romance: ["Builder", "Ruler"] },
  Explorer:   { career: ["Creator", "Rebel"], friendship: ["Jester", "Seeker"], romance: ["Lover", "Sage"] },
  Jester:     { career: ["Creator", "Magician"], friendship: ["Creator", "Explorer"], romance: ["Lover", "Creator"] },
  Ruler:      { career: ["Builder", "Creator"], friendship: ["Sage", "Caregiver"], romance: ["Healer", "Lover"] },
  Magician:   { career: ["Creator", "Sage"], friendship: ["Seeker", "Jester"], romance: ["Lover", "Creator"] },
  Lover:      { career: ["Healer", "Creator"], friendship: ["Caregiver", "Jester"], romance: ["Creator", "Ruler"] },
  Warrior:    { career: ["Builder", "Ruler"], friendship: ["Explorer", "Sage"], romance: ["Healer", "Lover"] },
  Seeker:     { career: ["Magician", "Explorer"], friendship: ["Sage", "Creator"], romance: ["Lover", "Creator"] },
  Caregiver:  { career: ["Builder", "Healer"], friendship: ["Lover", "Sage"], romance: ["Builder", "Ruler"] },
};

/* -----------------------------
   HELPERS: scoring + archetype
------------------------------ */
const TRAITS = ["Creativity", "Skills", "Wisdom", "Empathy", "Independence"];

function scoreTraits(answerMap) {
  const counts = { Creativity: 0, Skills: 0, Wisdom: 0, Empathy: 0, Independence: 0 };
  Object.values(answerMap).forEach((t) => {
    if (t in counts) counts[t] += 1;
  });
  return counts;
}

function pickArchetype(counts) {
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]); // desc
  const [t1, n1] = ranked[0];
  const [t2, n2] = ranked[1];
  const key = n2 > 0 ? `${t1}+${t2}` : t1;
  const name = COMBOS[key] || COMBOS[t1];

  return {
    name,
    driver: DRIVER_LABEL[name] || "",
    ranked,
    counts,
    topTraits: [t1, ...(n2 > 0 ? [t2] : [])],
  };
}

/* -----------
   MAIN APP
----------- */
export default function App() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const choose = (qid, trait) => setAnswers({ ...answers, [qid]: trait });

  const submit = () => {
    const counts = scoreTraits(answers);
    const res = pickArchetype(counts);
    setResult(res);
    setCopied(false);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const share = async () => {
    if (!result) return;
    const url = window.location.href;
    const scores = TRAITS.map((t) => `${t}:${result.counts[t]}`).join(" · ");
    const text = `I got ${result.name} (${result.driver}) on the Archetype Test! Top traits: ${result.topTraits.join(" + ")}. Scores — ${scores}. Try it: ${url}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      alert("Copy failed. You can manually copy this:\n\n" + text);
    }
  };

  const yourMatches = result ? MATCHES[result.name] || { career: [], friendship: [], romance: [] } : null;

  return (
    <div style={{ fontFamily: "system-ui, Arial", padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: 10 }}>🧭 Archetype Test</h1>
      <p style={{ textAlign: "center", color: "#555", marginBottom: 24 }}>
        Answer 12 quick questions. We’ll reveal your archetype and show your fit matrix.
      </p>

      {/* Questions */}
      {QUESTIONS.map((q) => (
        <div key={q.id} style={{ border: "1px solid #e5e7eb", borderRadius: 10, marginBottom: 14 }}>
          <div style={{ padding: "12px 16px", fontWeight: 600 }}>{q.id}. {q.text}</div>
          <div style={{ padding: "0 16px 12px 16px" }}>
            {q.options.map((opt, i) => (
              <label key={i} style={{ display: "inline-block", margin: "8px 10px 6px 0" }}>
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  value={opt.trait}
                  checked={answers[q.id] === opt.trait}
                  onChange={() => choose(q.id, opt.trait)}
                  style={{ marginRight: 6 }}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={submit}
        style={{
          display: "block",
          margin: "20px auto 32px auto",
          padding: "10px 18px",
          borderRadius: 10,
          background: "#111827",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Submit
      </button>

      {/* Results */}
      {result && (
        <div id="results" style={{ marginTop: 10 }}>
          <h2 style={{ textAlign: "center", marginBottom: 6 }}>
            ✨ Your Archetype: {result.name}
          </h2>
          <p style={{ textAlign: "center", color: "#555", marginBottom: 6 }}>
            Driver: {result.driver} • Top traits: {result.topTraits.join(" + ")}
          </p>
          <p style={{ textAlign: "center", color: "#555", marginBottom: 16 }}>
            Scores — {TRAITS.map((t, i) => (
              <span key={t}>
                {t}: {result.counts[t]}{i < TRAITS.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>

          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 18 }}>
            <button
              onClick={share}
              style={{ padding: "8px 14px", borderRadius: 10, border: "1px solid #e5e7eb", cursor: "pointer", background: copied ? "#d1fae5" : "white" }}
              title="Copy result to clipboard"
            >
              {copied ? "Copied! ✅" : "Share Result (copy)"}
            </button>
          </div>

          {/* Top Matches */}
          <div style={{ border: "1px solid #e5e7eb", borderRadius: 10, padding: 12, marginBottom: 18 }}>
            <h3 style={{ margin: "4px 0 8px 0" }}>⭐ Top Matches</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Career Partners</div>
                <div style={{ color: "#374151" }}>{yourMatches?.career.join(", ") || "—"}</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Friendship Fits</div>
                <div style={{ color: "#374151" }}>{yourMatches?.friendship.join(", ") || "—"}</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Romantic Matches</div>
                <div style={{ color: "#374151" }}>{yourMatches?.romance.join(", ") || "—"}</div>
              </div>
            </div>
          </div>

          {/* Matrix */}
          <h3 style={{ marginTop: 10, marginBottom: 8 }}>🧭 Archetype Fit Matrix</h3>
          <div style={{ overflowX: "auto", border: "1px solid #e5e7eb", borderRadius: 10 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 800 }}>
              <thead>
                <tr style={{ background: "#f3f4f6" }}>
                  {["Archetype", "Career Fit", "Friendship Style", "Romantic Match", "Strengths", "Potential Pitfalls"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: 10, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIX_ROWS.map((row, idx) => {
                  const isYou = row.archetype === result.name;
                  const driver = DRIVER_LABEL[row.archetype] ? ` (${DRIVER_LABEL[row.archetype]})` : "";
                  const archLabel = isYou ? `✨ ${row.archetype} (You)${driver}` : `${row.archetype}${driver ? ` (${DRIVER_LABEL[row.archetype]})` : ""}`;
                  return (
                    <tr key={idx} style={{ background: isYou ? "#fff7d6" : "white" }}>
                      <td style={{ padding: 10, borderTop: "1px solid #e5e7eb", fontWeight: isYou ? 700 : 500 }}>{archLabel}</td>
                      <td style={{ padding: 10, borderTop: "1px solid #e5e7eb" }}>{row.career}</td>
                      <td style={{ padding: 10, borderTop: "1px solid #e5e7eb" }}>{row.friendship}</td>
                      <td style={{ padding: 10, borderTop: "1px solid #e5e7eb" }}>{row.romance}</td>
                      <td style={{ padding: 10, borderTop: "1px solid #e5e7eb" }}>{row.strengths}</td>
                      <td style={{ padding: 10, borderTop: "1px solid #e5e7eb" }}>{row.pitfalls}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}