const fs = require('fs');
const path = require('path');

const projectsDir = "c:\\Users\\ASUS\\OneDrive\\Desktop\\portfolio\\projects";
if (!fs.existsSync(projectsDir)) {
    fs.mkdirSync(projectsDir, { recursive: true });
}

const projects = [
    {
        name: "samay",
        title: "SAMAY (pqcsched)",
        category: "Security & Cryptography",
        tag: "post-quantum scheduling",
        githubUrl: "https://github.com/AsthaChandel123/samay",
        homepage: null,
        desc: "SAMAY (pqcsched) is an advanced operations research and cybersecurity tool designed to optimize the phased migration of legacy cryptographic systems (like RSA/ECC) to post-quantum safe alternatives (ML-KEM, ML-DSA). By modeling dependencies, developer bandwidth constraints, and migration timelines using Google OR-Tools CP-SAT and mixed-integer linear programming (MILP), it offers provably optimal schedules compared to standard greedy heuristics.",
        difficulty: "Extreme (Post-Quantum Operations)",
        metric: "CP-SAT / MILP Optimization Solver",
        sector: "Cybersecurity & DevSecOps",
        audit: "CycloneDX CBOM Dependency Ingest",
        accessibility: "N/A (CLI / Core Engine)",
        tech: ["Python 3.10", "Google OR-Tools", "NetworkX", "CycloneDX Parser", "Matheuristic Heuristics", "Unit testing"],
        features: [
            { name: "Optimal Phase Upgrades Solver", desc: "Uses mixed-integer linear programming (MILP) to map package dependencies and allocate developer hours for post-quantum migrations." },
            { name: "CycloneDX CBOM Ingestion", desc: "Ingests CycloneDX Cryptographic Bill of Materials (CBOM) to automatically resolve asset dependencies and migration priority." },
            { name: "Reproducible Matheuristic Solver", desc: "Beats greedy heuristics by mathematically proving optimal milestones under tight developer bandwidth limits." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│  CycloneDX CBOM File   │ ---> │  NetworkX Dependency    │
│  (JSON Crypto Assets)  │      │  Graph Resolution Node  │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│  MILP / CP-SAT Solver  │ <--- │  Developer Bandwidth    │
│  (Google OR-Tools)     │      │  Constraints Mapping    │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│  Optimal Phase-based   │
│  Migration Timeline   │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install dependencies (Google OR-Tools, NetworkX)." },
            { cmd: "python solve.py --cbom tests/pqc-tls.json --developers 3", desc: "Run solver on standard test suite with resource bounds." },
            { cmd: "python -m unittest discover tests/", desc: "Verify integrity via unit tests." }
        ],
        challenge: "Handling large CycloneDX dependency cycles without locking the solver.",
        solution: "Implemented pre-solve cycle reduction filters in NetworkX before passing matrices to OR-Tools."
    },
    {
        name: "bah2026-ps13",
        title: "NETRA NOC Copilot",
        category: "Enterprise Security & SD-WAN",
        tag: "predictive network copilot",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps13",
        homepage: null,
        desc: "NETRA is a fully-offline, air-gapped network operations center (NOC) copilot designed for SD-WAN and MPLS network infrastructures. It monitors telemetry streams to forecast tunnel outages and packet drops up to 15 seconds in advance, explaining anomalies using local Qwen-7B LLM reasoning and SHAP contribution factors. Runs entirely on-premise without external cloud API dependencies.",
        difficulty: "Advanced (Local AI & Telemetry)",
        metric: "43-Method Predictive Anomaly Ensemble",
        sector: "Telecom Infrastructure",
        audit: "100% Offline Local Model Inference",
        accessibility: "Responsive CLI Console",
        tech: ["Python", "PyTorch", "Qwen-7B (llama.cpp)", "SHAP", "SD-WAN Telemetry APIs", "Time-series Models"],
        features: [
            { name: "Offline LLM Root-Cause Analysis", desc: "Integrates a quantized Qwen-7B model locally to interpret anomalies and output natural language remediations to operators." },
            { name: "SHAP Explainability Vector", desc: "Deconstructs network metric features (jitter, RTT, packet loss) to indicate what specifically caused an anomaly." },
            { name: "Auto-failover Recommendations", desc: "Predicts link drops and automatically suggests or executes traffic routing from MPLS to IPSec channels." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ SD-WAN Telemetry Stream│ ---> │ Anomaly Detector Loop   │
│ (RTT, Jitter, Loss)    │      │ (43-Method ML Ensemble) │
└────────────────────────┘      └────────────┬────────────┘
                                             │ (If Anomaly)
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Local Quantized LLM    │ <--- │ SHAP Feature Weighting  │
│ (Qwen-7B / llama.cpp)  │      │ (Explains Root Cause)   │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Decrypted Remediation  │
│ Command for Operator   │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install PyTorch, SHAP, and llama-cpp-python." },
            { cmd: "python -m netra.download_models", desc: "Download quantized Qwen-7B models to local model folder." },
            { cmd: "python -m netra.copilot --node MUM-HUB-RT1", desc: "Start offline telemetry analysis loop." }
        ],
        challenge: "Running LLM inference under 500ms on a plain server CPU without GPU.",
        solution: "Quantized Qwen-7B to 4-bit weights and utilized AVX2 CPU instruction compilation for llama.cpp."
    },
    {
        name: "praman",
        title: "Praman Grounded Claim Verifier",
        category: "RegTech & Compliance",
        tag: "statistical fact checker",
        githubUrl: "https://github.com/AsthaChandel123/praman",
        homepage: null,
        desc: "Praman is an on-premise, CPU-optimized grounded claim verification engine tailored for compliance managers and regulatory auditors. Supporting Indic-first languages, it evaluates text claims against structured calibration data, applying distribution-free conformal prediction to output verified, risk-bounded confidence boundaries. Creates a secure, regulator-ready audit trail ledger.",
        difficulty: "High (Statistical Compliance)",
        metric: "Conformal Prediction Alpha Control",
        sector: "Fintech, Legal, Government",
        audit: "SHA-256 Secured Audit Ledger",
        accessibility: "N/A (API Core)",
        tech: ["Python 3.9", "Conformal Prediction", "Sentence Transformers", "SQLite Audit DB", "IndicTrans2"],
        features: [
            { name: "Conformal Risk Boundaries", desc: "Ensures statistical verification confidence (e.g. 95%) using distribution-free mathematical calibration sets." },
            { name: "Indic-First Translation", desc: "Integrates IndicTrans2 to support claim verification across multiple regional Indian languages." },
            { name: "Regulator-Ready Ledger", desc: "Cryptographically logs every verified claim, source reference, and conformal P-value into a tamper-proof audit DB." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Input Claim Statement  │ ---> │ Translation (IndicTrans)│
│ (English / Indic Lang) │      │ Sentence Embeddings     │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Conformal Prediction   │ <--- │ Calibration Dataset     │
│ (Statistical P-values) │      │ Reference Verification  │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Conformal Bound Output │
│ & SHA-256 Audit Trail  │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install SentenceTransformers, numpy, and translation packages." },
            { cmd: "python -m praman.verify --claim \"FY26 inflation is under 4.5%\" --alpha 0.05", desc: "Evaluate claim with 95% conformal confidence." }
        ],
        challenge: "Guaranteeing zero hallucinations for claims with highly limited calibration datasets.",
        solution: "Applied conservative conformal prediction boundary smoothing, forcing wide bounds (flagged as uncertain) when calibration data is sparse."
    },
    {
        name: "react-fullstack-resume-builder-capstone",
        title: "Saathi Resume Builder",
        category: "Fullstack & AI Applications",
        tag: "multi-agent application",
        githubUrl: "https://github.com/AsthaChandel123/react-fullstack-resume-builder-capstone",
        homepage: "https://astha-capstone.dmj.one",
        desc: "Saathi is a full-stack, highly accessible conversational resume builder. Driven by a multi-agent backend pipeline (Gemma 3 and Gemini 2.5), it acts as an intelligent career counselor that guides users through drafting, vetting, and formatting resumes. It implements a rigorous employer 9-agent screening check and features a fully accessible WCAG 2.2 AAA frontend.",
        difficulty: "High (Multi-Agent Systems)",
        metric: "WCAG 2.2 AAA Conforming UI",
        sector: "HR-Tech, Recruitment",
        audit: "Firebase Auth & Firestore Audits",
        accessibility: "100% WCAG 2.2 AAA Screen-Reader Compatible",
        tech: ["React 19", "TypeScript", "Tailwind CSS 4", "Firebase", "Gemma 3", "Gemini 2.5", "Vite"],
        features: [
            { name: "Conversational Career Coach", desc: "Ditches standard resume forms for a friendly chat interface that extracts profile experiences dynamically." },
            { name: "9-Agent Screening Pipeline", desc: "Simulates ATS parses, security clearance checks, and formatting rules to score resumes before download." },
            { name: "Premium Tailwind 4 Layout", desc: "Leverages React 19 and Tailwind 4 for instant render speeds and beautiful glassmorphic elements." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Conversational UI      │ ---> │ Gemma 3 / Gemini 2.5    │
│ (React 19 Frontend)    │      │ Agent Orchestrator      │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ ATS & Security Checks  │ <--- │ 9-Agent Screening      │
│ (Firestore DB State)   │      │ Pipeline Validation     │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ PDF/DOCX Resume Egress │
│ (Perfect ATS Format)   │
└────────────────────────┘
`,
        setup: [
            { cmd: "npm install", desc: "Install frontend dependencies (React 19, Tailwind 4)." },
            { cmd: "npm run dev", desc: "Start Vite development server." },
            { cmd: "npm run build", desc: "Build optimized production bundle." }
        ],
        challenge: "Achieving full WCAG 2.2 AAA screen-reader compliance for complex multi-agent chat logs.",
        solution: "Wrote custom React Aria live-region announcers and strict keyboard focus trap hooks."
    },
    {
        name: "edunotes-portal",
        title: "Edunotes Secure Portal",
        category: "Fullstack Web & Education",
        tag: "secure school dashboard",
        githubUrl: "https://github.com/AsthaChandel123/edunotes-portal",
        homepage: "https://github.com/AsthaChandel123/edunotes-portal",
        desc: "Edunotes is a comprehensive educational workspace portal built for schools. It integrates student study dashboards, teacher administration panels, attendance logging, and secure document sharing. Security is enforced via strict Role-Based Access Control (RBAC), and it features an AI Study Assistant powered by Google Gemini 3.1.",
        difficulty: "Medium (RBAC Security)",
        metric: "Gemini 3.1 AI Study Assistant Integration",
        sector: "EdTech, E-Learning",
        audit: "JWT & Bcrypt Encrypted Authentication",
        accessibility: "Accessible WCAG Compliant Dashboard",
        tech: ["React.js", "Node.js", "Express", "MongoDB", "Google Gemini API", "JWT", "Bootstrap"],
        features: [
            { name: "AI Tutor QA System", desc: "Enables students to ask conceptual questions about lecture notes directly inside the browser using Gemini 3.1." },
            { name: "Secure Notes Repository", desc: "Allows teachers to publish study materials with cryptographically restricted access tiers." },
            { name: "Role-Based Access (RBAC)", desc: "Differentiates students, teachers, and admins with token-based session checks." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Student/Teacher Portal │ ---> │ Node.js Express Server  │
│ (React Frontend client)│      │ (JWT Auth / RBAC check) │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Gemini 3.1 AI Agent    │ <--- │ MongoDB Database        │
│ (Notes QA Solver)      │      │ (Profiles & Notes)      │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Secure Dashboard       │
│ Render (Tutor Output)  │
└────────────────────────┘
`,
        setup: [
            { cmd: "npm install", desc: "Install frontend and backend dependencies." },
            { cmd: "node server.js", desc: "Start Express server and connect to MongoDB." }
        ],
        challenge: "Preventing unauthorized students from guessing document IDs and downloading teacher keys.",
        solution: "Bound MongoDB file queries to current session token RBAC claims, rejecting requests if role validation fails."
    },
    {
        name: "bah2026-ps1",
        title: "Geospatial Heat Mitigation AI",
        category: "AI & Remote Sensing",
        tag: "physics-informed LST model",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps1",
        homepage: null,
        desc: "Designed for the ISRO Bharatiya Antariksh Hackathon 2026, this system is a physics-informed geospatial AI designed to mitigate urban heat islands. It consumes multi-satellite observations (Sentinel, Landsat) to map Land Surface Temperature (LST) hotspots, identifies driving factors, and runs optimization heuristics to suggest high-impact cooling interventions (cool roofs, forest canopies) with localized °C reduction estimations.",
        difficulty: "Extreme (Geospatial Analytics)",
        metric: "Google Earth Engine Integration",
        sector: "Smart Cities & Urban Management",
        audit: "SHAP Explainability on LST drivers",
        accessibility: "N/A (Scientific Backend)",
        tech: ["Python", "Google Earth Engine", "PyTorch", "Sentinel-2 & Landsat-8", "SHAP", "Rasterio"],
        features: [
            { name: "Multi-Satellite LST Mapping", desc: "Calculates Land Surface Temperature (LST) maps at high resolutions from Landsat thermal infrared sensors." },
            { name: "Urban Heat Driver Attribution", desc: "Applies SHAP values to reveal how much concrete density vs. lack of canopy contributes to local temperatures." },
            { name: "Cooling Intervention Heuristics", desc: "Simulates cool roof painting and canopy planting to compute expected temperature drops per pixel." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Satellite Images       │ ---> │ Google Earth Engine     │
│ (Landsat-8 & Sentinel) │      │ Cloud Compute Server    │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Physics-Informed ML    │ <--- │ LST Estimation Pipeline │
│ (Surface Temp Formulas) │      │ (SHAP Anomaly Drivers)  │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Cooling Optimization   │
│ Heuristic Suggestions  │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install rasterio, earthengine-api, and torch." },
            { cmd: "python mitigate.py --region delhi --canopy 0.2", desc: "Run temperature forecasting model." }
        ],
        challenge: "Aligning Sentinel multi-spectral data (10m) with Landsat thermal data (100m).",
        solution: "Implemented spatial resampling algorithms inside Google Earth Engine to standardize pixel geometry."
    },
    {
        name: "bah2026-ps5",
        title: "Climate Digital Twin of India",
        category: "AI & Meteorology",
        tag: "ConvLSTM Ensemble Forecast",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps5",
        homepage: null,
        desc: "An AI-powered Digital Twin of India's Climate. Fuses over 40 satellite, ground-station, and atmospheric reanalysis datasets into a multi-method ConvLSTM AI ensemble. Provides real-time rainfall/temperature forecasting, O(1) edge serving, and interactive MapLibre + deck.gl maps with a what-if carbon emission scenario simulator. Built for ISRO BAH 2026 PS-5.",
        difficulty: "Extreme (Climate Analytics)",
        metric: "40+ Satellite Spatial Datasets",
        sector: "Meteorology & Disaster Risk",
        audit: "ConvLSTM Model Verification Sheets",
        accessibility: "MapLibre & deck.gl Web Layout",
        tech: ["Python", "PyTorch", "ConvLSTM", "MapLibre GL", "Deck.gl", "Sentinel-5P", "ERA5 Reanalysis"],
        features: [
            { name: "Multi-Method ConvLSTM Ensemble", desc: "Fuses convolutional layers with LSTM memory blocks to forecast spatial climate changes over time." },
            { name: "Interactive What-If Engine", desc: "Simulates localized temperature fluctuations if regional concrete cover or carbon emission indices are altered." },
            { name: "O(1) Edge Serving", desc: "Packages climate forecast weights into lightweight layers ready to render on map widgets instantly." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ 40+ Climate Datasets   │ ---> │ ConvLSTM Neural Net     │
│ (Satellite / Ground)   │      │ (Spatial-Temporal)      │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Scenario Simulator     │ <--- │ MapLibre + deck.gl      │
│ (What-if Adjustments)  │      │ Map Visualizations      │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Edge Rainfall & Temp   │
│ Projections Dashboard  │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install PyTorch, rasterio, and map rendering packages." },
            { cmd: "python forecast.py --region marathwada --year 2035", desc: "Run ConvLSTM forecast simulation." }
        ],
        challenge: "Training spatio-temporal ConvLSTM models on sparse ground-station rainfall points.",
        solution: "Pre-trained model layers on satellite ERA5 reanalysis data, then fine-tuned weights on CPCB ground measurements."
    },
    {
        name: "bah2026-ps7",
        title: "Exoplanet Transit Vetting AI",
        category: "AI & Astrophysics",
        tag: "NASA TESS light curves",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps7",
        homepage: null,
        desc: "An advanced machine learning pipeline that vets exoplanet transits from noisy NASA TESS light curves. It applies Box Least Squares (BLS) and Transit Least Squares (TLS) searches, performs 15 astrophysical tests (such as odd-even depth checks and secondary eclipses), and runs an XGBoost ensemble to classify exoplanets vs. eclipsing binaries. Outputs detailed vetting sheets.",
        difficulty: "Advanced (Astronomical Data)",
        metric: "15 Astrophysical Vetting Checks",
        sector: "Astrophysics & Space Science",
        audit: "XGBoost Probability Classifier Scores",
        accessibility: "Vetting Sheet Generator (HTML/PDF)",
        tech: ["Python 3.9", "Lightkurve", "XGBoost", "Astropy", "MCMC Fitting", "Gaia Catalog"],
        features: [
            { name: "BLS/TLS Transit Search", desc: "Scans raw stellar flux measurements to locate periodic dips indicating orbiting objects." },
            { name: "15 Astrophysical Vetting Tests", desc: "Filters out false-positives by checking for eclipsing binaries and background star blends." },
            { name: "Bayesian Parameter MCMC Fit", desc: "Performs Markov Chain Monte Carlo fits to derive transit period, radius, and duration with uncertainty bounds." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ TESS Light Curve Data  │ ---> │ BLS / TLS Period Finder │
│ (NASA Star Database)  │      │ (Transit Signal Peak)   │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ XGBoost ML Ensemble    │ <--- │ 15 Astrophysical Tests  │
│ (Classifies Planet/EB) │      │ (Odd-Even, Secondary)   │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Bayesian MCMC Fit      │
│ & 3-Page Vetting Sheet │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install lightkurve, astropy, and xgboost." },
            { cmd: "python vet_transit.py --tic 4209581", desc: "Run pipeline and generate Kepler-analog vetting report." }
        ],
        challenge: "Vetting shallow transits that are buried in high instrumental telemetry noise.",
        solution: "Implemented pre-whitening filters and Gaussian Process (GP) detrending before running BLS searches."
    },
    {
        name: "bah2026-ps9",
        title: "Shack-Hartmann Wavefront Sensor",
        category: "AI & Adaptive Optics",
        tag: "real-time C core optics",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps9",
        homepage: null,
        desc: "A fast Shack-Hartmann wavefront sensor pipeline for adaptive optics. It provides real-time wavefront reconstruction, atmospheric turbulence characterization (Fried parameter r0, coherence time), and deformable-mirror actuator voltage mapping. It features a self-contained C real-time core optimized with OpenMP and AVX2 (~0.3 ms/frame) plus a Python analysis toolkit.",
        difficulty: "Extreme (Real-Time Physics)",
        metric: "0.3 ms/frame Execution Speed",
        sector: "Satellite Laser Communications",
        audit: "Zernike Polynomial Fit Accuracy",
        accessibility: "N/A (Optics Library)",
        tech: ["C99", "OpenMP", "AVX2 SIMD", "Python", "Zernike Fitting", "NumPy"],
        features: [
            { name: "AVX2 SIMD Centroiding", desc: "Computes sub-pixel spot centroids on GPU/CPU under sub-millisecond budgets using AVX vector instructions." },
            { name: "Zernike Wavefront Reconstructor", desc: "Deconstructs phase distortion into orthogonal Zernike polynomials to guide deformable mirrors." },
            { name: "Turbulence Characterizer", desc: "Computes atmospheric Fried parameters (r0) to adapt to changing cloud/wind states." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ CCD Camera Spot Image  │ ---> │ AVX2 SIMD Centroiding   │
│ (Laser Beam Distortion)│      │ (C-Core Sub-pixel Spot) │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Zernike Polynomial Fit │ <--- │ Fried Parameter r0      │
│ (Phase Matrix Reconstruction)││ (Turbulence Index Check)│
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Deformable Mirror      │
│ Actuator Volts Mapping │
└────────────────────────┘
`,
        setup: [
            { cmd: "make compile", desc: "Compile C centroiding core with AVX2/OpenMP flags." },
            { cmd: "python wavefront_recon.py --r0 15 --volts 5", desc: "Generate phase reconstruction maps." }
        ],
        challenge: "Reconstructing high-order aberrations under strict 1ms latency limits.",
        solution: "Wrote the matrix multipliers directly in C using OpenMP thread pooling and AVX SIMD registers."
    },
    {
        name: "bah2026-ps11",
        title: "Cross-Modal Satellite Retriever",
        category: "AI & Computer Vision",
        tag: "shared embedding retriever",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps11",
        homepage: null,
        desc: "Designed for ISRO BAH 2026 PS-11, this system provides cross-modal satellite image retrieval (optical, multispectral, SAR) in a shared embedding space. It integrates custom vision transformer backbones, per-modality covariance whitening, FAISS index structures for O(1) searches, and k-reciprocal re-ranking to deliver highly accurate remote sensing retrieval.",
        difficulty: "Advanced (Information Retrieval)",
        metric: "FAISS O(1) Vector Search Index",
        sector: "Geointelligence & Defense",
        audit: "F1@5 / F1@10 Recall Metrics Evaluation",
        accessibility: "N/A (Core Search Index)",
        tech: ["Python", "PyTorch", "FAISS", "Vision Transformers (ViT)", "Modality Whitening", "CLIP"],
        features: [
            { name: "Cross-Modal Shared Embeddings", desc: "Projects radar SAR and optical images into a single vector space, enabling text-to-SAR queries." },
            { name: "FAISS O(1) Search Index", desc: "Indexes millions of satellite patches and retrieves closest coordinates in microseconds." },
            { name: "K-Reciprocal Re-ranking", desc: "Refines initial retrieval lists by evaluating reciprocal neighbor relationships for higher precision." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Input SAR/Optical/Text │ ---> │ Vision Transformer      │
│ (Remote Sensing Image) │      │ Modality Whitened Embed │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ FAISS Similarity Index │ <--- │ k-Reciprocal Re-ranking │
│ (Retrieve Matches O(1))│      │ (Neighbor Verification) │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Ranked List of Similar │
│ Satellite Image Frames │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install PyTorch, faiss-cpu, and torchvision." },
            { cmd: "python retrieve.py --query \"SAR flooding\" --modality cross", desc: "Perform FAISS search and return top 5 frames." }
        ],
        challenge: "Bridging the semantic gap between Radar SAR signatures and optical satellite colors.",
        solution: "Applied modality-specific covariance whitening transforms on the embeddings before indexing."
    },
    {
        name: "bah2026-p15",
        title: "Solar Flare Aditya-L1 Forecasting",
        category: "AI & Heliophysics",
        tag: "real-time Aditya-L1 streams",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-p15",
        homepage: null,
        desc: "Designed for ISRO BAH 2026 PS-15, this project implements real-time nowcasting and forecasting of solar flares using X-ray streams from ISRO Aditya-L1 (SoLEXS & HEL1OS payloads). It fuses data with over 50 global satellites for gap-filling, runs O(1) streaming anomaly detection (CUSUM + Poisson-FOCuS), and forecasts flare probability on the edge.",
        difficulty: "Advanced (Time Series AI)",
        metric: "CUSUM Nowcasting Threshold Check",
        sector: "Satellite Safety & Space Weather",
        audit: "Poisson-FOCuS Mathematical Verification",
        accessibility: "Responsive Space Analytics Panel",
        tech: ["Python", "Cloudflare Workers", "SQLite", "CUSUM algorithm", "Poisson-FOCuS", "API Gateways"],
        features: [
            { name: "Aditya-L1 Flux Integration", desc: "Parses Heliophysics X-ray telemetry streams directly to capture solar activity." },
            { name: "CUSUM Streaming Anomaly", desc: "Enables zero-latency detection of flare spikes using cumulative sum statistical tests." },
            { name: "Cloudflare Edge Pipeline", desc: "Hosts forecasting models on distributed edge workers to dispatch space alerts instantly." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ HEL1OS/SoLEXS Telemetry│ ---> │ Streaming Anomaly       │
│ (Aditya-L1 X-ray stream)│      │ (CUSUM / Poisson-FOCuS) │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Cloudflare Edge Worker │ <--- │ Neupert Flare Forecast  │
│ (Global Alert Gateway) │      │ (Flux Probability Check)│
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Real-Time Solar Flare  │
│ Mitigation Alert SMS   │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install numpy, pandas, and alert client APIs." },
            { cmd: "python flare_forecast.py --stream", desc: "Start Aditya-L1 mock telemetry forecast stream." }
        ],
        challenge: "Handling gaps in Aditya-L1 telemetry when the satellite is blocked by Earth.",
        solution: "Fused real-time GOES X-ray data streams as a cross-calibrated backup fallback channel."
    },
    {
        name: "bah2026-ps3",
        title: "Air Quality Geospatial-ML",
        category: "AI & Environment",
        tag: "Sentinel-5P AQI Fusion",
        githubUrl: "https://github.com/AsthaChandel123/bah2026-ps3",
        homepage: null,
        desc: "A cloud-native geospatial-ML platform designed for India's air quality monitoring. It fuses satellite data (Sentinel-5P HCHO, MAIAC AOD) with CPCB ground-station metrics to estimate surface air quality index (NAQI) and locate localized chemical anomalies with forest fire/traffic attribution.",
        difficulty: "High (Spatial Data)",
        metric: "CPCB NAQI Correlation Engine",
        sector: "Smart Cities & Environmental Policy",
        audit: "MAIAC AOD Aerosol Optical Depth Checks",
        accessibility: "N/A (Data Science Pipeline)",
        tech: ["Python", "Sentinel-5P API", "Scikit-Learn", "GeoPandas", "CPCB APIs", "Docker"],
        features: [
            { name: "Satellite & Ground Data Fusion", desc: "Correlates upper-atmosphere Sentinel-5P gas readings with ground-station breathing-level AQI indices." },
            { name: "Chemical Hotspot Tracking", desc: "Maps Formaldehyde (HCHO) and Nitrogen Dioxide anomalies in urban clusters." },
            { name: "Forest Fire Source Attribution", desc: "Traces industrial smoke drift directions to attribute chemical spikes to rural fire sources." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Sentinel-5P / MAIAC    │ ---> │ Spatial Coordinate      │
│ (Satellite HCHO Gas)   │      │ Interpolation / GeoPandas│
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ CPCB Ground Stations   │ <--- │ Air Quality Fusion ML   │
│ (XGBoost Estimator)    │      │ (NAQI Estimation)       │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Urban Gas Source       │
│ Attribution Dashboard  │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install geopandas, scikit-learn, and cartopy." },
            { cmd: "python analyze_aqi.py --region delhi", desc: "Calculate localized NAQI and print attribution factors." }
        ],
        challenge: "Missing cloud-covered pixels in optical satellite imagery.",
        solution: "Implemented temporal kriging interpolation to patch missing grid coordinates using neighboring days."
    },
    {
        name: "dmjone",
        title: "DMJ Education Portal Frontend",
        category: "Fullstack & Web Development",
        tag: "accessible edtech UI",
        githubUrl: "https://github.com/AsthaChandel123/dmjone",
        homepage: "https://dmj.one/",
        desc: "DMJ Education Portal Frontend is a highly responsive, accessible web interface designed to showcase DMJ's education initiative. It offers a structured interface for students to access quizzes, files, and lectures, adhering strictly to modern UI layout rules.",
        difficulty: "Medium (UI Layouts)",
        metric: "Vibrant Responsive Grid Layouts",
        sector: "EdTech, Education Services",
        audit: "Fully Validated HTML5/CSS3 Structure",
        accessibility: "Screen-Reader Aware Semantic HTML",
        tech: ["HTML5", "CSS3", "Vanilla JavaScript", "Responsive Design", "Accessibility Standards"],
        features: [
            { name: "Responsive Course Grid", desc: "A beautifully animated flex grid presenting subjects and lecture assets consistently across mobile and desktop devices." },
            { name: "Accessible Navigation", desc: "Fully keyboard-navigable headers, dropdowns, and buttons for students with motor impairments." },
            { name: "Subtle Micro-Animations", desc: "Implements CSS transitions on course cards to improve classroom engagement." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ User Browser Client    │ ---> │ Semantic HTML Structure │
│ (Responsive UI View)   │      │ (Keyboard Nav & ARIA)   │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Interactive JS Handlers│ <--- │ Responsive CSS Rules    │
│ (Student Navigation)   │      │ (Flexbox / Grid Layouts)│
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Premium Classroom UI   │
│ (Grounded EdTech)      │
└────────────────────────┘
`,
        setup: [
            { cmd: "git clone https://github.com/AsthaChandel123/dmjone", desc: "Clone frontend assets." },
            { cmd: "python -m http.server 8000", desc: "Serve folder locally to review layout." }
        ],
        challenge: "Maintaining design consistency across older tablets used in classrooms.",
        solution: "Avoided newer CSS layout shortcuts, relying on highly backward-compatible Flexbox and media queries."
    },
    {
        name: "Clinic-Management-System",
        title: "Clinic Management System",
        category: "Fullstack Web & PHP",
        tag: "patient administrative ledger",
        githubUrl: "https://github.com/AsthaChandel123/Clinic-Management-System",
        homepage: null,
        desc: "A PHP-driven clinic administration portal designed for doctors and medical staff. It streamlines booking workflows, database storage for appointments, patient demographic records, doctor schedules, and basic medical access checks.",
        difficulty: "Medium (Database CRUD)",
        metric: "Patient Appointments Log PHP-CRUD",
        sector: "Healthcare & Clinic Admin",
        audit: "Parameterized SQL Queries Security",
        accessibility: "Standard Bootstrap Layout",
        tech: ["PHP 8.0", "MySQL Database", "Bootstrap", "HTML5", "Apache Web Server"],
        features: [
            { name: "Patient Administrative CRUD", desc: "Enables receptionists to register, edit, and search patients by phone or record ID." },
            { name: "Appointment Booking Grid", desc: "Checks doctor availability calendars to prevent double-booking conflicts." },
            { name: "SQL Injection Shields", desc: "Uses parameterized queries to secure patient diagnostics against database injections." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Clinic Staff Browser   │ ---> │ PHP Apache Server       │
│ (Bootstrap Frontend)   │      │ (Access Checks & CRUD)  │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Parameterized SQL Query│ <--- │ MySQL Database          │
│ (Saves Patient Record) │      │ (Appointments Ledger)   │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Success Booking Status │
│ & PDF Invoice Egress   │
└────────────────────────┘
`,
        setup: [
            { cmd: "composer install", desc: "Install PHP security dependencies." },
            { cmd: "php -S localhost:8000", desc: "Start local development server." }
        ],
        challenge: "Preventing race conditions where two operators book the same doctor time-slot.",
        solution: "Applied strict MySQL transactions and unique composite indexes on Doctor ID and Booking Date."
    },
    {
        name: "asthachandel123",
        title: "Astha Chandel Profile Core",
        category: "Markdown & Technical Writing",
        tag: "GitHub Profile Metadata",
        githubUrl: "https://github.com/AsthaChandel123/asthachandel123",
        homepage: null,
        desc: "A metadata and documentation hub that sets up the markdown parameters, credentials, and reference logs for Astha Chandel's GitHub profile widgets and index assets.",
        difficulty: "Easy (Profile Setup)",
        metric: "Markdown Specifications",
        sector: "Technical Writing",
        audit: "Shields.io Integrations",
        accessibility: "N/A (Markdown File)",
        tech: ["Markdown", "GitHub Actions", "Profile Badges"],
        features: [
            { name: "GitHub Widgets Integration", desc: "Integrates dynamically updated repository stats directly into the GitHub profile view." },
            { name: "Standardized Tech Badges", desc: "Uses Shields.io tags to catalog languages, framework versions, and hacker credentials." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ GitHub Profile Visitor │ ---> │ Markdown Readme Layout  │
│ (Browser Request)      │      │ (Static Elements)       │
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Dynamic Shields.io     │ <--- │ GitHub Profile Actions  │
│ (Rendered Badges)      │      │ (Telemetry Indicators)  │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Unified Bio Display    │
└────────────────────────┘
`,
        setup: [
            { cmd: "cat README.md", desc: "View profile structure locally." }
        ],
        challenge: "Displaying dynamic statistics without slowing down page load.",
        solution: "Leveraged pre-rendered Shields.io static badge URLs instead of calling slow API requests on page load."
    },
    {
        name: "agriculture-crop-prices",
        title: "AgroMarket Crop Price Tracker",
        category: "AI & Agriculture",
        tag: "Agricultural AI portal",
        githubUrl: "https://github.com/AsthaChandel123/agriculture-crop-prices",
        homepage: null,
        desc: "AgroMarket is a full-stack digital portal designed to empower rural farmers. It fuses mandi crop price tracking, machine learning price forecasting, and agricultural equipment rental booking into a single web workspace. It aims to eliminate middle-man exploitation and optimize farming incomes.",
        difficulty: "High (ML & Rural Impact)",
        metric: "Agro Price Forecasting ML Engine",
        sector: "Agriculture & Social Good",
        audit: "Django Session Validation Checks",
        accessibility: "Bootstrap Accessible Design",
        tech: ["Python", "Django", "Scikit-Learn", "SQLite", "Mandi APIs", "Bootstrap 5"],
        features: [
            { name: "Mandi Price Forecasting", desc: "Applies linear regression models to historical mandi price inputs to predict next-week rates." },
            { name: "Machinery Rental Ledger", desc: "Allows farmers to estimate booking costs for tractors, seeders, and harvesters based on rental hours." },
            { name: "Localized Crop Analytics", desc: "Renders historical price charts to help farmers choose the best mandis to sell their yield." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Farmer Web Client      │ ---> │ Django Backend Server   │
│ (Bootstrap Frontend)   │      │ (Bookings & Forecasting)│
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Mandi Price Regressors │ <--- │ SQLite Database         │
│ (Forecasts Crop Value) │      │ (Prices & User Logs)    │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Grand Total Booking    │
│ & Mandi Price charts   │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install Django, scikit-learn, and numpy." },
            { cmd: "python manage.py migrate", desc: "Create database tables." },
            { cmd: "python manage.py runserver", desc: "Start Django development server." }
        ],
        challenge: "Providing forecast analytics to farmers with limited internet bandwidth.",
        solution: "Cached mandi price datasets on the Django server, dispatching pre-rendered HTML charts to reduce data payloads."
    },
    {
        name: "encrypted-voting-system",
        title: "Cryptographic Voting Shield",
        category: "Security & Cryptography",
        tag: "Homomorphic voting system",
        githubUrl: "https://github.com/AsthaChandel123/encrypted-voting-system",
        homepage: null,
        desc: "A secure, end-to-end verifiable digital voting system. It utilizes Paillier homomorphic encryption and Zero-Knowledge Proofs (ZKPs) to guarantee voter anonymity. Tellers can tally encrypted ballots without decrypting individual selections, ensuring complete confidentiality.",
        difficulty: "Extreme (Mathematical Cryptography)",
        metric: "Paillier Homomorphic Matrix Tally",
        sector: "Cybersecurity & E-Democracy",
        audit: "Zero-Knowledge Proofs Verification",
        accessibility: "N/A (Cryptographic Core API)",
        tech: ["Python", "Paillier Cryptosystem", "ZKP Algorithms", "SymPy", "Unit Testing"],
        features: [
            { name: "Homomorphic Vote Tallying", desc: "Tally votes by multiplying encrypted ciphertexts, decrypting only the final total." },
            { name: "Zero-Knowledge Ballot Vetting", desc: "Enables voters to prove their ballot is valid (0 or 1) without revealing their choice." },
            { name: "RSA Digital Signatures", desc: "Authenticates voter identities and prevents ballot stuffing through key checks." }
        ],
        architecture: `
┌────────────────────────┐      ┌─────────────────────────┐
│ Plaintext Ballot (0/1) │ ---> │ Paillier Encryption     │
│ (Voter Selects Candidate)     │ (NIZKP Proof Generation)│
└────────────────────────┘      └────────────┬────────────┘
                                             │
                                             v
┌────────────────────────┐      ┌─────────────────────────┐
│ Secure Decryption      │ <--- │ Homomorphic Tallying    │
│ (Tellers Decrypt Tally)│      │ (Multiply Ciphertexts)  │
└───────────┬────────────┘      └─────────────────────────┘
            │
            v
┌────────────────────────┐
│ Verified Tally Output  │
│ (Anonymity Maintained) │
└────────────────────────┘
`,
        setup: [
            { cmd: "pip install -r requirements.txt", desc: "Install sympy, cryptography, and numpy." },
            { cmd: "python vote.py --candidate alice", desc: "Cast homomorphic vote and print ZKP verification status." }
        ],
        challenge: "Optimizing homomorphic multiplication speed in pure Python.",
        solution: "Utilized pre-computed Paillier base generators and optimized modular exponentiation algorithms."
    }
];

// Helper to generate the HTML template
const generateHtml = (proj) => {
    const techBadges = proj.tech.map(t => `<span class="tech-badge">${t}</span>`).join('\n');
    
    const featuresList = proj.features.map(f => `
        <div class="feature-item">
            <h4 class="feature-name">${f.name}</h4>
            <p class="feature-desc">${f.desc}</p>
        </div>
    `).join('\n');

    const setupSteps = proj.setup.map((s, idx) => `
        <div class="setup-step">
            <div style="font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">Step ${idx + 1}: ${s.desc}</div>
            <div class="cmd-line">${s.cmd}</div>
        </div>
    `).join('\n');

    return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${proj.title} Showcase | Astha Chandel</title>
    <meta name="description" content="${proj.desc.substring(0, 150)}...">
    <link rel="stylesheet" href="../styles.css">
    <link rel="stylesheet" href="project-style.css">
</head>
<body>
    <!-- Background Canvas & Grid lines -->
    <canvas id="matrix-canvas"></canvas>
    <div class="grid-background"></div>

    <!-- Sticky Navbar -->
    <header class="project-page-header glass-panel">
        <div class="container nav-container">
            <a href="../index.html#projects" class="back-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Back to Registry
            </a>
            
            <button class="theme-toggle-btn" id="theme-toggle" aria-label="Toggle theme">
                <svg class="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                <svg class="moon-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            </button>
        </div>
    </header>

    <main class="container">
        <!-- Hero Section -->
        <section class="showcase-hero">
            <span class="showcase-tag">${proj.tag}</span>
            <h1 class="showcase-title">${proj.title}</h1>
            <p class="showcase-desc" style="max-width: 800px; margin: 0 auto 30px auto;">${proj.desc}</p>
            
            <div class="hero-actions">
                <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display: inline-flex; align-items: center; gap: 8px;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    Source Code
                </a>
                ${proj.homepage ? `
                <a href="${proj.homepage}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="display: inline-flex; align-items: center; gap: 8px;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    Live Demo Link
                </a>
                ` : ''}
            </div>
        </section>

        <!-- Main Content Showcase Grid -->
        <section class="showcase-grid">
            <!-- Left Side: Features, Architecture, Installation -->
            <div>
                <div class="showcase-section">
                    <h2 class="section-title">Core Features & Architecture</h2>
                    <div class="feature-list">
                        ${featuresList}
                    </div>
                </div>

                <div class="showcase-section">
                    <h2 class="section-title">System Architecture</h2>
                    <div class="setup-box" style="line-height: 1.25; font-family: var(--font-mono); font-size: 0.75rem;">
                        <pre style="margin: 0; white-space: pre-wrap; word-break: break-all;">${proj.architecture.trim()}</pre>
                    </div>
                </div>

                <div class="showcase-section">
                    <h2 class="section-title">Local Setup & Execution</h2>
                    <div class="setup-box">
                        ${setupSteps}
                    </div>
                </div>
            </div>

            <!-- Right Side: Metrics, Tech badges, Hurdles -->
            <div>
                <div class="showcase-section">
                    <h2 class="section-title">Recruiter Highlights</h2>
                    <div class="recruiter-card glass-panel">
                        <div class="recruiter-metric">
                            <span class="metric-label">Project Difficulty</span>
                            <span class="metric-value" style="color: var(--accent-cyan); font-weight: bold;">${proj.difficulty}</span>
                        </div>
                        <div class="recruiter-metric">
                            <span class="metric-label">Key Achievement</span>
                            <span class="metric-value" style="color: var(--accent-purple);">${proj.metric}</span>
                        </div>
                        <div class="recruiter-metric">
                            <span class="metric-label">Target Industry Sector</span>
                            <span class="metric-value">${proj.sector}</span>
                        </div>
                        <div class="recruiter-metric">
                            <span class="metric-label">Audit Trail Security</span>
                            <span class="metric-value" style="color: var(--accent-green);">${proj.audit}</span>
                        </div>
                        <div class="recruiter-metric">
                            <span class="metric-label">Accessibility Compliance</span>
                            <span class="metric-value">${proj.accessibility}</span>
                        </div>
                    </div>
                </div>

                <div class="showcase-section">
                    <h2 class="section-title">Technology Spectrum</h2>
                    <div class="tech-grid">
                        ${techBadges}
                    </div>
                </div>

                <div class="showcase-section">
                    <h2 class="section-title">Development Journey</h2>
                    <div class="challenge-card glass-panel">
                        <div class="challenge-title">⚠️ Core Engineering Challenge</div>
                        <p class="feature-desc">${proj.challenge}</p>
                        <div class="solution-title">✓ Resolved Solution</div>
                        <p class="feature-desc">${proj.solution}</p>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="glass-panel" style="margin-top: 80px; padding: 30px 0; border-top: 1px solid var(--border-glass);">
        <div class="container" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
            <p style="font-size: 0.9rem; color: var(--text-muted);">© 2026 Astha Chandel. All Rights Reserved.</p>
            <div style="display: flex; gap: 16px;">
                <a href="${proj.githubUrl}" target="_blank" style="color: var(--text-muted); font-size: 0.9rem;">GitHub Source</a>
                <a href="../index.html#contact" style="color: var(--text-muted); font-size: 0.9rem;">Contact</a>
            </div>
        </div>
    </footer>

    <!-- Theme & Matrix Rain Scripts -->
    <script>
        // Matrix Rain Canvas
        const canvas = document.getElementById('matrix-canvas');
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const characters = '0101010101ABCDEFUX%@$#&+*'.split('');
        const fontSize = 16;
        let columns = Math.floor(width / fontSize);
        const drops = Array.from({length: columns}, () => Math.random() * -100);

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
                    ctx.fillStyle = Math.random() > 0.98 ? '#bd00ff' : 'rgba(0, 240, 255, 0.4)';
                } else {
                    ctx.fillStyle = Math.random() > 0.98 ? 'rgba(124, 58, 237, 0.2)' : 'rgba(15, 23, 42, 0.07)';
                }

                ctx.fillText(text, x, y);
                if (y > height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
        };
        setInterval(draw, 33);
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            columns = Math.floor(width / fontSize);
        });

        // Theme Toggle Controller
        const themeToggleBtn = document.getElementById('theme-toggle');
        const getPreferredTheme = () => {
            const saved = localStorage.getItem('theme');
            if (saved) return saved;
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        };

        const setTheme = (theme) => {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
        };

        setTheme(getPreferredTheme());

        themeToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const newTheme = current === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);
        });
    </script>
</body>
</html>
`;
};

// Generate files!
console.log("Generating HTML subpages...");
projects.forEach(proj => {
    const html = generateHtml(proj);
    const filePath = path.join(projectsDir, `${proj.name}.html`);
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`Generated: ${filePath}`);
});

console.log("All 17 pages generated successfully!");
