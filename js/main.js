document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const tabGroups = document.querySelectorAll('[data-tab-group]');
  tabGroups.forEach((group) => {
    const buttons = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        buttons.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');
        const targetPanel = group.querySelector(`#${targetId}`);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });
  });

  const timelineData = {
    '1950': {
      year: '1950 — Foundations',
      title: 'Alan Turing & The Imitation Game',
      body: 'British mathematician Alan Turing published "Computing Machinery and Intelligence" in the journal Mind. He proposed the Turing Test to evaluate whether a machine can exhibit intelligent behavior indistinguishable from a human.'
    },
    '1956': {
      year: '1956 — Birth of the Field',
      title: 'The Dartmouth Conference & Logic Theorist',
      body: 'John McCarthy coined the term "Artificial Intelligence" at the first AI conference at Dartmouth College. Later that year, Allen Newell, J.C. Shaw, and Herbert Simon created the Logic Theorist, widely recognized as the first running AI program.'
    },
    '1967': {
      year: '1967–1990s — Early Neural Nets & Winters',
      title: 'Perceptrons & Expert Systems',
      body: 'Frank Rosenblatt built the Mark 1 Perceptron, an early neural network that learned through trial and error. Over the following decades, periods of high optimism alternated with "AI Winters" when computing power and data could not yet match expectations.'
    },
    '2012': {
      year: '2012–2017 — Deep Learning & Transformers',
      title: 'GPU Acceleration & Modern Architectures',
      body: 'Advances in graphics processing units (GPUs) and large datasets enabled deep neural networks to excel at image recognition and language translation, culminating in the Transformer architecture that powers modern language models.'
    },
    '2022': {
      year: '2022–Present — Generative & Reasoning AI',
      title: 'Large Language Models & Multimodal Systems',
      body: 'Publicly accessible generative AI models such as ChatGPT (late 2022) and newer iterative reasoning models brought AI into classrooms, hospitals, and offices worldwide, while sharply reducing inference costs.'
    }
  };

  const timelineBtns = document.querySelectorAll('.timeline-btn');
  const timelineYear = document.getElementById('timeline-year');
  const timelineTitle = document.getElementById('timeline-title');
  const timelineBody = document.getElementById('timeline-body');

  if (timelineBtns.length && timelineYear && timelineTitle && timelineBody) {
    timelineBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-year');
        const entry = timelineData[key];
        if (!entry) return;

        timelineBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        timelineYear.textContent = entry.year;
        timelineTitle.textContent = entry.title;
        timelineBody.textContent = entry.body;
      });
    });
  }

  const riskData = {
    unacceptable: {
      title: 'Unacceptable Risk (Banned)',
      tag: 'Prohibited since Feb 2025',
      summary: 'AI systems considered a clear threat to safety, livelihoods, and fundamental rights are banned in the European Union.',
      examples: [
        'Social scoring systems classifying people by behavior or socioeconomic status',
        'Harmful AI-based manipulation or exploitation of vulnerable groups',
        'Untargeted scraping of the internet or CCTV to build facial recognition databases',
        'Emotion recognition in workplaces and educational institutions'
      ]
    },
    high: {
      title: 'High Risk (Strictly Regulated)',
      tag: 'Mandatory Assessment & Oversight',
      summary: 'AI systems that can seriously affect health, safety, or fundamental rights must pass strict requirements before and after deployment.',
      examples: [
        'AI safety components in critical infrastructure (transport, energy) and medical devices',
        'AI used in education admissions, grading, or vocational training',
        'AI used in employment, hiring, and worker management',
        'Requires risk management, high-quality data, documentation, and human oversight'
      ]
    },
    limited: {
      title: 'Transparency Risk (Disclosure Required)',
      tag: 'Clear Labeling Rules',
      summary: 'Systems like chatbots and generative AI must inform users that they are interacting with AI or viewing AI-generated media.',
      examples: [
        'AI-generated or manipulated images, audio, and video (deepfakes) must be clearly labeled',
        'General-purpose AI (GPAI) models must publish summaries of copyrighted training data',
        'Models must be designed to prevent generating illegal content'
      ]
    },
    minimal: {
      title: 'Minimal or No Risk (Unrestricted)',
      tag: 'Vast Majority of AI',
      summary: 'Everyday AI applications that pose negligible risk to rights or safety face no new legal restrictions under the EU AI Act.',
      examples: [
        'Email spam filters',
        'AI-enabled video games and recommendation engines',
        'Basic spell-checkers and inventory optimization tools'
      ]
    }
  };

  const riskBtns = document.querySelectorAll('.risk-btn');
  const riskTitle = document.getElementById('risk-title');
  const riskSummary = document.getElementById('risk-summary');
  const riskExamples = document.getElementById('risk-examples');

  if (riskBtns.length && riskTitle && riskSummary && riskExamples) {
    riskBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const level = btn.getAttribute('data-risk');
        const info = riskData[level];
        if (!info) return;

        riskBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        riskTitle.textContent = info.title;
        riskSummary.textContent = info.summary;
        riskExamples.innerHTML = info.examples.map((ex) => `<li>${ex}</li>`).join('');
      });
    });
  }

  const quizQuestions = [
    {
      q: '1. Who published the 1950 paper "Computing Machinery and Intelligence" introducing the Turing Test?',
      options: ['John McCarthy', 'Alan Turing', 'Frank Rosenblatt'],
      answer: 1,
      explain: 'Alan Turing published "Computing Machinery and Intelligence" in 1950, proposing the Imitation Game (Turing Test).'
    },
    {
      q: '2. According to the Stanford HAI 2025 AI Index, how many AI-enabled medical devices did the FDA approve in 2023?',
      options: ['6 devices', '223 devices', '1,500 devices'],
      answer: 1,
      explain: 'FDA approvals of AI-enabled medical devices rose from 6 in 2015 to 223 in 2023.'
    },
    {
      q: '3. According to the IMF (2024), roughly what percentage of global employment is exposed to AI?',
      options: ['About 10%', 'Almost 40%', 'About 85%'],
      answer: 1,
      explain: 'The IMF estimates almost 40% of global employment is exposed to AI (around 60% in advanced economies).'
    },
    {
      q: '4. Which global organization adopted the first worldwide standard on AI Ethics across 194 member states in 2021?',
      options: ['UNESCO', 'NASA', 'FIFA'],
      answer: 0,
      explain: 'UNESCO adopted the Recommendation on the Ethics of Artificial Intelligence in 2021 across all 194 member states.'
    },
    {
      q: '5. Under the EU AI Act, how are AI systems like social scoring classified?',
      options: ['Minimal Risk', 'High Risk', 'Unacceptable Risk (Banned)'],
      answer: 2,
      explain: 'Social scoring is classified as Unacceptable Risk and has been prohibited under the EU AI Act since February 2025.'
    }
  ];

  const quizContainer = document.getElementById('ai-quiz');
  if (quizContainer) {
    let currentIdx = 0;
    let score = 0;

    const renderQuestion = () => {
      if (currentIdx >= quizQuestions.length) {
        quizContainer.innerHTML = `
          <h3>Quiz Complete!</h3>
          <p class="lead">You scored <strong>${score} out of ${quizQuestions.length}</strong>.</p>
          <p style="color: var(--text-secondary); margin-bottom: 1.25rem;">
            ${score >= 4 ? 'Excellent work! You are ready to present and explain this research project.' : 'Good effort! Review the sections above and try again to master every topic.'}
          </p>
          <button type="button" class="btn btn-primary" id="quiz-restart">Retake Quiz</button>
        `;
        document.getElementById('quiz-restart').addEventListener('click', () => {
          currentIdx = 0;
          score = 0;
          renderQuestion();
        });
        return;
      }

      const item = quizQuestions[currentIdx];
      quizContainer.innerHTML = `
        <div class="timeline-year">Question ${currentIdx + 1} of ${quizQuestions.length}</div>
        <h3>${item.q}</h3>
        <div class="quiz-options">
          ${item.options.map((opt, idx) => `<button type="button" class="quiz-option" data-idx="${idx}">${opt}</button>`).join('')}
        </div>
        <div class="quiz-feedback" id="quiz-feedback"></div>
        <button type="button" class="btn btn-outline" id="quiz-next" style="display:none; margin-top: 0.75rem;">Next Question &rarr;</button>
      `;

      const optionBtns = quizContainer.querySelectorAll('.quiz-option');
      const feedback = document.getElementById('quiz-feedback');
      const nextBtn = document.getElementById('quiz-next');

      optionBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const chosen = Number(btn.getAttribute('data-idx'));
          optionBtns.forEach((b) => (b.disabled = true));

          if (chosen === item.answer) {
            btn.classList.add('correct');
            score += 1;
            feedback.innerHTML = `<span style="color: var(--success); font-weight: 600;">Correct!</span> ${item.explain}`;
          } else {
            btn.classList.add('incorrect');
            optionBtns[item.answer].classList.add('correct');
            feedback.innerHTML = `<span style="color: var(--danger); font-weight: 600;">Not quite.</span> ${item.explain}`;
          }

          nextBtn.style.display = 'inline-flex';
        });
      });

      nextBtn.addEventListener('click', () => {
        currentIdx += 1;
        renderQuestion();
      });
    };

    renderQuestion();
  }
});
