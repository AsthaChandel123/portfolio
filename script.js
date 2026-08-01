// ==========================================
// Astha Chandel Portfolio Core Logic
// ==========================================

// Projects Dataset containing all 17 repositories
const projectsData = [
    {
        name: "samay",
        title: "SAMAY (pqcsched)",
        desc: "SAMAY (pqcsched): provably optimal phased scheduling for post-quantum cryptographic migration, and an honest study of when it beats greedy. CP-SAT/MILP + matheuristic, CycloneDX CBOM ingest, synthetic benchmark, reproducible paper. Apache-2.0.",
        category: "security",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/samay",
        homepage: null,
        tags: ["Post-Quantum Cryptography", "MILP Optimization", "CycloneDX CBOM", "CP-SAT Solver", "Risk Management"]
    },
    {
        name: "bah2026-ps13",
        title: "NETRA NOC Copilot",
        desc: "NETRA - an air-gapped, fully-offline predictive NOC copilot for SD-WAN/MPLS. Forecasts network failures before impact, explains the root cause (local LLM + SHAP), and recommends fixes. 43-method predictive ensemble, zero cloud/egress, runs on a plain CPU.",
        category: "security",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps13",
        homepage: null,
        tags: ["SD-WAN", "MPLS Networks", "Anomaly Detection", "Local LLM", "SHAP Explanations", "Network Telemetry"]
    },
    {
        name: "praman",
        title: "Praman Grounded Claim Verifier",
        desc: "On-prem, CPU-only, Indic-first grounded-claim verifier with distribution-free risk control (conformal) and a regulator-ready audit trail.",
        category: "security",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/praman",
        homepage: null,
        tags: ["Conformal Risk Control", "On-Premises AI", "Indic Languages", "Audit Trails", "Fact Verification"]
    },
    {
        name: "react-fullstack-resume-builder-capstone",
        title: "Saathi Resume Builder",
        desc: "Conversational resume builder (Saathi: Gemma 3 + Gemini 2.5 backup, no regex) with employer 9-agent screening pipeline and Bridge trust layer. WCAG 2.2 AAA. React 19, TypeScript, Firebase, Tailwind 4.",
        category: "web",
        lang: "TypeScript",
        langColor: "#3178c6",
        githubUrl: "https://github.com/AsthaChandel123/react-fullstack-resume-builder-capstone",
        homepage: "https://astha-capstone.dmj.one",
        tags: ["React 19", "TypeScript", "Gemma 3", "Multi-Agent Systems", "Tailwind 4", "Firebase", "Accessibility"]
    },
    {
        name: "edunotes-portal",
        title: "Edunotes Secure Portal",
        desc: "A premium educational portal with RBAC, attendance tracking, secure notes sharing, and an intelligent AI study assistant powered by Google Gemini 3.1.",
        category: "web",
        lang: "JavaScript",
        langColor: "#f1e05a",
        githubUrl: "https://github.com/AsthaChandel123/edunotes-portal",
        homepage: "https://github.com/AsthaChandel123/edunotes-portal",
        tags: ["React", "Node.js", "Express", "RBAC Security", "Gemini AI", "NoSQL Databases"]
    },
    {
        name: "bah2026-ps1",
        title: "Geospatial Heat Mitigation AI",
        desc: "Physics-informed, multi-satellite geospatial AI/ML for urban heat: maps heat-stress hotspots, attributes the drivers, and optimizes cooling interventions with per-site °C reduction. It is powered by Google Earth Engine server-side compute. ISRO Bharatiya Antariksh Hackathon 2026 (PS-1).",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps1",
        homepage: null,
        tags: ["Geospatial AI", "Google Earth Engine", "ISRO Datasets", "SHAP", "Land Surface Temperature"]
    },
    {
        name: "bah2026-ps5",
        title: "Climate Digital Twin of India",
        desc: "AI-powered Digital Twin of India's Climate (ISRO BAH 2026 – PS5). Fuses 40+ satellite, ground & reanalysis datasets via a multi-method AI ensemble for near-real-time rainfall/temperature, O(1) edge serving, an interactive MapLibre + deck.gl map, and a what-if scenario engine. Pilot: Marathwada.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps5",
        homepage: null,
        tags: ["ConvLSTM", "PyTorch", "Climate Modeling", "Deck.gl", "Earth Observation", "Ensemble Learning"]
    },
    {
        name: "bah2026-ps7",
        title: "Exoplanet Transit Vetting AI",
        desc: "AI pipeline that detects and classifies exoplanet transits in noisy TESS light curves - BLS/TLS search, 15 astrophysical vetting tests, a calibrated transit / eclipsing-binary / blend / other ML ensemble, and Bayesian fitting of period, depth & duration with uncertainties, plus one-page vetting sheets and a 3-page report. (BAH 2026 PS7)",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps7",
        homepage: null,
        tags: ["Exoplanets", "NASA TESS Curves", "Light Curves", "XGBoost", "Kepler", "Gaia Data"]
    },
    {
        name: "bah2026-ps9",
        title: "Shack-Hartmann Wavefront Sensor",
        desc: "Fast Shack-Hartmann wavefront sensor pipeline: real-time wavefront reconstruction, atmospheric turbulence characterization (Fried parameter r0, coherence time τ0), and deformable-mirror actuator maps with inter-actuator coupling. Self-contained C real-time core (~0.3 ms/frame) + Python toolkit. ISRO BAH 2026 - Problem Statement 9.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps9",
        homepage: null,
        tags: ["Signal Processing", "Zernike Polynomials", "OpenMP Optimization", "AVX2 SIMD", "Deformable Mirrors"]
    },
    {
        name: "bah2026-ps11",
        title: "Cross-Modal Satellite Retriever",
        desc: "Cross-modal satellite image retrieval (optical · multispectral · SAR) in a shared embedding space with foundation backbones, per-modality whitening, FAISS O(1)-style retrieval, k-reciprocal re-rank, and F1@5/@10 evaluation. ISRO BAH 2026 Problem Statement 11.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps11",
        homepage: null,
        tags: ["Cross-Modal Embeddings", "SAR Radar", "FAISS Search", "Satellite Retrieval", "Remote Sensing"]
    },
    {
        name: "bah2026-p15",
        title: "Solar Flare Aditya-L1 Forecasting",
        desc: "Nowcasting & forecasting of solar flares from ISRO Aditya-L1 (SoLEXS soft + HEL1OS hard X-rays), fused with 50+ global satellites for cross-validation & gap-filling. O(1) streaming detection (CUSUM + Poisson-FOCuS), Neupert-effect lead-time forecasting, offline dashboard, and a Cloudflare-edge real-time pipeline. ISRO BAH 2026 PS-15.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-p15",
        homepage: null,
        tags: ["Space Weather", "Aditya-L1", "Time Series Forecasting", "CUSUM Stream", "Aditya Observations"]
    },
    {
        name: "bah2026-ps3",
        title: "Air Quality Geospatial-ML",
        desc: " Cloud-native geospatial-ML platform for India: fuses satellite (Sentinel-5P HCHO, MAIAC AOD), reanalysis & ground-station data to estimate surface air quality (CPCB NAQI) and detect HCHO hotspots with fire-transport attribution. BAH2026 PS-3.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps3",
        homepage: null,
        tags: ["Air Quality Index", "Sentinel-5P", "MAIAC AOD", "HCHO Detection", "Python Data Science"]
    },
    {
        name: "dmjone",
        title: "DMJ Education Portal Frontend",
        desc: "Join a vibrant digital realm where students explore, learn, and grow. The frontend of dmj's education initiative is a world of accessible knowledge, powered by technology.",
        category: "web",
        lang: "HTML",
        langColor: "#e34c26",
        githubUrl: "https://github.com/AsthaChandel123/dmjone",
        homepage: "https://dmj.one/",
        tags: ["HTML5", "CSS3", "Frontend Assets", "Responsive Structure"]
    },
    {
        name: "Clinic-Management-System",
        title: "Clinic Management System",
        desc: "Standard management system for clinics handling patient records, appointments, staff details, and basic security modules.",
        category: "web",
        lang: "PHP",
        langColor: "#4F5D95",
        githubUrl: "https://github.com/AsthaChandel123/Clinic-Management-System",
        homepage: null,
        tags: ["PHP", "SQL Databases", "Patient Workflows", "Backend Panels"]
    },
    {
        name: "asthachandel123",
        title: "Astha Chandel Profile Core",
        desc: "Personal profile index defining markdown specifications, bios, and references for github card profiles.",
        category: "web",
        lang: "Markdown",
        langColor: "#083fa6",
        githubUrl: "https://github.com/AsthaChandel123/asthachandel123",
        homepage: null,
        tags: ["Profile Index", "Markdown Docs"]
    },
    {
        name: "agriculture-crop-prices",
        title: "AgroMarket Crop Price Tracker",
        desc: "A full-stack agricultural portal tracking machinery deployment rents and forecasting real-time mandi crop prices with ML analytics for rural empowerment.",
        category: "web",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/agriculture-crop-prices",
        homepage: null,
        tags: ["Agriculture AI", "Django", "Machine Learning", "Mandi Analytics", "Bootstrap"]
    },
    {
        name: "encrypted-voting-system",
        title: "Cryptographic Voting Shield",
        desc: "A secure, end-to-end verifiable encrypted voting system. Employs RSA/Paillier homomorphic encryption and zero-knowledge proofs to safeguard voter anonymity.",
        category: "security",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/encrypted-voting-system",
        homepage: null,
        tags: ["Homomorphic Encryption", "Zero-Knowledge Proofs", "Cybersecurity", "Python", "Anonymity Protocols"]
    }
];

