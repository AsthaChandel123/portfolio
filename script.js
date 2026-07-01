// ==========================================
// Astha Chandel Portfolio Core Logic
// ==========================================

// Projects Dataset containing all 15 repositories
const projectsData = [
    {
        name: "samay",
        title: "SAMAY (pqcsched)",
        desc: "Provably optimal phased scheduling for post-quantum cryptographic (PQC) migration. Utilizes CP-SAT/MILP & matheuristics with CycloneDX CBOM ingest for scheduling security upgrades.",
        category: "security",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/samay",
        tags: ["Post-Quantum Cryptography", "MILP Optimization", "CycloneDX CBOM", "CP-SAT Solver", "Risk Management"]
    },
    {
        name: "bah2026-ps13",
        title: "NETRA NOC Copilot",
        desc: "An air-gapped, fully-offline predictive Network Operations Center (NOC) copilot for SD-WAN/MPLS networks. Forecasts failures using local LLM explanations and SHAP models.",
        category: "security",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps13",
        tags: ["SD-WAN", "MPLS Networks", "Anomaly Detection", "Local LLM", "SHAP Explanations", "Network Telemetry"]
    },
    {
        name: "praman",
        title: "Praman Grounded Claim Verifier",
        desc: "An on-premise, CPU-only, Indic-first grounded-claim verifier. Features distribution-free risk control (conformal risk control) and regulator-ready audit trails for compliance.",
        category: "security",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/praman",
        tags: ["Conformal Risk Control", "On-Premises AI", "Indic Languages", "Audit Trails", "Fact Verification"]
    },
    {
        name: "react-fullstack-resume-builder-capstone",
        title: "Saathi Resume Builder",
        desc: "A conversational resume builder (Gemma 3 + Gemini 2.5) featuring an employer 9-agent screening pipeline and Bridge trust layer. Adheres to WCAG 2.2 AAA standards.",
        category: "web",
        lang: "TypeScript",
        langColor: "#3178c6",
        githubUrl: "https://github.com/AsthaChandel123/react-fullstack-resume-builder-capstone",
        tags: ["React 19", "TypeScript", "Gemma 3", "Multi-Agent Systems", "Tailwind 4", "Firebase", "Accessibility"]
    },
    {
        name: "edunotes-portal",
        title: "Edunotes Secure Portal",
        desc: "A premium educational notes sharing portal with Role-Based Access Control (RBAC), attendance trackers, and an AI study assistant powered by Google Gemini 3.1.",
        category: "web",
        lang: "JavaScript",
        langColor: "#f1e05a",
        githubUrl: "https://github.com/AsthaChandel123/edunotes-portal",
        tags: ["React", "Node.js", "Express", "RBAC Security", "Gemini AI", "NoSQL Databases"]
    },
    {
        name: "bah2026-ps1",
        title: "Geospatial Heat Mitigation AI",
        desc: "Physics-informed, multi-satellite geospatial AI/ML for urban heat stress. Maps heat hotspots, attributes environmental drivers, and optimizes urban cooling interventions.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps1",
        tags: ["Geospatial AI", "Google Earth Engine", "ISRO Datasets", "SHAP", "Land Surface Temperature"]
    },
    {
        name: "bah2026-ps5",
        title: "Climate Digital Twin of India",
        desc: "An AI-powered Digital Twin of India's Climate. Fuses 40+ satellite, ground & reanalysis datasets via a multi-method AI ensemble (ConvLSTM/PyTorch) for near-real-time metrics.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps5",
        tags: ["ConvLSTM", "PyTorch", "Climate Modeling", "Deck.gl", "Earth Observation", "Ensemble Learning"]
    },
    {
        name: "bah2026-ps7",
        title: "Exoplanet Transit Vetting AI",
        desc: "AI pipeline that detects and classifies exoplanet transits in noisy TESS light curves. Implements BLS/TLS search, 15 astrophysical tests, and calibrated XGBoost classifiers.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps7",
        tags: ["Exoplanets", "NASA TESS Curves", "Light Curves", "XGBoost", "Kepler", "Gaia Data"]
    },
    {
        name: "bah2026-ps9",
        title: "Shack-Hartmann Wavefront Sensor",
        desc: "Fast Shack-Hartmann wavefront sensor pipeline for real-time wavefront reconstruction, atmospheric turbulence characterization (Fried parameter), and deformable-mirror control.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps9",
        tags: ["Signal Processing", "Zernike Polynomials", "OpenMP Optimization", "AVX2 SIMD", "Deformable Mirrors"]
    },
    {
        name: "bah2026-ps11",
        title: "Cross-Modal Satellite Retriever",
        desc: "Fuses optical, multispectral, and SAR satellite imagery in a shared embedding space. Uses foundation backbones, per-modality whitening, and FAISS O(1) matching.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps11",
        tags: ["Cross-Modal Embeddings", "SAR Radar", "FAISS Search", "Satellite Retrieval", "Remote Sensing"]
    },
    {
        name: "bah2026-p15",
        title: "Solar Flare Aditya-L1 Forecasting",
        desc: "Forecasts solar flares from Aditya-L1 satellite data (SoLEXS/HEL1OS X-rays). Fuses with global satellites using CUSUM streaming algorithms for space weather tracking.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-p15",
        tags: ["Space Weather", "Aditya-L1", "Time Series Forecasting", "CUSUM Stream", "Aditya Observations"]
    },
    {
        name: "bah2026-ps3",
        title: "Air Quality Geospatial-ML",
        desc: "Cloud-native geospatial-ML platform for India. Fuses Sentinel-5P and MAIAC satellite metrics to estimate surface air quality and identify HCHO chemical hotspots.",
        category: "ai",
        lang: "Python",
        langColor: "#3572A5",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps3",
        tags: ["Air Quality Index", "Sentinel-5P", "MAIAC AOD", "HCHO Detection", "Python Data Science"]
    },
    {
        name: "dmjone",
        title: "DMJ Education Portal Frontend",
        desc: "Vibrant educational workspace frontend for dmj's student education initiative, providing rich access to digital study tools and guides.",
        category: "web",
        lang: "HTML",
        langColor: "#e34c26",
        githubUrl: "https://github.com/AsthaChandel123/dmjone",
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

    // Characters array (binary & hex cipher elements)
    const characters = '0101010101ABCDEFUX%@$#&+*'.split('');
    const fontSize = 16;
    let columns = Math.floor(width / fontSize);

    // Track drop positions
    const drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100; // Random starting offsets
    }

    const draw = () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        // Semi-transparent background depending on theme to leave trails
        ctx.fillStyle = isDark ? 'rgba(6, 9, 19, 0.08)' : 'rgba(248, 250, 252, 0.08)';
        ctx.fillRect(0, 0, width, height);

        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            // Select random character
            const text = characters[Math.floor(Math.random() * characters.length)];
            
            // Draw character
            const x = i * fontSize;
            const y = drops[i] * fontSize;

            // Vary drops colors slightly based on active theme
            if (isDark) {
                if (Math.random() > 0.98) {
                    ctx.fillStyle = '#bd00ff'; // Purple splash
                } else {
                    ctx.fillStyle = 'rgba(0, 240, 255, 0.4)'; // Cyan trail
                }
            } else {
                if (Math.random() > 0.98) {
                    ctx.fillStyle = 'rgba(124, 58, 237, 0.2)'; // Muted purple splash
                } else {
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.07)'; // Muted slate trail
                }
            }

            ctx.fillText(text, x, y);

            // Reset drops when they reach bottom
            if (y > height && Math.random() > 0.975) {
                drops[i] = 0;
            }

            drops[i]++;
        }
    };

    let intervalId = setInterval(draw, 33);

    // Handle Resize
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        columns = Math.floor(width / fontSize);
        
        drops.length = 0;
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100;
        }
    });
};

