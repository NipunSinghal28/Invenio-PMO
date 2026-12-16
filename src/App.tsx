import { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Check, ExternalLink, FileBarChart, FolderKanban, LockKeyhole,
  ChevronDown, CircleDot, Clock3, Compass, Gauge, Layers3,
  Menu, ShieldCheck, Sparkles, Target, Users, X, Zap
} from 'lucide-react'
import './App.css'

const capabilities = [
  { icon: ShieldCheck, title: 'Project governance', text: 'Clear frameworks, decision paths and delivery standards that keep programmes aligned.' },
  { icon: Gauge, title: 'Performance & reporting', text: 'Turn project data into a reliable view of delivery health, progress and priorities.' },
  { icon: Users, title: 'Resource coordination', text: 'Bring capacity, demand and skills into focus to support effective planning.' },
  { icon: Target, title: 'Risk & issue management', text: 'Identify delivery risks early, make ownership visible and support timely action.' },
  { icon: BarChart3, title: 'Financial oversight', text: 'Track budgets, forecasts and project performance with greater transparency.' },
  { icon: Layers3, title: 'Delivery excellence', text: 'Create consistency across teams while helping each project move forward.' },
]

const reports = [
  {
    department: 'PMO',
    departmentName: 'Project Management Office',
    title: 'Project Performance Dashboard',
    description: 'A consolidated view of project performance, delivery progress and key programme indicators.',
    category: 'Project Performance',
    url: 'https://app.powerbi.com/links/_JsalqQxOe?ctid=e83d39e6-f19d-49ca-8261-07ae0659a01c&pbi_source=linkShare',
    icon: FolderKanban,
    accent: 'red',
  },
  {
    department: 'RMG',
    departmentName: 'Resource Management Group',
    title: 'Regular Utilization Dashboard Report',
    description: 'Explore resource utilization and workforce allocation through the regular utilization reporting view.',
    category: 'Resource Utilization',
    url: 'https://app.powerbi.com/links/lRXx384n6J?ctid=e83d39e6-f19d-49ca-8261-07ae0659a01c&pbi_source=linkShare',
    icon: BarChart3,
    accent: 'dark',
  },
]

