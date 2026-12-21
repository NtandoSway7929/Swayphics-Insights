(function () {
  "use strict";

  var pathways = {
    funding: {
      label: "Funding readiness",
      title: "Review your funding preparation",
      intro: "Answer based on what your business can demonstrate today. These questions cover general preparation, not the rules of a particular funder.",
      questions: [
        { id:"need", title:"Can you explain exactly what the funding would pay for and why the business needs it?", help:"A defined project or business need is more useful than a general request for money.", action:"Write a short funding motivation that connects the amount requested to specific business costs and outcomes." },
        { id:"programme-fit", title:"Have you checked the current eligibility rules for the specific funding programme?", help:"Check applicant type, sector, location, business stage, ownership criteria and exclusions in the programme's current official guidelines.", action:"Read the funder's latest official guidelines and make a requirement-by-requirement eligibility checklist." },
        { id:"registration", title:"Is the business's legal and registration information current and ready where the programme requires it?", help:"Requirements differ. Some programmes accept certain informal or sole-proprietor applicants; others require a registered entity.", action:"Confirm the applicant structure accepted by the programme and update the relevant registration information." },
        { id:"ownership", title:"Can you accurately evidence ownership and control if the programme has ownership or target-group criteria?", help:"Do not assume a headline category is sufficient. Check definitions, thresholds and supporting evidence.", action:"Review the programme's exact ownership definitions and prepare only the evidence it requests." },
        { id:"plan", title:"Do you have a business plan or project plan that explains the market, delivery model and expected results?", help:"The level of detail should match the size and nature of the funding request.", action:"Prepare or update a practical business and project plan, including milestones, costs and delivery responsibilities." },
        { id:"costs", title:"Have you prepared a realistic project budget supported by current quotations or cost evidence where appropriate?", help:"Include the full project cost, eligible and excluded items, taxes and any required contribution.", action:"Build a detailed budget and obtain current supplier quotations for material project costs." },
        { id:"records", title:"Are your financial records sufficiently up to date for the programme's requirements?", help:"This may include management accounts, financial statements, bank statements or cash-flow information.", action:"Bring bookkeeping and financial records up to date and identify which documents the funder actually requires." },
        { id:"forecast", title:"Can you show how the business will manage cash flow during the project and after funding?", help:"For repayable finance, test affordability under cautious assumptions. For grants, consider timing, co-funding and restricted spending.", action:"Prepare a cash-flow forecast with a cautious scenario and identify any repayment or contribution obligations." },
        { id:"compliance", title:"Have you checked relevant tax, licence, regulatory and other compliance requirements?", help:"Only requirements relevant to the applicant, sector and programme apply. Verify status through the proper official channels.", action:"Identify the programme's mandatory compliance checks and resolve gaps before applying." },
        { id:"delivery", title:"Does the business have the people, suppliers, systems and capacity to deliver what the funding would support?", help:"Consider project management, procurement, reporting, milestones and ongoing operations.", action:"Document the delivery plan, responsible people, supplier dependencies and reporting process." }
      ],
      guides: [
        { label:"Prepare your small business for funding", href:"/prepare-small-business-for-funding-south-africa/" },
        { label:"Assess whether a funding opportunity is right for your business", href:"/assess-business-funding-opportunity-south-africa/" },
        { label:"Understand the documents a funder may request", href:"/funding-documents-small-business-south-africa/" }
      ]
    },
    procurement: {
      label: "Procurement readiness",
      title: "Review your tender and supplier preparation",
      intro: "Answer based on your business's current ability to identify, bid for and deliver a procurement opportunity. Individual tender requirements always take precedence.",
      questions: [
        { id:"registration", title:"Are your supplier registrations current on the platforms required for the opportunities you intend to pursue?", help:"This may include the Central Supplier Database and a buyer's own supplier portal. Registration alone does not guarantee invitations or awards.", action:"Identify the relevant buyer platforms and check each registration, profile and renewal requirement." },
        { id:"documents", title:"Can you quickly access the business and compliance documents commonly requested in bids?", help:"Examples may include registration information, tax status, declarations, licences and banking confirmation, depending on the tender.", action:"Create a controlled tender-document checklist and keep required records current and securely stored." },
        { id:"scope", title:"Can you assess a tender or RFQ and identify every mandatory returnable, specification and deadline?", help:"A bid can be disqualified for missing a mandatory requirement even if the price is competitive.", action:"Use a bid/no-bid checklist to extract mandatory criteria, returnables, submission format and deadlines." },
        { id:"capability", title:"Can your business meet the technical specifications and scope of the goods or services requested?", help:"Do not bid for work that the business cannot lawfully or competently deliver.", action:"Map each specification to evidence of your capability, equipment, qualifications or delivery method." },
        { id:"experience", title:"Can you provide relevant examples, references or evidence of previous work where required?", help:"If the business is new, check whether the buyer accepts alternative evidence or subcontracting arrangements.", action:"Prepare concise project examples and confirm what forms of experience evidence the buyer accepts." },
        { id:"pricing", title:"Can you prepare a complete and realistic price that accounts for delivery costs and tender conditions?", help:"Consider materials, labour, transport, insurance, taxes, overheads, payment terms and price validity.", action:"Build a costed pricing model and review the tender's pricing schedule and contractual conditions." },
        { id:"cashflow", title:"Can the business manage the cash-flow gap between starting the work and receiving payment?", help:"Check payment milestones, acceptance processes, supplier terms and working-capital needs.", action:"Prepare a contract cash-flow forecast and identify how the business would finance delivery before payment." },
        { id:"capacity", title:"Can the business deliver the required quantity, quality and timeline if awarded the contract?", help:"Consider staff, equipment, stock, subcontractors, logistics and other current commitments.", action:"Document available capacity and confirm supplier or subcontractor commitments before bidding." },
        { id:"compliance", title:"Have you identified the licences, insurance, health and safety or sector-specific requirements that may apply?", help:"Requirements depend on the buyer, contract and industry. Verify them against the tender documents and applicable rules.", action:"List every mandatory regulatory and contractual requirement and confirm that the business can meet it." },
        { id:"bid-review", title:"Is there a process to review the completed bid before submission and retain proof of submission?", help:"A second-person review can catch omissions, inconsistent figures, unsigned forms and incorrect file formats.", action:"Introduce a final bid review, approval and submission-evidence checklist with clear responsibility." }
      ],
      guides: [
        { label:"National Treasury eTender Portal", href:"https://www.etenders.gov.za/" },
        { label:"Central Supplier Database", href:"https://secure.csd.gov.za/" },
        { label:"City of Johannesburg RFQs and tenders", href:"https://www.joburg.org.za/joburg-for-business/tenders-and-quotations/request-for-quotations/" }
      ]
    }
  };

  var start = document.querySelector(".readiness-start");
  var assessment = document.getElementById("readiness-assessment");
  var results = document.getElementById("readiness-results");
  var form = document.getElementById("readiness-form");
  var counter = document.getElementById("assessment-counter");
  var progressLabel = document.getElementById("assessment-progress-label");
  var progressBar = document.getElementById("assessment-progress-bar");
  var pathwayLabel = document.getElementById("assessment-pathway-label");
  var assessmentTitle = document.getElementById("assessment-title");
  var assessmentIntro = document.getElementById("assessment-intro");
  var questionText = document.getElementById("question-text");
  var questionHelp = document.getElementById("question-help");
  var validation = document.getElementById("readiness-validation");
  var previous = document.getElementById("previous-question");
  var next = document.getElementById("next-question");
  var scoreNode = document.getElementById("results-score");
  var bandNode = document.getElementById("results-band");
  var summaryNode = document.getElementById("results-summary");
  var actionsNode = document.getElementById("results-actions");
  var strengthsNode = document.getElementById("results-strengths");
  var guidesNode = document.getElementById("results-guides");
  var resultStatus = document.getElementById("results-status");
  var copyButton = document.getElementById("copy-results");
  var restartButton = document.getElementById("restart-assessment");
  var currentPathway = null;
  var currentIndex = 0;
  var answers = {};
  var currentPlan = "";

  function element(tag, text) {
    var node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function renderQuestion() {
    var questions = pathways[currentPathway].questions;
    var question = questions[currentIndex];
    counter.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
    var percent = Math.round(((currentIndex + 1) / questions.length) * 100);
    progressLabel.textContent = "Step " + (currentIndex + 1) + " of " + questions.length;
    progressBar.style.width = percent + "%";
    progressBar.parentElement.setAttribute("aria-valuenow", String(currentIndex + 1));
    pathwayLabel.textContent = pathways[currentPathway].label;
    assessmentTitle.textContent = pathways[currentPathway].title;
    assessmentIntro.textContent = pathways[currentPathway].intro;
    questionText.textContent = question.title;
    questionHelp.textContent = question.help;
    questionText.focus();
    validation.textContent = "";
    previous.disabled = currentIndex === 0;
    next.textContent = currentIndex === questions.length - 1 ? "View my action plan" : "Next question";

    var options = document.getElementById("question-options");
    options.replaceChildren();
    [
      { value:"2", label:"In place" },
      { value:"1", label:"In progress" },
      { value:"0", label:"Not yet" },
      { value:"unsure", label:"Not sure" }
    ].forEach(function (option) {
      var label = document.createElement("label");
      var input = document.createElement("input");
      var span = element("span", option.label);
      input.type = "radio";
      input.name = "readiness-answer";
      input.value = option.value;
      input.required = true;
      if (answers[question.id] === option.value) input.checked = true;
      label.appendChild(input);
      label.appendChild(span);
      options.appendChild(label);
    });
  }

  function addGuide(label, href) {
    var link = element("a", label);
    link.href = href;
    if (/^https:\/\//.test(href)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    guidesNode.appendChild(link);
  }

  function completeAssessment() {
    var data = pathways[currentPathway];
    var score = 0;
    var actions = [];
    var strengths = [];
    var planLines = [
      "Swayphics Insights | " + data.label,
      "Preparation indicator: pending",
      "",
      "Priority actions:"
    ];

    data.questions.forEach(function (question) {
      var answer = answers[question.id];
      if (answer === "2") {
        score += 2;
        strengths.push(question.title);
      } else {
        if (answer === "1") score += 1;
        actions.push({
          title: question.action,
          status: answer === "1" ? "In progress" : answer === "unsure" ? "Needs checking" : "Not yet started"
        });
      }
    });

    var band;
    var heading;
    var summary;
    if (score <= 7) {
      band = "Foundations to build";
      heading = "Start with the essential foundations";
      summary = "Your answers indicate that several preparation steps are not yet in place or need checking. Focus on the mandatory requirements and the practical gaps below before committing time or money to an application.";
    } else if (score <= 14) {
      band = "Developing preparation";
      heading = "Close the gaps before you proceed";
      summary = "You have some useful preparation in place, but several areas still need attention. Work through the actions below and compare them with the specific opportunity's current requirements.";
    } else {
      band = "Preparation indicators in place";
      heading = "A stronger preparation base";
      summary = "Most of the preparation steps in this general checklist are in place according to your answers. This does not establish eligibility. Check every mandatory requirement for the specific opportunity before applying.";
    }

    scoreNode.textContent = score + " / 20";
    bandNode.textContent = band;
    var resultsTitle = document.getElementById("results-title");
    resultsTitle.textContent = heading;
    summaryNode.textContent = summary;
    actionsNode.replaceChildren();
    strengthsNode.replaceChildren();

    if (!actions.length) {
      actionsNode.appendChild(element("li", "No gaps were selected in this checklist. Review the specific programme or tender requirements again before submission."));
    } else {
      actions.forEach(function (action) {
        var item = element("li", action.title + " (" + action.status + ")");
        actionsNode.appendChild(item);
        planLines.push((planLines.length - 3) + ". " + action.title + " [" + action.status + "]");
      });
    }
    if (!strengths.length) {
      strengthsNode.appendChild(element("li", "No areas were marked fully in place. Start with the priority actions."));
    } else {
      strengths.slice(0, 5).forEach(function (strength) {
        strengthsNode.appendChild(element("li", strength));
      });
    }

    guidesNode.replaceChildren();
    data.guides.forEach(function (guide) { addGuide(guide.label, guide.href); });
    planLines[1] = "Preparation indicator: " + score + " / 20 (" + band + ")";
    planLines.push("", "This is an educational self-assessment, not an eligibility decision or probability of success.");
    currentPlan = planLines.join("\n");
    assessment.hidden = true;
    results.hidden = false;
    resultsTitle.focus();
    results.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start" });
  }

  document.querySelectorAll("[data-pathway]").forEach(function (button) {
    button.addEventListener("click", function () {
      currentPathway = button.getAttribute("data-pathway");
      currentIndex = 0;
      answers = {};
      document.querySelectorAll("[data-pathway]").forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });
      start.hidden = true;
      results.hidden = true;
      assessment.hidden = false;
      renderQuestion();
      assessment.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start" });
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var selected = form.querySelector('input[name="readiness-answer"]:checked');
    if (!selected) {
      validation.textContent = "Choose an answer before continuing.";
      return;
    }
    var question = pathways[currentPathway].questions[currentIndex];
    answers[question.id] = selected.value;
    if (currentIndex === pathways[currentPathway].questions.length - 1) {
      completeAssessment();
    } else {
      currentIndex += 1;
      renderQuestion();
    }
  });

  previous.addEventListener("click", function () {
    if (currentIndex === 0) return;
    var selected = form.querySelector('input[name="readiness-answer"]:checked');
    if (selected) answers[pathways[currentPathway].questions[currentIndex].id] = selected.value;
    currentIndex -= 1;
    renderQuestion();
  });

  copyButton.addEventListener("click", async function () {
    if (!currentPlan) return;
    try {
      await navigator.clipboard.writeText(currentPlan);
      resultStatus.textContent = "Your action plan has been copied.";
    } catch (error) {
      resultStatus.textContent = "Copy is unavailable in this browser. You can select and copy the action plan from the results.";
    }
  });

  restartButton.addEventListener("click", function () {
    currentPathway = null;
    currentIndex = 0;
    answers = {};
    currentPlan = "";
    results.hidden = true;
    assessment.hidden = true;
    start.hidden = false;
    document.getElementById("pathway-title").focus();
    document.querySelectorAll("[data-pathway]").forEach(function (item) { item.setAttribute("aria-pressed", "false"); });
    resultStatus.textContent = "";
    start.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start" });
  });
})();