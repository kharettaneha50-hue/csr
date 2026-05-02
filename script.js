/* ===== Crime Scene Reconstruction Hub — Main JS ===== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Particles ---------- */
    const particlesEl = document.getElementById('particles');
    if (particlesEl) {
        for (let i = 0; i < 30; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            const size = Math.random() * 6 + 2;
            p.style.width = size + 'px';
            p.style.height = size + 'px';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = Math.random() * 100 + '%';
            p.style.animationDelay = (Math.random() * 8) + 's';
            p.style.animationDuration = (6 + Math.random() * 6) + 's';
            particlesEl.appendChild(p);
        }
    }

    /* ---------- Hamburger ---------- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    /* ---------- Active nav on scroll ---------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');
    function updateActiveNav() {
        const scrollY = window.scrollY + 120;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinkEls.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.nav-link[href="#${id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    /* ---------- Counter animation ---------- */
    const counters = document.querySelectorAll('.stat-number');
    let counterDone = false;
    function animateCounters() {
        if (counterDone) return;
        const trigger = window.innerHeight * 0.85;
        counters.forEach(c => {
            if (c.getBoundingClientRect().top < trigger) {
                counterDone = true;
                const target = +c.dataset.target;
                const duration = 2000;
                const start = performance.now();
                function tick(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const ease = 1 - Math.pow(1 - progress, 3);
                    c.textContent = Math.floor(ease * target).toLocaleString();
                    if (progress < 1) requestAnimationFrame(tick);
                    else c.textContent = target.toLocaleString();
                }
                requestAnimationFrame(tick);
            }
        });
    }
    window.addEventListener('scroll', animateCounters);
    animateCounters();

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('.evidence-card, .section-header');
    const timelineItems = document.querySelectorAll('.timeline-item');
    function revealOnScroll() {
        const trigger = window.innerHeight * 0.88;
        revealEls.forEach(el => {
            if (el.getBoundingClientRect().top < trigger && !el.classList.contains('visible')) {
                el.classList.add('reveal', 'visible');
            }
        });
        timelineItems.forEach(item => {
            if (item.getBoundingClientRect().top < trigger) {
                item.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    /* ---------- Crime Scene Form ---------- */
    const crimeForm = document.getElementById('crimeForm');
    const submittedReports = document.getElementById('submittedReports');
    const reportsList = document.getElementById('reportsList');
    const reports = [];

    crimeForm.addEventListener('submit', e => {
        e.preventDefault();
        const data = {
            caseId: document.getElementById('caseId').value.trim(),
            date: document.getElementById('caseDate').value,
            location: document.getElementById('location').value.trim(),
            crimeType: document.getElementById('crimeType').value,
            officer: document.getElementById('officer').value.trim(),
            victims: document.getElementById('victims').value,
            description: document.getElementById('description').value.trim(),
            evidenceNotes: document.getElementById('evidenceNotes').value.trim()
        };
        reports.unshift(data);
        renderReports();
        crimeForm.reset();
        showToast('Report submitted successfully!');
    });

    function renderReports() {
        submittedReports.style.display = 'block';
        reportsList.innerHTML = '';
        reports.forEach(r => {
            const card = document.createElement('div');
            card.className = 'report-card';
            card.innerHTML = `
                <div class="report-info">
                    <h4>${r.caseId} — ${r.crimeType}</h4>
                    <p>${r.location} &bull; ${new Date(r.date).toLocaleString()} &bull; Investigator: ${r.officer}</p>
                </div>
                <span class="report-badge">${r.crimeType}</span>
            `;
            reportsList.appendChild(card);
        });
    }

    /* ---------- Toast ---------- */
    function showToast(msg) {
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            Object.assign(toast.style, {
                position: 'fixed', bottom: '32px', left: '50%', transform: 'translateX(-50%) translateY(80px)',
                padding: '14px 28px', borderRadius: '12px', background: 'linear-gradient(135deg,#e63946,#ff6b6b)',
                color: '#fff', fontWeight: '600', fontSize: '.95rem', zIndex: '9999',
                boxShadow: '0 8px 32px rgba(230,57,70,0.4)', transition: 'transform .4s ease, opacity .4s ease',
                opacity: '0', fontFamily: 'Inter, sans-serif'
            });
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(-50%) translateY(0)';
            toast.style.opacity = '1';
        });
        setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(80px)';
            toast.style.opacity = '0';
        }, 3000);
    }

    /* ---------- Evidence filter ---------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const evidenceCards = document.querySelectorAll('.evidence-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            evidenceCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'none';
                    card.offsetHeight; // reflow
                    card.style.animation = 'fadeInUp .5s ease-out forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ---------- Quiz ---------- */
    const quizData = [
        { q: 'What is the first step when arriving at a crime scene?', opts: ['Collect evidence', 'Interview witnesses', 'Secure and cordon off the area', 'Take photographs'], answer: 2 },
        { q: 'Which database is commonly used for fingerprint identification?', opts: ['CODIS', 'AFIS', 'NIBIN', 'ViCAP'], answer: 1 },
        { q: 'Locard\'s Exchange Principle states that:', opts: ['Evidence must be sealed in paper bags', 'Every contact leaves a trace', 'DNA is the most reliable evidence', 'Crime scenes must be revisited'], answer: 1 },
        { q: 'Blood spatter analysis helps determine:', opts: ['Victim identity', 'Time of death only', 'Position, movement, and type of force used', 'Suspect fingerprints'], answer: 2 },
        { q: 'Chain of custody refers to:', opts: ['The hierarchy of police officers', 'Linking crimes together', 'Documenting who handled evidence and when', 'Sequence of crimes by a serial offender'], answer: 2 },
        { q: 'Which evidence type is considered "transient" at a crime scene?', opts: ['Bullet casings', 'Odours and temperature', 'Blood stains', 'Fingerprints'], answer: 1 },
        { q: 'CODIS is a national database used for:', opts: ['Firearm identification', 'DNA profiles', 'Vehicle registration', 'Drug analysis'], answer: 1 },
        { q: 'What tool is used to visualise latent fingerprints on non-porous surfaces?', opts: ['Luminol', 'Superglue fuming (cyanoacrylate)', 'Phenolphthalein', 'Kastle-Meyer reagent'], answer: 1 },
        { q: 'Rigor mortis typically begins within how many hours after death?', opts: ['1 hour', '2–4 hours', '8–12 hours', '24 hours'], answer: 1 },
        { q: 'Which type of evidence includes fibres, hair, and paint chips?', opts: ['Documentary evidence', 'Biological evidence', 'Trace evidence', 'Digital evidence'], answer: 2 }
    ];

    let currentQ = 0, score = 0, answered = false;
    const startBtn = document.getElementById('startQuizBtn');
    const nextBtn = document.getElementById('nextQuizBtn');
    const retryBtn = document.getElementById('retryQuizBtn');

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    retryBtn.addEventListener('click', startQuiz);

    function startQuiz() {
        currentQ = 0; score = 0; answered = false;
        document.getElementById('quizStart').style.display = 'none';
        document.getElementById('quizResult').style.display = 'none';
        document.getElementById('quizQuestion').style.display = 'block';
        loadQuestion();
    }

    function loadQuestion() {
        answered = false;
        nextBtn.disabled = true;
        const data = quizData[currentQ];
        document.getElementById('quizCounter').textContent = `Question ${currentQ + 1} / ${quizData.length}`;
        document.getElementById('quizProgressBar').style.width = ((currentQ) / quizData.length * 100) + '%';
        document.getElementById('quizQ').textContent = data.q;
        const optsContainer = document.getElementById('quizOptions');
        optsContainer.innerHTML = '';
        data.opts.forEach((opt, i) => {
            const div = document.createElement('div');
            div.className = 'quiz-opt';
            div.textContent = opt;
            div.addEventListener('click', () => selectAnswer(i, div));
            optsContainer.appendChild(div);
        });
    }

    function selectAnswer(index, el) {
        if (answered) return;
        answered = true;
        const correct = quizData[currentQ].answer;
        const allOpts = document.querySelectorAll('.quiz-opt');
        allOpts.forEach(o => o.classList.add('disabled'));
        if (index === correct) {
            el.classList.add('correct');
            score++;
        } else {
            el.classList.add('wrong');
            allOpts[correct].classList.add('correct');
        }
        nextBtn.disabled = false;
    }

    function nextQuestion() {
        currentQ++;
        if (currentQ >= quizData.length) {
            showResult();
        } else {
            loadQuestion();
        }
    }

    function showResult() {
        document.getElementById('quizQuestion').style.display = 'none';
        document.getElementById('quizResult').style.display = 'flex';
        const pct = Math.round((score / quizData.length) * 100);
        document.getElementById('resultPct').textContent = pct + '%';
        document.getElementById('resultDetail').textContent = `You scored ${score} out of ${quizData.length} questions.`;

        // Arc animation
        const circumference = 2 * Math.PI * 54; // ~339.29
        const offset = circumference - (pct / 100) * circumference;
        const arc = document.getElementById('resultArc');
        arc.style.strokeDashoffset = circumference;
        setTimeout(() => { arc.style.strokeDashoffset = offset; }, 100);

        if (pct >= 80) {
            document.getElementById('resultMsg').textContent = '🏆 Outstanding!';
        } else if (pct >= 50) {
            document.getElementById('resultMsg').textContent = '👍 Good effort!';
        } else {
            document.getElementById('resultMsg').textContent = '📚 Keep studying!';
        }
    }

    /* ---------- Smooth navbar bg on scroll ---------- */
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 60) {
            nav.style.background = 'rgba(10,10,15,0.92)';
        } else {
            nav.style.background = 'rgba(10,10,15,0.75)';
        }
    });
});