const stages = [
  ['01', 'Discover', 'Understand outcomes, stakeholders and the value to be delivered.'],
  ['02', 'Plan', 'Establish scope, milestones, ownership and delivery approach.'],
  ['03', 'Execute', 'Coordinate teams, manage dependencies and maintain momentum.'],
  ['04', 'Monitor', 'Track performance, risks, finances and project health.'],
  ['05', 'Deliver', 'Confirm outcomes, capture learning and enable continuous improvement.'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(0)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="topline">
        <div className="container topline-inner">
          <span><span className="status-dot" /> Project delivery, made clearer.</span>
          <span className="topline-right">INVENIO · PROJECT MANAGEMENT OFFICE</span>
        </div>
      </div>

      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Invenio PMO home">
            <img src="/invenio-logo.png" alt="Invenio" />
            <span className="brand-divider" />
            <span className="brand-unit">PMO</span>
          </a>
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About PMO</a>
            <a href="#capabilities" onClick={closeMenu}>What we do</a>
            <a href="#lifecycle" onClick={closeMenu}>Our approach</a>
            <a href="#insights" onClick={closeMenu}>Insights</a>\n            <a href="#reports" onClick={closeMenu}>Report Centre</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Connect with us <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow light"><span /> PROJECT MANAGEMENT OFFICE</div>
              <h1>Turning project<br />complexity into <em>clarity.</em></h1>
              <p className="hero-lead">Bringing people, processes and performance together to help technology programmes move forward with confidence.</p>
              <div className="hero-actions">
                <a className="btn btn-red" href="#capabilities">Explore our PMO <ArrowUpRight size={17} /></a>
                <a className="text-link light-link" href="#about">Discover our approach <ArrowDownRight size={17} /></a>
              </div>
              <div className="hero-note"><span className="note-line" /> GOVERNANCE <b>·</b> VISIBILITY <b>·</b> DELIVERY</div>
            </div>
            <div className="hero-visual">
              <div className="hero-image" />
              <div className="image-shade" />
              <div className="hero-image-label"><span className="label-icon"><Compass size={18} /></span><span><b>One view. Shared direction.</b><small>Connected project delivery</small></span></div>
              <div className="floating-card">
                <div className="float-top"><span>DELIVERY PULSE</span><span className="pulse"><i /> DEMO</span></div>
                <div className="float-number">In sync<span>↗</span></div>
                <div className="float-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                <small>Illustrative PMO snapshot</small>
              </div>
              <div className="hero-index">01 <span>/</span> 05</div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>BUILT AROUND BETTER DELIVERY</span>
            <span className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></span>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-inner">
            <p>SUPPORTING THE DELIVERY OF</p>
            <div><span className="trust-mark">SAP</span> TRANSFORMATION</div>
            <div><span className="trust-mark"><Layers3 size={20} /></span> COMPLEX PROGRAMMES</div>
            <div><span className="trust-mark"><Zap size={20} /></span> BUSINESS CHANGE</div>
            <div><span className="trust-mark"><BarChart3 size={20} /></span> DATA-LED DECISIONS</div>
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="container intro-grid">
            <div>
              <div className="eyebrow"><span /> THE PMO DIFFERENCE</div>
              <h2>Good delivery doesn't<br />happen <em>by chance.</em></h2>
            </div>
            <div className="intro-text">
              <p className="large-copy">It takes shared visibility, thoughtful planning and the right conversations at the right time.</p>
              <p>Our PMO concept brings a connected view of projects, resources, risks and outcomes — helping teams make informed decisions and stay focused on what matters.</p>
              <a className="text-link dark-link" href="#lifecycle">How we work <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <div className="container stat-grid">
            <div className="stat-card stat-feature"><span className="stat-kicker">THE PMO PROMISE</span><Sparkles size={24} /><h3>Clarity at<br />every stage.</h3><p>A shared foundation for confident delivery.</p></div>
            <div className="stat-card"><span className="stat-number">360°</span><span className="stat-title">Delivery visibility</span><p>Connect the signals that shape project outcomes.</p></div>
            <div className="stat-card"><span className="stat-number">01</span><span className="stat-title">Shared source of truth</span><p>Bring teams together around consistent information.</p></div>
            <div className="stat-card"><span className="stat-number">∞</span><span className="stat-title">Continuous improvement</span><p>Learn, adapt and strengthen delivery over time.</p></div>
          </div>
          <p className="container demo-disclaimer">Concept demonstration · Statements and metrics on this page are illustrative, not actual company performance data.</p>
        </section>

        <section className="capabilities section-pad" id="capabilities">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow"><span /> HOW WE ENABLE DELIVERY</div><h2>One PMO. <em>Connected capabilities.</em></h2></div>
              <p>Practical support across the project lifecycle — designed to create consistency without slowing teams down.</p>
            </div>
            <div className="capability-grid">
              {capabilities.map((item, index) => {
                const Icon = item.icon
                return <article className="capability-card" key={item.title}>
                  <div className="cap-top"><span>0{index + 1}</span><Icon size={23} strokeWidth={1.7} /></div>
                  <h3>{item.title}</h3><p>{item.text}</p>
                  <a href="#contact" aria-label={`Learn more about ${item.title}`}><ArrowUpRight size={18} /></a>
                </article>
              })}
            </div>
          </div>
        </section>

        <section className="lifecycle section-pad" id="lifecycle">
          <div className="container lifecycle-layout">
            <div className="lifecycle-heading">
              <div className="eyebrow light"><span /> A CLEARER WAY FORWARD</div>
              <h2>From first<br />conversation to<br /><em>lasting impact.</em></h2>
              <p>A structured approach helps teams understand where they are, what comes next and how success will be measured.</p>
              <a className="btn btn-outline" href="#contact">Talk to the PMO <ArrowUpRight size={17} /></a>
            </div>
            <div className="stage-list">
              {stages.map(([num, title, desc], index) => <div className="stage" key={num}>
                <span className="stage-num">{num}</span><div className="stage-copy"><h3>{title}</h3><p>{desc}</p></div>
                <span className="stage-arrow">{index === 4 ? <Check size={18} /> : <ArrowUpRight size={18} />}</span>
              </div>)}
            </div>
          </div>
        </section>

        <section className="insights section-pad" id="insights">
          <div className="container">
            <div className="section-heading insights-heading">
              <div><div className="eyebrow"><span /> INSIGHT IN ACTION</div><h2>Better decisions start<br />with <em>better visibility.</em></h2></div>
              <a className="text-link dark-link" href="#contact">Explore PMO insights <ArrowUpRight size={17} /></a>
            </div>
            <div className="insight-grid">
              <article className="insight-card insight-main">
                <div className="insight-photo photo-one" />
                <div className="insight-meta"><span>PROJECT INTELLIGENCE</span><span>01 / 03</span></div>
                <h3>See the whole picture.<br />Act on what matters.</h3>
                <p>Bring delivery signals into focus with meaningful reporting and a shared view of project health.</p>
                <a href="#contact">Discover the idea <ArrowUpRight size={17} /></a>
              </article>
              <article className="insight-card">
                <div className="insight-photo photo-two" />
                <div className="insight-meta"><span>GOVERNANCE</span><span>02 / 03</span></div>
                <h3>Good governance<br />creates momentum.</h3>
                <p>Make accountability and decision-making part of the delivery rhythm.</p>
                <a href="#contact">Discover the idea <ArrowUpRight size={17} /></a>
              </article>
              <article className="insight-card">
                <div className="insight-photo photo-three" />
                <div className="insight-meta"><span>PEOPLE & DELIVERY</span><span>03 / 03</span></div>
                <h3>Aligned teams.<br />Stronger outcomes.</h3>
                <p>Connect the right people, priorities and plans across the programme.</p>
                <a href="#contact">Discover the idea <ArrowUpRight size={17} /></a>
              </article>
            </div>
          </div>
        </section>

        <section className="reports-section section-pad" id="reports">
          <div className="container">
            <div className="section-heading reports-heading">
              <div>
                <div className="eyebrow"><span /> DELIVERY INTELLIGENCE</div>
                <h2>One place for your<br /><em>Power BI reports.</em></h2>
              </div>
              <p>Access department-wise reporting through a simple, organised report directory. Select a report to open it securely in Power BI.</p>
            </div>

            <div className="reports-intro">
              <div className="reports-intro-icon"><FileBarChart size={22} /></div>
              <div>
                <strong>Explore the Report Centre</strong>
                <span>Choose a department and open the relevant dashboard in Power BI.</span>
              </div>
              <span className="reports-secure"><LockKeyhole size={14} /> Power BI access required</span>
            </div>

            <div className="department-grid">
              {reports.map((report) => {
                const Icon = report.icon
                return (
                  <article className={`department-card department-${report.accent}`} key={report.department}>
                    <div className="department-top">
                      <span className="department-code">{report.department}</span>
                      <span className="department-icon"><Icon size={21} /></span>
                    </div>
                    <div className="department-label">DEPARTMENT</div>
                    <h3>{report.departmentName}</h3>
                    <div className="report-card">
                      <div className="report-card-meta"><span>AVAILABLE REPORT</span><span className="report-status"><i /> LINK ACTIVE</span></div>
                      <h4>{report.title}</h4>
                      <p>{report.description}</p>
                      <div className="report-card-bottom">
                        <span className="report-category">{report.category}</span>
                        <a href={report.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${report.title} in Power BI`}>
                          Open Report <ExternalLink size={15} />
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
            <p className="reports-footnote"><LockKeyhole size={13} /> Reports open in Power BI. You must sign in with an authorised account and have the required report permissions and licence.</p>
          </div>
        </section>

        <section className="faq-section">
          <div className="container faq-layout">
            <div><div className="eyebrow"><span /> A FEW QUICK ANSWERS</div><h2>What does a<br /><em>PMO bring?</em></h2><p>More than project administration. A strong PMO helps create the conditions for better delivery.</p></div>
            <div className="faq-list">
              {[
                ['What is the role of a PMO?', 'A Project Management Office provides structure, visibility and support across projects or programmes. Its exact responsibilities depend on the organisation and delivery model.'],
                ['How does a PMO support SAP programmes?', 'It can coordinate plans, milestones, dependencies, resources, risks, financial tracking and reporting across complex SAP delivery workstreams.'],
                ['Is this a live project dashboard?', 'No. This is a homepage concept for demonstration. The metrics and dashboard-style elements are illustrative placeholders, not connected to company systems.'],
              ].map(([q, a], i) => <div className={`faq-item ${activeFaq === i ? 'active' : ''}`} key={q}>
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)}><span>{q}</span><ChevronDown size={19} /></button>
                {activeFaq === i && <p>{a}</p>}
              </div>)}
            </div>
          </div>
        </section>

        <section className="contact-cta" id="contact">
          <div className="container cta-inner">
            <div className="eyebrow light"><span /> LET'S MOVE DELIVERY FORWARD</div>
            <h2>Make every project<br />move with <em>purpose.</em></h2>
            <p>Better visibility. Stronger alignment. More confident delivery.</p>
            <a className="btn btn-red" href="mailto:info@invenio.com?subject=PMO%20Homepage%20Concept">Start a conversation <ArrowUpRight size={17} /></a>
            <div className="cta-orbit orbit-one" /><div className="cta-orbit orbit-two" />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand"><img src="/invenio-logo.png" alt="Invenio" /><p>Project Management Office</p><span>Clarity that moves delivery forward.</span></div>
          <div className="footer-links"><b>EXPLORE</b><a href="#about">About PMO</a><a href="#capabilities">What we do</a><a href="#lifecycle">Our approach</a><a href="#insights">Insights</a><a href="#reports">Power BI Report Centre</a></div>
          <div className="footer-links"><b>QUICK LINKS</b><a href="#home">Back to top ↑</a><a href="#contact">Contact</a><a href="#capabilities">Capabilities</a></div>
          <div className="footer-note"><span className="footer-mark">PMO<span>.</span></span><p>A concept homepage for internal demonstration. Content, figures and visuals are illustrative.</p></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Invenio · PMO Concept</span><span>DESIGNED FOR CLARITY <CircleDot size={10} /></span></div>
      </footer>
    </div>
  )
}

export default App
