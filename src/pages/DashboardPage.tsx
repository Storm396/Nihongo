export default function DashboardPage({ setActive }: { setActive: (page: string) => void }) {
  return (
    <>
            <section className="welcome">
            <div>
              <div className="eyebrow"><span /> YOUR PERSONAL LEARNING SPACE</div>
              <h2>おかえりなさい。</h2>
              <p>Welcome back. Every small step brings you closer to fluency.</p>
            </div>
            <div className="welcome-kanji" aria-hidden="true">日本語</div>
          </section>

          <section className="stats">
            <div className="stat-card">
              <span className="stat-label">CURRENT STREAK</span>
              <div className="stat-value">0 <span>days</span></div>
              <small>Start your first learning streak</small>
            </div>
            <div className="stat-card">
              <span className="stat-label">WORDS LEARNED</span>
              <div className="stat-value">0</div>
              <small>Your vocabulary will grow here</small>
            </div>
            <div className="stat-card">
              <span className="stat-label">TOTAL STUDY TIME</span>
              <div className="stat-value">0 <span>hrs</span></div>
              <small>Your learning time starts now</small>
            </div>
          </section>

          <section className="dashboard-grid">
            <div className="panel daily-panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">YOUR ROUTINE</span>
                  <h3>Daily learning</h3>
                </div>
                <span className="today-tag">TODAY</span>
              </div>

              <p className="panel-description">
                Build a consistent habit, one lesson at a time.
              </p>

              <div className="progress-row">
                <span>Daily goal</span>
                <strong>0 / 20 min</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" />
              </div>

              <div className="daily-tasks">
                <div><span className="task-symbol">あ</span><span>Practice kana</span><small>5 min</small></div>
                <div><span className="task-symbol">文</span><span>Learn vocabulary</span><small>10 min</small></div>
                <div><span className="task-symbol">漢</span><span>Review kanji</span><small>5 min</small></div>
              </div>

              <button className="primary-button" onClick={() => setActive('Kana')}>
                Start learning <span>↗</span>
              </button>
            </div>

            <div className="panel quote-panel">
              <span className="eyebrow">A LITTLE INSPIRATION</span>
              <div className="quote-kanji">継続</div>
              <h3>Consistency<br />over perfection.</h3>
              <p>Small efforts, repeated every day, create remarkable progress.</p>
              <div className="quote-footer">YOUR JOURNEY · YOUR PACE</div>
            </div>
          </section>

          <section className="lessons-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">EXPLORE & DISCOVER</span>
                <h3>Your learning path</h3>
              </div>
              <span className="section-note">CHOOSE WHERE TO BEGIN ↘</span>
            </div>

            <div className="learning-cards">
              <button className="learning-card" onClick={() => setActive('Kana')}>
                <span className="lesson-character">あ</span>
                <span className="lesson-level">01 · FOUNDATIONS</span>
                <strong>Kana</strong>
                <small>Master Hiragana and Katakana.</small>
                <span className="card-arrow">↗</span>
              </button>

              <button className="learning-card" onClick={() => setActive('Vocabulary')}>
                <span className="lesson-character">言</span>
                <span className="lesson-level">02 · WORDS</span>
                <strong>Vocabulary</strong>
                <small>Build your everyday Japanese.</small>
                <span className="card-arrow">↗</span>
              </button>

              <button className="learning-card" onClick={() => setActive('Kanji')}>
                <span className="lesson-character">漢</span>
                <span className="lesson-level">03 · CHARACTERS</span>
                <strong>Kanji</strong>
                <small>Discover meanings and readings.</small>
                <span className="card-arrow">↗</span>
              </button>

              <button className="learning-card" onClick={() => setActive('Grammar')}>
                <span className="lesson-character">文</span>
                <span className="lesson-level">04 · STRUCTURE</span>
                <strong>Grammar</strong>
                <small>Understand how Japanese works.</small>
                <span className="card-arrow">↗</span>
              </button>
            </div>
          </section>

          <footer className="footer">
            <span>日本語 · NIHONGO</span>
            <span>LEARN AT YOUR OWN PACE.</span>
          </footer>
    </>
  )
}