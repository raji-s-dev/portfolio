import type { ProjectCaseStudyData } from '../../types/project.types'

export const icd10Data: ProjectCaseStudyData = {
  slug: 'icd10-classification',
  number: '06',
  name: 'ICD-10 Multi-Label Medical Embedding Classification',
  shortName: 'ICD-10 Classification',
  category: 'Machine Learning · Multi-Label Classification',
  accent: 'violet',
  visualKind: 'icd10',
  badges: ['Rank 1 · PALS TurboTech 2025', 'Micro-F2 = 0.533'],

  overview: {
    id: 'overview',
    eyebrow: '01 · Project Overview',
    headline: 'Achieving Rank 1 on clinical multi-label ICD-10 classification with a Deep Residual MLP, Asymmetric Loss, and 10-seed threshold ensembling.',
    paragraphs: [
      'Developed by Team AURA (Raji S & Rahul R) for the PALS TurboTech Build Hackathon 2025, this project frames clinical diagnostic coding as a high-dimensional multi-label text embedding classification problem.',
      'By pairing a normalized Deep Residual MLP architecture with Asymmetric Loss (ASL) and greedy per-label threshold blending across 10 random seeds, our lightweight model achieved a final Micro-F₂ score of 0.533—securing Rank 1 on the official Kaggle challenge leaderboard.',
    ],
    actions: [
      {
        label: 'View GitHub Repository',
        href: 'https://github.com/raji-s-dev/KAGGLE-ICD10-Classification',
        variant: 'primary',
        external: true,
      },
      { label: 'Inspect Model Architecture ↓', href: '#architecture', variant: 'ghost' },
    ],
    facts: [
      { label: 'Event', value: 'PALS TurboTech Build Hackathon 2025' },
      { label: 'Team', value: 'Team AURA (Raji S & Rahul R · KCG College of Technology)' },
      { label: 'Achievement', value: 'Rank 1 on Official Leaderboard' },
      { label: 'Evaluation Metric', value: 'Micro-F₂ = 0.533' },
      { label: 'Model Architecture', value: 'Deep Residual MLP [1024 → 512 → 512 → 256]' },
      { label: 'Loss Function', value: 'Asymmetric Loss (ASL) + Sigmoid Multi-Label Output' },
    ],
    metrics: [
      { label: 'Leaderboard', value: 'Rank 1' },
      { label: 'Micro-F₂ Score', value: '0.533' },
      { label: 'Ensemble Size', value: '10 Seeds' },
    ],
  },

  gallery: {
    id: 'gallery',
    heading: 'Model pipeline, residual topology, and evaluation.',
    description:
      'Visual breakdown of the end-to-end training, threshold optimization, and ensemble inference workflow.',
    note: 'Interactive pipeline visuals shown below; competition certificates and training curves can replace schematic views.',
    screens: [
      {
        id: 'model-topology',
        label: 'Residual MLP',
        title: '4-Layer Residual Network [1024 → 512 → 512 → 256]',
        caption:
          'Deep Residual MLP mapping standardized EHR text embeddings through skip-connected layers with ReLU activations, Dropout (0.4), and multi-label Sigmoid logits.',
        highlights: [
          'Skip connections stabilize gradient flow across dense linear blocks',
          'Dropout (0.4) regularizes high-dimensional embedding representations',
          'Outperformed heavier transformer baselines on structured clinical embeddings',
        ],
      },
      {
        id: 'asl-thresholds',
        label: 'ASL & Thresholds',
        title: 'Asymmetric Loss + Greedy Per-Label Threshold Blending',
        caption:
          'Addresses extreme rare-code imbalance during training via Asymmetric Loss and refines decision cutoffs across 0.30–0.70 per label during validation.',
        highlights: [
          'Asymmetric Loss down-weights easy negatives and boosts rare-code recall',
          'Greedy grid optimization across 0.30 to 0.70 (41 steps, up to 3 iters)',
          'Threshold blending stabilizes cutoffs across all 10 trained random seeds',
        ],
      },
      {
        id: 'ensemble-eval',
        label: 'Leaderboard Result',
        title: '10-Seed Ensemble & Rank 1 Micro-F₂ (0.533)',
        caption:
          'Blended multi-seed predictions evaluated cleanly against the Kaggle PALS TurboTech leaderboard metric.',
        highlights: [
          'Stratified train-validation split preserving multi-hot label distributions',
          'Persisted StandardScaler JSON parameters for strict inference reproducibility',
          'Secured Rank 1 overall with Micro-F₂ = 0.533',
        ],
      },
    ],
  },

  problem: {
    id: 'problem',
    heading: 'Mapping clinical embeddings to imbalanced multi-label ICD-10 codes.',
    description:
      'Electronic health record (EHR) embeddings can map simultaneously to multiple standardized diagnostic codes, creating severe class imbalance.',
    paragraphs: [
      'In clinical multi-label coding, each patient record embedding maps to one or many ICD-10 labels represented as multi-hot vectors. Common diagnostic codes appear frequently while rare conditions appear sparingly—causing standard cross-entropy losses and fixed 0.5 probability thresholds to under-predict minority labels.',
      'Under Micro-F₂ evaluation—which weighs recall significantly higher than precision—missing rare diagnostic codes heavily penalizes overall performance.',
    ],
    points: [
      {
        title: 'Extreme Positive-Negative Label Imbalance',
        detail:
          'Every multi-hot clinical vector contains far more negative labels than active diagnostic codes, overwhelming standard loss functions.',
      },
      {
        title: 'Recall-Weighted Micro-F₂ Objective',
        detail:
          'The competition metric prioritizes capturing true diagnostic labels reliably without collapsing precision.',
      },
      {
        title: 'Suboptimal Fixed 0.5 Thresholds',
        detail:
          'A single global probability cutoff ignores per-label calibration differences across frequent and rare ICD-10 codes.',
      },
    ],
  },

  goals: {
    id: 'goals',
    heading: 'Precision engineering for reproducible tabular/embedding ML.',
    description:
      'Built to maximize Micro-F₂ generalization on unseen clinical embeddings while staying lightweight and reproducible.',
    items: [
      'Normalize high-dimensional clinical embeddings reproducibly using persisted StandardScaler parameters.',
      'Build a regularized Deep Residual MLP architecture tailored to dense precomputed EHR embeddings.',
      'Optimize training with Asymmetric Loss (ASL) to improve recall on rare diagnostic categories.',
      'Tune per-label decision thresholds greedily on stratified validation splits.',
      'Ensemble predictions and blended thresholds across 10 random seeds for Rank 1 stability.',
    ],
  },

  role: {
    id: 'role',
    heading: 'Collaborative hackathon engineering in Team AURA.',
    roleTitle: 'Team AURA (Raji S & Rahul R)',
    summary:
      'Developed jointly by Raji S and Rahul R representing Team AURA (KCG College of Technology) during the PALS TurboTech Build Hackathon 2025.',
    ownershipNote:
      'Built as a two-member hackathon team effort; experiments spanned data preprocessing, residual MLP design, Asymmetric Loss training, threshold optimization, and final submission ensembling.',
    contributions: [
      {
        area: 'Reproducible Preprocessing',
        detail:
          'Standardized input embedding vectors with StandardScaler (persisted as scaler.json) and stratified train-validation splitting.',
      },
      {
        area: 'Deep Residual MLP & ASL',
        detail:
          'Implemented and trained the 4-layer [1024 → 512 → 512 → 256] residual PyTorch model using Asymmetric Loss.',
      },
      {
        area: 'Greedy Threshold Optimization',
        detail:
          'Created iterative grid search across [0.30, 0.70] per label (`optimize_thresholds.py`) and cross-seed threshold blending (`threshold_blender.py`).',
      },
      {
        area: '10-Seed Ensemble Inference',
        detail:
          'Trained 10 independent model seeds (`train_mlp_upgraded.py` / `test_mlp_upgraded.py`) and aggregated predictions (`generate_submission.py`).',
      },
    ],
  },

  features: {
    id: 'features',
    heading: 'Pipeline components driving Rank 1 generalization.',
    description:
      'Modular Python scripts separating preprocessing, multi-seed training, threshold tuning, and blending.',
    items: [
      {
        title: 'Standardized Stratified Preprocessing',
        tag: 'Data Prep',
        description:
          'Scales dense clinical embeddings with StandardScaler (`scaler.json`) across stratified train-validation splits preserving label frequencies.',
      },
      {
        title: 'Deep Residual MLP',
        tag: 'PyTorch',
        description:
          'Four-stage dense architecture (`1024 → 512 → 512 → 256`) incorporating residual skip connections, ReLU activations, and 0.4 dropout.',
      },
      {
        title: 'Asymmetric Loss (ASL)',
        tag: 'Imbalance Handling',
        description:
          'Suppresses gradients from easy negative labels so rare ICD-10 conditions receive stronger optimization signal during training.',
      },
      {
        title: 'Greedy Threshold Optimizer',
        tag: 'Calibration',
        description:
          'Sweeps thresholds from 0.30 to 0.70 across validation logits (`optimize_thresholds.py`) directly targeting Micro-F₂.',
      },
      {
        title: '10-Seed Ensemble & Blender',
        tag: 'Robustness',
        description:
          'Combines 10 trained checkpoints and blended per-label thresholds (`threshold_blender.py`) to eliminate single-seed variance.',
      },
    ],
  },

  architecture: {
    id: 'architecture',
    heading: 'End-to-end training, calibration, and ensemble pipeline.',
    description:
      'Each stage is cleanly isolated into dedicated reproducible Python modules inside `src/`.',
    layers: [
      {
        layer: 'Preprocessing & Splits',
        nodes: [
          { name: 'StandardScaler & Stratified Split', role: 'Normalizes input embeddings & saves scaler.json', tech: 'scikit-learn · NumPy' },
        ],
      },
      {
        layer: 'Deep Residual Classifier',
        nodes: [
          { name: 'Residual MLP [1024→512→512→256]', role: 'Skip-connected blocks, ReLU, Dropout(0.4), Sigmoid head', tech: 'PyTorch 2.0+' },
          { name: 'Asymmetric Loss (ASL)', role: 'Handles severe multi-label imbalance & rare-class recall', tech: 'Custom PyTorch Loss' },
        ],
      },
      {
        layer: 'Post-Processing & Ensembling',
        nodes: [
          { name: 'Threshold Optimizer & Blender', role: 'Per-label greedy Micro-F₂ tuning across 10 seeds', tech: 'optimize_thresholds · blender' },
          { name: 'Submission Ensembler', role: 'Aggregates multi-seed predictions for final inference', tech: 'generate_submission.py' },
        ],
      },
    ],
    flowTitle: 'Training & Inference Workflow',
    flowSteps: [
      { step: '01', title: 'Download & Scale', detail: 'Fetch datasets/embeddings and standardize feature vectors with persisted scaler parameters.' },
      { step: '02', title: '10-Seed Training', detail: 'Train Residual MLP checkpoints for 30 epochs (batch size 512) across 10 distinct random seeds under ASL.' },
      { step: '03', title: 'Optimize & Blend Thresholds', detail: 'Run greedy per-label grid search (0.30–0.70) on validation splits and blend thresholds across seeds.' },
      { step: '04', title: 'Ensemble Submission', detail: 'Evaluate test embeddings with blended thresholds and aggregate all 10 seed outputs into final predictions.' },
    ],
  },

  techStack: {
    id: 'stack',
    heading: 'Lightweight, reproducible ML stack.',
    description:
      'Focused on PyTorch and scientific Python without excessive compute overhead.',
    rows: [
      { area: 'Language & Deep Learning', technologies: ['Python 3.10+', 'PyTorch 2.0+'] },
      { area: 'Model & Loss', technologies: ['Deep Residual MLP [1024→512→512→256]', 'Asymmetric Loss (ASL)', 'Sigmoid Multi-Label'] },
      { area: 'Data & Metrics', technologies: ['NumPy', 'Pandas', 'scikit-learn', 'Micro-F₂ Score'] },
      { area: 'Reproducibility & CLI', technologies: ['10-Seed Ensembling', 'StandardScaler JSON', 'gdown', 'tqdm'] },
    ],
  },

  implementation: {
    id: 'implementation',
    heading: 'Repository modules & training mechanics.',
    description:
      'Clean separation of concerns across six core Python pipeline scripts.',
    topics: [
      {
        title: 'train_mlp_upgraded.py & test_mlp_upgraded.py',
        detail:
          'Trains and evaluates the 4-layer Residual MLP with Dropout (0.4), ReLU activations, ASL loss, and saved StandardScaler normalization.',
      },
      {
        title: 'optimize_thresholds.py',
        detail:
          'Performs greedy iterative grid search across thresholds (0.30 to 0.70 in 41 steps, starting from 0.65) on validation outputs.',
      },
      {
        title: 'threshold_blender.py',
        detail:
          'Aggregates per-label optimal thresholds learned across seeds into a unified `thresholds_blend.npy` artifact to avoid overfitting a single split.',
      },
      {
        title: 'generate_submission.py & download_data.py',
        detail:
          'Automates downloading datasets/pretrained checkpoints and combines per-seed prediction CSVs into the final ensemble output.',
      },
    ],
  },

  challenges: {
    id: 'challenges',
    heading: 'Overcoming rare-label collapse and single-seed variance.',
    description:
      'Standard classification defaults underperformed significantly on multi-hot ICD-10 vectors.',
    items: [
      {
        challenge: 'Severe label sparsity causing standard losses to ignore rare ICD-10 codes',
        approach:
          'Replaced standard BCE with Asymmetric Loss (ASL) to decouple focusing parameters on positive vs negative predictions.',
        outcome:
          'Substantially improved recall on tail diagnostic labels under Micro-F₂.',
      },
      {
        challenge: 'Threshold sensitivity and overfitting on validation folds',
        approach:
          'Trained 10 independent seeds, ran greedy per-label threshold tuning per seed, and blended thresholds across all runs.',
        outcome:
          'Delivered stable generalization on unseen test clinical embeddings (Micro-F₂ = 0.533).',
      },
      {
        challenge: 'Outperforming heavier architectures on precomputed embeddings',
        approach:
          'Invested in feature scaling, residual skip connections, and disciplined threshold ensembling rather than over-parameterized models.',
        outcome:
          'Lightweight PyTorch Residual MLP outscored heavier transformer setups to win Rank 1.',
      },
    ],
  },

  results: {
    id: 'results',
    heading: 'First place on the official hackathon leaderboard.',
    description:
      'Validated on unseen clinical embeddings during PALS TurboTech Build Hackathon 2025.',
    highlight: {
      badge: 'Rank 1 · Official Leaderboard',
      title: 'Team AURA Secured 1st Place with Micro-F₂ = 0.533',
      detail:
        'Demonstrated that well-calibrated Deep Residual MLPs with Asymmetric Loss and multi-seed threshold blending can outperform heavier architectures on structured clinical embeddings.',
    },
    outcomes: [
      'Rank 1 on the PALS TurboTech Build Hackathon 2025 official leaderboard.',
      'Final competition Micro-F₂ score of 0.533 across multi-label clinical embeddings.',
      'Fully reproducible 10-seed PyTorch training, threshold blending, and inference codebase open-sourced on GitHub.',
    ],
  },

  repositories: {
    id: 'repositories',
    heading: 'Open-source competition repository.',
    description: 'Complete PyTorch training, threshold optimization, and ensemble scripts.',
    items: [
      {
        name: 'KAGGLE-ICD10-Classification',
        description:
          'Full `src/` ML pipeline (`train_mlp_upgraded.py`, `optimize_thresholds.py`, `threshold_blender.py`, `generate_submission.py`) and README.',
        href: 'https://github.com/raji-s-dev/KAGGLE-ICD10-Classification',
        visibility: 'Public',
      },
    ],
  },

  demoDocs: {
    id: 'demo',
    heading: 'Documentation & artifacts.',
    description: 'Codebase, methodology abstract, and pretrained model download helpers live on GitHub.',
    items: [
      {
        label: 'GitHub Code',
        title: 'Training & Inference Scripts',
        detail: 'Complete reproducible Python CLI commands and architecture methodology.',
        href: 'https://github.com/raji-s-dev/KAGGLE-ICD10-Classification',
        status: 'Public',
      },
      {
        label: 'Model Weights',
        title: 'Pretrained Checkpoints & Scalers',
        detail: 'Automated download script (`src/download_data.py`) linked inside the repository README.',
        href: 'https://github.com/raji-s-dev/KAGGLE-ICD10-Classification',
        status: 'Downloadable',
      },
      {
        label: 'Recognition',
        title: 'PALS TurboTech Build Hackathon 2025',
        detail: 'Rank 1 Winner · Micro-F₂ = 0.533 · Team AURA.',
        status: 'Rank 1',
      },
    ],
  },

  related: {
    id: 'related',
    heading: 'Explore related engineering work.',
    description: 'Other AI, OCR, and computer vision systems.',
    items: [
      {
        name: 'BLIND',
        category: 'Computer Vision · 2nd Prize',
        summary: 'On-device Flutter + FastAPI + NudeNet privacy camera middleware.',
        href: '/projects/blind',
        accent: 'cyan',
      },
      {
        name: 'GPAmate',
        category: 'AI · OCR · Full-Stack',
        summary: 'GPU-accelerated PaddleOCR batch processor with React & FastAPI.',
        href: '/projects/gpamate',
        accent: 'fuchsia',
      },
      {
        name: 'PolicyBot',
        category: 'Conversational AI UI',
        summary: 'Evidence-grounded policy chat interface presented at All India AI Summit 2026.',
        href: '/projects/policybot',
        accent: 'amber',
      },
    ],
  },

  nav: {
    prev: { label: 'PolicyBot – AI Policy Explorer', href: '/projects/policybot' },
    next: { label: 'BLIND – Privacy Camera Middleware', href: '/projects/blind' },
  },
}