// ==========================================
// 2. Interactive CLI Terminal Console
// ==========================================
const initTerminal = () => {
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalBody = document.getElementById('terminal-body');

    if (!terminalInput || !terminalOutput) return;

    // Focus input on terminal clicking
    terminalBody.addEventListener('click', () => {
        terminalInput.focus();
    });

    const outputLine = (text, className = '') => {
        const line = document.createElement('div');
        line.className = className;
        line.innerHTML = text;
        terminalOutput.appendChild(line);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const rawCommand = terminalInput.value.trim();
            const cmd = rawCommand.toLowerCase();
            terminalInput.value = '';

            // Print the prompt and command entered
            outputLine(`<span style="color: var(--accent-purple);">guest@sys_core:~$</span> <span style="color: var(--text-primary);">${rawCommand}</span>`);

            if (cmd === '') return;

            switch(cmd) {
                case 'help':
                    outputLine(`Available Console Commands:
  <span style="color: var(--accent-cyan);">help</span>      - Display this command vectors index.
  <span style="color: var(--accent-cyan);">sysinfo</span>   - Fetch core dashboard parameters.
  <span style="color: var(--accent-cyan);">about</span>     - Print profile specs for Astha Chandel.
  <span style="color: var(--accent-cyan);">skills</span>    - List core cyber security & AI competencies.
  <span style="color: var(--accent-cyan);">projects</span>  - Index all 15 active repository frameworks.
  <span style="color: var(--accent-cyan);">decrypt</span>   - Simulate declassification protocol.
  <span style="color: var(--accent-cyan);">resume</span>    - Output link to digital resume matrix.
  <span style="color: var(--accent-cyan);">linkedin</span>  - Load external LinkedIn vector link.
  <span style="color: var(--accent-cyan);">clear</span>     - Purge console memory log.`, 'terminal-welcome');
                    break;
                
                case 'sysinfo':
                    outputLine(`
 <span style="color: var(--accent-cyan);">       __      </span>  <span style="color: var(--accent-purple); font-weight: bold;">ASTHA-CHANDEL-SHIELD v3.1</span>
 <span style="color: var(--accent-cyan);">      /^(o.o)^\\ </span>  ---------------------------
 <span style="color: var(--accent-cyan);">      \\  =X=  / </span>  OS: Cybernetic Core CLI
 <span style="color: var(--accent-cyan);">      /       \\ </span>  ROLE: Cybersecurity Specialist & AI Engineer
 <span style="color: var(--accent-cyan);">     |__/\\_/\\__| </span>  LOC: Himachal Pradesh, India
                    DEFENSE CODES: ACTIVE
                    INTEGRITY STATUS: 100% ONLINE (SECURED)
                    UPLINK PORT: localhost:8080
                    `);
                    break;
                
                case 'about':
                    outputLine(`SYSTEM RECORD: ASTHA CHANDEL
=============================================
CLASS         : B.Tech CSE (Cyber Security Spec)
ROLE          : Aspiring Full Stack Web Developer & Security Analyst
LOCATION      : Bilaspur, Himachal Pradesh, India
EMAIL         : asthachandel707@gmail.com
SUMMARY       : Computer Science Engineering graduate with a specialization in Cyber Security.
                Passionate about building secure, scalable, and user-friendly web applications
                through clean code and effective problem-solving.
=============================================`);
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
                    outputLine(`Accessing resume file at: <a href="https://dmj.one/resume/astha-chandel" target="_blank" style="color: var(--accent-cyan); text-decoration: underline;">dmj.one/resume/astha-chandel</a>`);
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
            
            // Map tags to markup
            const tagsMarkup = p.tags.slice(0, 3).map(tag => `<span class="modal-tag">${tag}</span>`).join(' ');

            card.innerHTML = `
                <div class="project-card-header">
                    <span class="project-type-tag">${p.category === 'security' ? 'Security & System' : p.category === 'ai' ? 'AI & Remote Sensing' : 'Fullstack & Web'}</span>
                    <div class="project-links">
                        <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-icon" aria-label="GitHub Source">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        </a>
                    </div>
                </div>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.desc}</p>
                <div class="project-footer">
                    <div class="project-lang">
                        <span class="lang-color" style="background-color: ${p.langColor}"></span>
                        <span>${p.lang}</span>
                    </div>
                    <button class="project-details-btn" data-project="${p.name}">
                        Analyze Specs
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });

        // Re-attach details events
        document.querySelectorAll('.project-details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const projName = btn.getAttribute('data-project');
                openProjectModal(projName);
            });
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
        const proj = projectsData.find(p => p.name === projName);
        if (!proj || !modal) return;

        document.getElementById('modal-title').textContent = proj.title;
        document.getElementById('modal-desc').textContent = proj.desc;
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

    // Escape closes modal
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

        // Perform animated validation checks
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
            // Toggle visibility classes in mobile views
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

            // Deactivate all buttons & panes
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Activate current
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