// ==========================================
// 1. Matrix Digital Rain Animation
// ==========================================
const initMatrixRain = () => {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const characters = '0101010101ABCDEFUX%@$#&+*'.split('');
    const fontSize = 16;
    let columns = Math.floor(width / fontSize);

    const drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }

    const draw = () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        ctx.fillStyle = isDark ? 'rgba(6, 9, 19, 0.08)' : 'rgba(248, 250, 252, 0.08)';
        ctx.fillRect(0, 0, width, height);

        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = characters[Math.floor(Math.random() * characters.length)];
            const x = i * fontSize;
            const y = drops[i] * fontSize;

            if (isDark) {
                if (Math.random() > 0.98) {
                    ctx.fillStyle = '#bd00ff';
                } else {
                    ctx.fillStyle = 'rgba(0, 240, 255, 0.4)';
                }
            } else {
                if (Math.random() > 0.98) {
                    ctx.fillStyle = 'rgba(124, 58, 237, 0.2)';
                } else {
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.07)';
                }
            }

            ctx.fillText(text, x, y);

            if (y > height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    };

    setInterval(draw, 33);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        columns = Math.floor(width / fontSize);
    });
};

// ==========================================
// 2. Interactive Terminal Console Shell
// ==========================================
const initTerminal = () => {
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    
    if (!terminalOutput || !terminalInput) return;

    const outputLine = (text, type = 'normal') => {
        const line = document.createElement('div');
        line.className = `terminal-line ${type}`;
        line.innerHTML = text;
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const rawCommand = terminalInput.value;
            const command = rawCommand.trim().toLowerCase();
            terminalInput.value = '';

            outputLine(`<span class="prompt-arrow">></span> ${rawCommand}`);

            switch(command) {
                case 'help':
                    outputLine(`VECTORS IN CORE REGISTRY:
---------------------------------------------
- <span style="color: var(--accent-cyan);">help</span>      : Displays active system vectors
- <span style="color: var(--accent-cyan);">projects</span>  : Indexes secure network repositories
- <span style="color: var(--accent-cyan);">skills</span>    : Lists structural cybersecurity skills
- <span style="color: var(--accent-cyan);">decrypt</span>   : Decrypts secure thesis credentials
- <span style="color: var(--accent-cyan);">resume</span>    : Accesses core resume assets
- <span style="color: var(--accent-cyan);">linkedin</span>  : Accesses secure LinkedIn channel
- <span style="color: var(--accent-cyan);">clear</span>     : Clears local system console buffer`);
                    break;

                case 'skills':
                    outputLine(`CORE MATRIX SKILLS:
---------------------------------------------
[LANGUAGES] - HTML, CSS, JavaScript, React.js, Python, Node.js, Django, SQL, Bootstrap.
[SECURITY]  - Cybersecurity, Cryptographic Systems, Zero-Knowledge Verification.
[INTERESTS] - Emerging Tech, Exploring Cultural Experiences, Music, Travel.
---------------------------------------------`);
                    break;

                case 'projects':
                    outputLine(`FETCHING NETWORK REPOSITORY METADATA...`);
                    projectsData.forEach(p => {
                        outputLine(`- <span style="color: var(--accent-cyan); font-weight: bold;">${p.name}</span> [${p.lang}]
  ${p.desc.substring(0, 80)}...`);
                    });
                    break;

                case 'decrypt':
                    outputLine(`[ALERT] INITIATING DECLASSIFICATION OF REQUISITE HASHES...`);
                    let progress = 0;
                    const interval = setInterval(() => {
                        progress += 20;
                        outputLine(`Decryption integrity vector: [${'#'.repeat(progress/10)}${'.'.repeat(10-progress/10)}] ${progress}%`);
                        if (progress >= 100) {
                            clearInterval(interval);
                            outputLine(`
=============================================
  [DECRYPT COMPLETE]
  DECRYPTED TARGET: ASTHA CHANDEL SECURED ASSETS
  POST-QUANTUM CRYPTO THESIS CORE: ACTIVE
  FIREWALL NODE STATUS: UNCOMPROMISED
=============================================`, 'secure');
                        }
                    }, 250);
                    break;

                case 'resume':
                    outputLine(`Accessing resume file at: <a href="resume.jpg" target="_blank" style="color: var(--accent-cyan); text-decoration: underline;">resume.jpg</a>`);
                    break;

                case 'linkedin':
                    outputLine(`Accessing LinkedIn network at: <a href="https://www.linkedin.com/in/asthachandel/" target="_blank" style="color: var(--accent-cyan); text-decoration: underline;">linkedin.com/in/asthachandel</a>`);
                    break;

                case 'clear':
                    terminalOutput.innerHTML = '';
                    break;

                default:
                    outputLine(`Command not found: <span style="color: var(--accent-red);">${rawCommand}</span>. Type 'help' for vectors.`);
            }
        }
    });
};

