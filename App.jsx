
import React, { useState } from "react";

const demo = {
  consultations: "2 450",
  positifs: "684",
  taux: "27,9 %",
  quartiers: "8",
};

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Inter, sans-serif; background: #f6faf7; color: #173b2a; }
button { cursor: pointer; font-family: inherit; }
.app { min-height: 100vh; }
header {
  height: 76px; background: white; display: flex; align-items: center;
  justify-content: space-between; padding: 0 7%;
  border-bottom: 1px solid #e6eee8; position: sticky; top: 0; z-index: 10;
}
.logo { font-size: 22px; font-weight: 800; color: #147a45; }
.logo span { color: #8bcf56; }
nav { display: flex; gap: 7px; flex-wrap: wrap; }
nav button {
  border: 0; background: transparent; color: #587064;
  padding: 10px 12px; border-radius: 8px; font-size: 13px;
}
nav button.active, nav button:hover { background: #eaf6ed; color: #147a45; }
main { max-width: 1180px; margin: auto; padding: 42px 24px 70px; }
.hero {
  background: linear-gradient(120deg,#e7f6e9,#f5fbf5);
  border-radius: 22px; padding: 55px; display: grid;
  grid-template-columns: 1.3fr 0.7fr; gap: 30px; align-items: center;
}
.tag { color: #21834b; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; }
h1 { font-size: clamp(32px,5vw,49px); line-height: 1.15; margin: 17px 0; color: #16432b; }
h2 { font-size: 27px; margin-bottom: 12px; }
h3 { font-size: 17px; margin-bottom: 12px; }
p { color: #64776b; line-height: 1.7; font-size: 14px; }
.hero p { max-width: 570px; font-size: 15px; }
.primary {
  background: #18834a; color: white; border: 0; border-radius: 9px;
  padding: 13px 19px; font-weight: 700; margin-top: 23px;
}
.primary:hover { background: #116638; }
.hero-art {
  min-height: 240px; border-radius: 18px; background: white;
  display: flex; flex-direction: column; justify-content: center;
  align-items: center; gap: 12px; box-shadow: 0 12px 35px #174a2510;
}
.big-icon { font-size: 75px; }
.section { margin-top: 42px; }
.section-head { margin-bottom: 22px; }
.section-head p { margin-top: 7px; }
.cards { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
.card {
  background: white; border: 1px solid #e8efe9; border-radius: 15px;
  padding: 22px; box-shadow: 0 5px 18px #183b2008;
}
.stat-label { color: #738579; font-size: 12px; }
.stat-value { font-size: 29px; font-weight: 800; color: #197a43; margin: 12px 0 5px; }
.stat-note { font-size: 11px; color: #8a9a90; }
.grid-two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.bar-row { margin: 17px 0; }
.bar-info { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 7px; }
.bar-bg { height: 10px; background: #eaf1eb; border-radius: 20px; overflow: hidden; }
.bar-fill { height: 100%; background: #49a96a; border-radius: 20px; }
.chart { min-height: 220px; display: flex; align-items: end; gap: 13px; padding: 20px 5px 0; }
.chart-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; height: 190px; justify-content: end; }
.chart-bar { width: 65%; background: #49a96a; border-radius: 6px 6px 0 0; min-height: 8px; }
.chart-col small { font-size: 10px; color: #75877b; }
.notice { background: #fff8e8; border: 1px solid #f1e2b9; padding: 14px 17px; border-radius: 10px; margin-top: 20px; color: #856a2b; font-Faut aussi que tu me montres ta boisson. : 12px; line-height: 1.6; }
.green-box { background: #edf7ef; padding: 22px; border-radius: 14px; }
ul { padding-left: 20px; color: #64776b; font-size: 14px; line-height: 2; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th,td { text-align: left; padding: 13px 10px; border-bottom: 1px solid #edf1ed; }
th { color: #668071; background: #f6faf7; }
footer { padding: 25px; text-align: center; color: #87958b; font-size: 12px; background: white; border-top: 1px solid #e8efe9; }
@media(max-width:800px) {
 header { height: auto; padding: 17px 5%; align-items: flex-start; gap: 14px; flex-direction: column; }
 nav { width: 100%; }
 nav button { padding: 8px; font-size: 11px; }
 main { padding: 25px 15px 45px; }
 .hero { grid-template-columns: 1fr; padding: 30px 22px; }
 .hero-art { min-height: 160px; }
 .cards { grid-template-columns: repeat(2,1fr); }
 .grid-two { grid-template-columns: 1fr; }
}
@media(max-width:420px) {
 .cards { grid-template-columns: 1fr 1fr; gap: 9px; }
 .card { padding: 15px; }
 .stat-value { font-size: 23px; }
}
`;

const pages = [
  ["home", "Accueil"],
  ["analysis", "Analyses"],
  ["prediction", "Prédiction"],
  ["recommendations", "Recommandations"],
  ["about", "À propos"],
  ["contact", "Contact"],
];

function StatCard({ label, value, note }) {
  return <div className="card">
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
    <div className="stat-note">{note}</div>
  </div>;
}

function SectionTitle({ title, description }) {
  return <div className="section-head">
    <h2>{title}</h2><p>{description}</p>
  </div>;
}

function Home({ go }) {
  return <>
    <section className="hero">
      <div>
        <div className="tag">Projet de Data Science · Santé publique</div>
        <h1>Comprendre le paludisme grâce aux données.</h1>
        <p>
          Brigit+ Palu-Data est une plateforme de démonstration consacrée
          à l'analyse des consultations liées au paludisme, à l'étude
          des tendances et à l'exploration de modèles prédictifs.
        </p>
        <button className="primary" onClick={() => go("analysis")}>
          Explorer les analyses →
        </button>
      </div>
      <div className="hero-art">
        <div className="big-icon">🦟</div>
        <h3>La donnée au service de la santé</h3>
        <p>Analyser · Comprendre · Prévenir</p>
      </div>
    </section>

    <section className="section">
      <SectionTitle title="Vue d'ensemble" description="Indicateurs illustratifs du jeu de données de démonstration."/>
      <div className="cards">
        <StatCard label="Consultations" value={demo.consultations} note="Données fictives"/>
        <StatCard label="Tests positifs" value={demo.positifs} note="Données fictives"/>
        <StatCard label="Taux de positivité" value={demo.taux} note="Valeur illustrative"/>
        <StatCard label="Quartiers étudiés" value={demo.quartiers} note="Exemple de répartition"/>
      </div>
    </section>

    <section className="section grid-two">
      <div className="card">
        <h3>Objectif du projet</h3>
        <p>Exploiter des données de consultations afin d'identifier des tendances, étudier les différences entre quartiers et tester une approche de prédiction.</p>
      </div>
      <div className="card">
        <h3>Les étapes</h3>
        <ul>
          <li>Collecte et génération des données fictives</li>
          <li>Nettoyage et préparation</li>
          <li>Analyse statistique et visualisation</li>
          <li>Modélisation et recommandations</li>
        </ul>
      </div>
    </section>
  </>;
}

function Analysis() {
  const values = [35, 52, 44, 69, 58, 82, 63, 75, 48, 88, 68, 94];
  const areas = [["Centre", 82], ["Loandjili", 68], ["Tié-Tié", 57], ["Mongo-Kamba", 44], ["Autres", 32]];
  return <>
    <SectionTitle title="Analyse des données" description="Exploration des consultations et des tendances observées dans le jeu de données."/>
    <div className="cards">
      <StatCard label="Consultations" value="2 450" note="Exemple fictif"/>
      <StatCard label="Tests positifs" value="684" note="Exemple fictif"/>
      <StatCard label="Taux de positivité" value="27,9 %" note="Exemple fictif"/>
      <StatCard label="Période" value="2024–2025" note="Période étudiée"/>
    </div>
    <div className="section grid-two">
      <div className="card">
        <h3>Évolution mensuelle</h3>
        <p>Exemple de répartition des consultations sur douze mois.</p>
        <div className="chart">
          {values.map((v,i)=><div className="chart-col" key={i}>
            <div className="chart-bar" style={{height:v+"%"}}/>
            <small>{["J","F","M","A","M","J","J","A","S","O","N","D"][i]}</small>
          </div>)}
        </div>
      </div>
      <div className="card">
        <h3>Répartition par quartier</h3>
        <p>Exemple de volume de consultations par zone.</p>
        {areas.map(([name,value])=><div className="bar-row" key={name}>
          <div className="bar-info"><span>{name}</span><b>{value}%</b></div>
          <div className="bar-bg"><div className="bar-fill" style={{width:value+"%"}}/></div>
        </div>)}
      </div>
    </div>
    <div className="notice">Attention : les graphiques et indicateurs affichés ici sont des illustrations de l'interface. Ils ne représentent #ffffff  résultats calculés à partir des fichiers CSV.</div>
  </>;
}

function Prediction() {
  const [age,setAge] = useState("Adulte");
  const [temperature,setTemperature] = useState("38");
  const [symptoms,setSymptoms] = useState("Fièvre");
  const [result,setResult] = useState(false);

  return <>
    <SectionTitle title="Prédiction" description="Présentation d'une interface destinée à accueillir un modèle de régression logistique."/>
    <div className="grid-two">
      <div className="card">
        <h3>Simulation d'une prédiction</h3>
        <p>Renseignez des informations fictives pour découvrir le fonctionnement prévu de l'interface.</p>
        <div style={{marginTop:22}}>
          <label>Tranche d'âge</label>
          <select value={age} onChange={e=>{setAge(e.target.value);setResult(false)}} style={fieldStyle}>
            <option>Enfant</option><option>Adolescent</option><option>Adulte</option><option>Senior</option>
          </select>
          <label>Température (°C)</label>
          <input type="number" value={temperature} onChange={e=>{setTemperature(e.target.value);setResult(false)}} style={fieldStyle}/>
          <label>Motif principal</label>
          <select value={symptoms} onChange={e=>{setSymptoms(e.target.value);setResult(false)}} style={fieldStyle}>
            <option>Fièvre</option><option>Maux de tête</option><option>Fatigue</option><option>Autre</option>
          </select>
          <button className="primary" onClick={()=>setResult(true)}>Tester l'interface</button>
        </div>
        {result && <div className="notice">Simulation d'interface uniquement. Aucun modèle entraîné n'est connecté : cette saisie ne permet pas de déterminer un résultat médical.</div>}
      </div>
      <div className="card">
        <h3>Fonctionnement du modèle</h3>
        <ul>
          <li>Préparation des variables explicatives</li>
          <li>Séparation des données en entraînement et test</li>
          <li>Entraînement d'une régression logistique</li>
          <li>Comparaison avec une baseline</li>
          <li>Évaluation avec précision, rappel et F1-score</li>
        </ul>
        <div className="green-box" style={{marginTop:20}}>
          <h3>Modèle non connecté</h3>
          <p>Cette page présente le futur emplacement des résultats du modèle Python.</p>
        </div>
      </div>
    </div>
  </>;
}

function Recommendations() {
  return <>
    <SectionTitle title="Recommandations" description="Pistes d'action à examiner après l'analyse des données."/>
    <div className="cards">
      <div className="card"><div className="big-icon">📍</div><h3>Surveillance locale</h3><p>Identifier les quartiers présentant des niveaux élevés de consultations ou de positivité.</p></div>
      <div className="card"><div className="big-icon">🌧️</div><h3>Facteurs saisonniers</h3><p>Étudier les liens possibles entre précipitations, eaux stagnantes et évolution des consultations.</p></div>
      <div className="card"><div className="big-icon">📊</div><h3>Suivi statistique</h3><p>Mettre à jour régulièrement les indicateurs et comparer les périodes étudiées.</p></div>
      <div className="card"><div className="big-icon">🏥</div><h3>Sensibilisation</h3><p>Renforcer les actions d'information et de prévention dans les zones prioritaires.</p></div>
    </div>
    <div className="notice">Ces recommandations sont des pistes générales. Les recommandations finales du projet devront être justifiées par les résultats réellement obtenus.</div>
  </>;
}

function About() {
  return <>
    <SectionTitle title="À propos du projet" description="Présentation de Brigit+ Palu-Data et de sa démarche."/>
    <div className="card">
      <h3>Brigit+ Palu-Data</h3>
      <p>Brigit+ Palu-Data est un mini-projet de Data Science portant sur l'analyse de consultations liées au paludisme. Il vise à montrer comment les outils de traitement et d'analyse de données peuvent aider à mieux comprendre des phénomènes sanitaires.</p>
      <div className="section grid-two">
        <div className="green-box">
          <h3>Objectif général</h3>
          <p>Étudier les tendances des consultations, les variations entre quartiers et les facteurs associés aux tests positifs.</p>
        </div>
        <div className="green-box">
          <h3>Approche technique</h3>
          <p>Python, Pandas, visualisation, statistiques, SQLite et apprentissage automatique avec Scikit-learn.</p>
        </div>
      </div>
    </div>
    <div className="section card">
      <h3>Précaution méthodologique</h3>
      <p>Le jeu de données utilisé dans le cadre de cette démonstration est fictif et ne contient pas de dossiers médicaux réels. Les résultats ne doivent pas être interprétés comme des statistiques officielles ni comme un diagnostic médical.</p>
    </div>
  </>;
}

function Contact() {
  const [sent,setSent] = useState(false);
  return <>
    <SectionTitle title="Contact" description="Une question ou une remarque concernant le projet ?"/>
    <div className="grid-two">
      <div className="card">
        <h3>Informations du projet</h3>
        <p><b>Nom :</b> Brigit+ Palu-Data</p>
        <p><b>Domaine :</b> Data Science et santé publique</p>
        <p><b>Type :</b> Projet académique</p>
      </div>
      <div className="card">
        <h3>Envoyer un message</h3>
        <form onSubmit={e=>{e.preventDefault();setSent(true)}}>
          <input required placeholder="Votre nom" style={fieldStyle}/>
          <input required type="email" placeholder="Votre adresse e-mail" style={fieldStyle}/>
          <textarea required placeholder="Votre message" rows="5" style={fieldStyle}/>
          <button className="primary" type="submit">Envoyer</button>
        </form>
        {sent && <p style={{marginTop:12}}>Formulaire de démonstration : aucun message n'a été envoyé.</p>}
      </div>
    </div>
  </>;
}

const fieldStyle = {
  display:"block", width:"100%", padding:"12px", margin:"9px 0 17px",
  border:"1px solid #dce8de", borderRadius:"8px", background:"white",
  color:"#173b2a", fontFamily:"inherit", fontSize:"13px"
};

export default function App() {
  const [page,setPage] = useState("home");

  const content = {
    home: <Home go={setPage}/>,
    analysis: <Analysis/>,
    prediction: <Prediction/>,
    recommendations: <Recommendations/>,
    about: <About/>,
    contact: <Contact/>
  };

  return <div className="app">
    <style>{styles}</style>
    <header>
      <div className="logo">Brigit<span>+</span> Palu-Data</div>
      <nav>
        {pages.map(([id,label])=>
          <button key={id} className={page===id?"active":""} onClick={()=>setPage(id)}>
            {label}
          </button>
        )}
      </nav>
    </header>
    <main>{content[page]}</main>
    <footer>© 2026 Brigit+ Palu-Data · Projet académique de Data Science · Données fictives</footer>
  </div>;
}