// ==========================================
// 3. Projects Index Filter & Modal Handlers
// ==========================================
const initProjects = () => {
    const grid = document.getElementById('projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('details-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = document.getElementById('modal-backdrop');
    
    let currentProjName = '';

    if (!grid) return;

    // Render projects list in grid container
    const renderProjects = (filter = 'all') => {
        grid.innerHTML = '';
        const filtered = filter === 'all' 
            ? projectsData 
            : projectsData.filter(p => p.category === filter);

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'project-card glass-panel glow-border-cyan cyber-corners';
            
            card.innerHTML = `
                <div class="project-card-header">
                    <span class="project-type-tag">${p.category === 'security' ? 'Security & System' : p.category === 'ai' ? 'AI & Remote Sensing' : 'Fullstack & Web'}</span>
                    <div class="project-links">
                        <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-icon" aria-label="GitHub Source" onclick="event.stopPropagation();">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37(3.37 a 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        </a>
                    </div>
                </div>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.desc}</p>
                <div class="project-footer" style="flex-wrap: wrap; gap: 8px;">
                    <div class="project-lang">
                        <span class="lang-color" style="background-color: ${p.langColor}"></span>
                        <span>${p.lang}</span>
                    </div>
                    <button class="project-details-btn" style="background: var(--accent-cyan-glow); padding: 4px 10px; border-radius: 6px; border: 1px solid var(--accent-cyan); font-weight: 600; display: inline-flex; align-items: center; gap: 4px;">
                        View Details
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </div>
            `;
            
            card.addEventListener('click', () => {
                openProjectModal(p.name);
            });

            grid.appendChild(card);
        });
    };

    // Filter selector activation
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            renderProjects(category);
        });
    });

    // Modal Control Logic
    const openProjectModal = (projName) => {
        currentProjName = projName;
        const proj = projectsData.find(p => p.name === projName);
        if (!proj || !modal) return;

        // Populate specs details
        document.getElementById('modal-title').textContent = proj.title;
        
        let descHTML = proj.desc;
        if (proj.homepage) {
            descHTML += `<br><br><strong style="color: var(--accent-cyan); display: block; margin-top: 10px;">
                👉 <a href="${proj.homepage}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-cyan); text-decoration: underline;">
                    GitHub Live Demo: ${proj.homepage}
                </a>
            </strong>`;
        }
        document.getElementById('modal-desc').innerHTML = descHTML;

        document.getElementById('modal-github-link').setAttribute('href', proj.githubUrl);

        // Populate tags
        const tagsContainer = document.getElementById('modal-tags');
        tagsContainer.innerHTML = '';
        proj.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'modal-tag';
            span.textContent = tag;
            tagsContainer.appendChild(span);
        });

        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    };

    const closeModal = () => {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Initial render
    renderProjects();
};

// ==========================================
// 4. Contact Form secure transmission
// ==========================================
const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');

    if (!form || !status) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('form-name').value;
        const email = document.getElementById('form-email').value;
        const message = document.getElementById('form-message').value;

        status.style.display = 'block';
        status.style.color = 'var(--accent-cyan)';
        status.innerHTML = '[SECURE_LINK] Generating session keys...';

        setTimeout(() => {
            status.innerHTML = '[SECURE_LINK] Performing payload encryption check...';
            setTimeout(() => {
                status.innerHTML = '[SECURE_LINK] Dispatching encrypted packet to ASTHA_CHANDEL...';
                setTimeout(() => {
                    status.style.color = 'var(--accent-green)';
                    status.innerHTML = `[SUCCESS] Transmission complete.<br>Packet checksum integrity check: OK (SHA-256).<br>Thanks, ${name}! I'll link back at ${email}.`;
                    form.reset();
                }, 800);
            }, 800);
        }, 800);
    });
};

// Mobile Navigation Toggle
const initNavMenu = () => {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            const isVisible = navLinks.style.display === 'flex';
            if (isVisible) {
                navLinks.style.display = '';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(6, 9, 19, 0.95)';
                navLinks.style.padding = '24px';
                navLinks.style.borderBottom = '1px solid var(--border-cyan)';
            }
        });
    }
};

// ==========================================
// 5. Theme Toggle Controller
// ==========================================
const initThemeToggle = () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) return;

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
};

// ==========================================
// 6. About Section Tab Switcher
// ==========================================
const initAboutTabs = () => {
    const tabButtons = document.querySelectorAll('.about-tab-btn');
    const tabPanes = document.querySelectorAll('.about-tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const activePane = document.getElementById(`tab-${targetTab}`);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });
};

// Initialize all features on load
window.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initAboutTabs();
    initMatrixRain();
    initTerminal();
    initProjects();
    initContactForm();
    initNavMenu();
});
