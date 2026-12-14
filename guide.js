import {
  boardEaseScreenshots,
  demoSlides,
  phpMyAdminScreenshots,
  presentationImages,
  stepGuides,
} from "./src/data.js";

const app = document.querySelector("#guide-app");
const imageViewer = document.querySelector("#image-viewer");
const viewerImage = imageViewer.querySelector("img");
const viteBaseUrl = import.meta.env?.BASE_URL;

const state = {
  slideIndex: 0,
  stepIndex: 0,
  imageVariant: 0,
  source: "",
  completed: demoSlides.map(() => []),
  copyStatus: "",
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function assetUrl(source) {
  const relativePath = source.replace(/^\/+/, "");
  if (viteBaseUrl !== undefined) {
    return new URL(`${viteBaseUrl}${relativePath}`, window.location.origin).href;
  }
  return new URL(`public/${relativePath}`, document.baseURI).href;
}

function getScreenshotItem(visual, stepIndex) {
  const itemByVisual = {
    ddl: stepIndex + 1,
    dml: [7, 8, 9][stepIndex],
    dql: [10, 11, 12, 13, 14, 15, 16, 17, null][stepIndex],
    savedView: stepIndex + 18,
    procedure: 20,
  };
  return itemByVisual[visual] ?? null;
}

function getCurrentView(slide, detail) {
  const itemNumber = getScreenshotItem(slide.visual, state.stepIndex);
  const databaseScreenshots = itemNumber ? phpMyAdminScreenshots[itemNumber - 1] : null;
  const appScreenshot = detail.appScreenshot ? boardEaseScreenshots[detail.appScreenshot] : null;
  const reportScreenshot = ["erd", "closing"].includes(slide.visual) ? presentationImages[0] : null;

  if (!state.source) {
    state.source = databaseScreenshots ? "database" : appScreenshot ? "app" : reportScreenshot ? "report" : "";
  }

  const image = state.source === "database"
    ? databaseScreenshots?.[state.imageVariant === 0 ? "input" : "output"]
    : state.source === "app"
      ? appScreenshot
      : state.source === "report"
        ? reportScreenshot
        : null;

  return { itemNumber, databaseScreenshots, appScreenshot, reportScreenshot, image };
}

function render() {
  const slide = demoSlides[state.slideIndex];
  const detail = stepGuides[slide.visual]?.[state.stepIndex] ?? {};
  const stepCount = slide.steps.length;
  const doneSteps = state.completed[state.slideIndex];
  const completedCount = doneSteps.filter(Boolean).length;
  const currentStepIsDone = Boolean(doneSteps[state.stepIndex]);
  const { itemNumber, databaseScreenshots, appScreenshot, reportScreenshot, image } = getCurrentView(slide, detail);
  const plannedSeconds = demoSlides.reduce((total, item) => {
    const [itemMinutes, itemSeconds] = item.duration.split(":").map(Number);
    return total + itemMinutes * 60 + itemSeconds;
  }, 0);
  const elapsedSeconds = demoSlides.slice(0, state.slideIndex).reduce((total, item) => {
    const [itemMinutes, itemSeconds] = item.duration.split(":").map(Number);
    return total + itemMinutes * 60 + itemSeconds;
  }, 0);
  const formatTime = (value) => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
  const sourceButtons = [
    ...(appScreenshot ? [{ id: "app", label: "APP SCREEN" }] : []),
    ...(databaseScreenshots ? [{ id: "database", label: "PHPMYADMIN" }] : []),
    ...(reportScreenshot ? [{ id: "report", label: "REPORT ERD" }] : []),
  ];
  const imageName = image?.label
    ?? (state.source === "database" && itemNumber ? `Item ${String(itemNumber).padStart(2, "0")} · phpMyAdmin` : "Presenter instruction");
  const showImageSwitch = state.source === "database" && databaseScreenshots;

  app.innerHTML = `
    <div class="guide-progress" aria-hidden="true">
      <span style="width:${((state.slideIndex + 1) / demoSlides.length) * 100}%"></span>
    </div>
    <header class="guide-heading">
      <div class="guide-heading-copy">
        <div class="guide-kicker">STATION ${String(state.slideIndex + 1).padStart(2, "0")} · ${escapeHtml(slide.chapter)}</div>
        <h1>${escapeHtml(slide.title)}</h1>
      </div>
      <div class="guide-time">≈ ${escapeHtml(slide.duration)} · ${formatTime(elapsedSeconds)} / ${formatTime(plannedSeconds)}</div>
    </header>

    <section class="guide-content" aria-label="Presenter instructions">
      <div class="evidence-column">
        <div class="evidence-topline">
          <span class="evidence-label">${state.source === "database" ? "PHPMYADMIN SCREENSHOT" : state.source === "app" ? "BOARDEASE APP SCREEN" : state.source === "report" ? "REPORT EVIDENCE" : "WHAT TO SHOW"}</span>
          <span class="evidence-name">${escapeHtml(imageName)}</span>
        </div>
        <div class="evidence-frame">
          ${image
            ? `<img class="evidence-image" src="${escapeHtml(assetUrl(image.src))}" alt="${escapeHtml(image.label)}" />`
            : `<div class="evidence-empty">${escapeHtml(detail.show ?? "Follow the step instructions on the right.")}</div>`}
          ${image ? `<button class="evidence-zoom" type="button" data-action="zoom">Enlarge screenshot</button>` : ""}
        </div>
        <div class="evidence-controls">
          <div class="source-switch" aria-label="Screenshot source">
            ${sourceButtons.map(({ id, label }) => `
              <button type="button" data-action="source" data-source="${id}" aria-pressed="${state.source === id}">${label}</button>
            `).join("")}
          </div>
          ${showImageSwitch ? `
            <div class="image-switch" aria-label="Choose phpMyAdmin screenshot">
              <button type="button" data-action="variant" data-variant="0" aria-pressed="${state.imageVariant === 0}">INPUT</button>
              <button type="button" data-action="variant" data-variant="1" aria-pressed="${state.imageVariant === 1}">OUTPUT</button>
            </div>
          ` : ""}
        </div>
      </div>

      <aside class="instruction-column" aria-label="Step-by-step guide">
        <section class="member-card">
          <div class="guide-member-part">${escapeHtml(slide.part)}</div>
          <div class="member-name-row">
            <strong>${escapeHtml(slide.speaker)}</strong>
            <span class="guide-step-count">${completedCount}/${stepCount} done</span>
          </div>
          <div class="member-role">${escapeHtml(slide.cue)}</div>
        </section>

        <div class="instruction-heading">
          <h2>Follow these steps</h2>
          <span class="guide-step-count">STEP ${String(state.stepIndex + 1).padStart(2, "0")} / ${String(stepCount).padStart(2, "0")}</span>
        </div>
        <ol class="step-list">
          ${slide.steps.map((step, index) => `
            <li>
              <button type="button" data-action="step" data-step="${index}" aria-current="${index === state.stepIndex ? "step" : "false"}">
                <span class="step-number">${String(index + 1).padStart(2, "0")}</span>
                <span class="step-copy">${escapeHtml(step)}</span>
                <span class="step-done-mark" aria-label="${doneSteps[index] ? "Done" : ""}">${doneSteps[index] ? "✓" : ""}</span>
              </button>
            </li>
          `).join("")}
        </ol>

        <section class="detail-card">
          <span class="guide-meta-label">DO / SHOW</span>
          <p>${escapeHtml(detail.show ?? slide.steps[state.stepIndex])}</p>
        </section>
        ${detail.verify ? `
          <section class="detail-card verify-card">
            <span class="guide-meta-label">CHECK BEFORE CONTINUING</span>
            <p>${escapeHtml(detail.verify)}</p>
          </section>
        ` : ""}
        <section class="detail-card say-card">
          <span class="guide-meta-label">WHAT TO SAY · ${escapeHtml(slide.speaker)}</span>
          <p>“${escapeHtml(slide.say)}”</p>
        </section>
        ${detail.query ? `
          <section class="sql-card">
            <div class="sql-heading">
              <span>${escapeHtml(detail.queryLabel ?? "SQL TO RUN")}</span>
              <button class="copy-button" type="button" data-action="copy">COPY SQL</button>
            </div>
            <pre><code>${escapeHtml(detail.query)}</code></pre>
            <span class="sql-hint">${escapeHtml(detail.note ?? "Run SQL only in the BoardEase example database.")}</span>
            ${state.copyStatus ? `<span class="copy-status" role="status">${escapeHtml(state.copyStatus)}</span>` : ""}
          </section>
        ` : ""}
        ${detail.note && detail.query ? "" : detail.note ? `
          <section class="detail-card">
            <span class="guide-meta-label">NOTE</span>
            <p>${escapeHtml(detail.note)}</p>
          </section>
        ` : ""}
        <div class="step-actions">
          <button type="button" data-action="previous-step" ${state.stepIndex === 0 ? "disabled" : ""}>← PREVIOUS STEP</button>
          <button type="button" data-action="mark-done">${currentStepIsDone ? "✓ DONE" : "MARK DONE"}</button>
          <button type="button" data-action="next-step" ${state.stepIndex === stepCount - 1 ? "disabled" : ""}>NEXT STEP →</button>
        </div>
      </aside>
    </section>

    <nav class="slide-navigation" aria-label="Presentation slides">
      <button class="slide-nav-button" type="button" data-action="previous-slide" ${state.slideIndex === 0 ? "disabled" : ""}>← PREVIOUS SLIDE</button>
      <div class="nav-center">
        <span class="slide-index">${String(state.slideIndex + 1).padStart(2, "0")} / ${String(demoSlides.length).padStart(2, "0")}</span>
        <div class="slide-dots">
          ${demoSlides.map((item, index) => `
            <button type="button" data-action="go-slide" data-slide="${index}" aria-label="Go to slide ${index + 1}: ${escapeHtml(item.title)}" aria-current="${index === state.slideIndex ? "step" : "false"}"></button>
          `).join("")}
        </div>
      </div>
      <button class="slide-nav-button next" type="button" data-action="next-slide" ${state.slideIndex === demoSlides.length - 1 ? "disabled" : ""}>NEXT SLIDE →</button>
    </nav>
  `;

  app.querySelectorAll('[data-action]:not([data-action="zoom"])').forEach((button) => {
    button.addEventListener("click", handleAction);
  });

  const zoomButton = app.querySelector('[data-action="zoom"]');
  if (zoomButton && image) {
    zoomButton.addEventListener("click", () => {
      viewerImage.src = assetUrl(image.src);
      viewerImage.alt = image.label;
      imageViewer.showModal();
    });
  }
}

function handleAction(event) {
  const button = event.currentTarget;
  const action = button.dataset.action;
  const slide = demoSlides[state.slideIndex];
  const detail = stepGuides[slide.visual]?.[state.stepIndex] ?? {};

  if (action === "previous-slide") {
    state.slideIndex = Math.max(0, state.slideIndex - 1);
    state.stepIndex = 0;
    state.source = "";
    state.imageVariant = 0;
  } else if (action === "next-slide") {
    state.slideIndex = Math.min(demoSlides.length - 1, state.slideIndex + 1);
    state.stepIndex = 0;
    state.source = "";
    state.imageVariant = 0;
  } else if (action === "go-slide") {
    state.slideIndex = Number(button.dataset.slide);
    state.stepIndex = 0;
    state.source = "";
    state.imageVariant = 0;
  } else if (action === "step") {
    state.stepIndex = Number(button.dataset.step);
    state.source = "";
    state.imageVariant = 0;
    state.copyStatus = "";
  } else if (action === "previous-step") {
    state.stepIndex = Math.max(0, state.stepIndex - 1);
    state.source = "";
    state.imageVariant = 0;
    state.copyStatus = "";
  } else if (action === "next-step") {
    state.stepIndex = Math.min(slide.steps.length - 1, state.stepIndex + 1);
    state.source = "";
    state.imageVariant = 0;
    state.copyStatus = "";
  } else if (action === "source") {
    state.source = button.dataset.source;
    state.imageVariant = detail.databaseVariant ?? 0;
  } else if (action === "variant") {
    state.imageVariant = Number(button.dataset.variant);
  } else if (action === "mark-done") {
    state.completed[state.slideIndex][state.stepIndex] = !state.completed[state.slideIndex][state.stepIndex];
  } else if (action === "copy") {
    copyQuery(detail.query);
    return;
  }

  render();
}

function copyQuery(query) {
  if (!query) return;
  if (!navigator.clipboard?.writeText) {
    state.copyStatus = "Clipboard unavailable here. Select the SQL text and copy it manually.";
    render();
    return;
  }
  navigator.clipboard.writeText(query)
    .then(() => {
      state.copyStatus = "SQL copied.";
      render();
    })
    .catch(() => {
      state.copyStatus = "Could not copy automatically. Select the SQL text and copy it manually.";
      render();
    });
}

document.addEventListener("keydown", (event) => {
  if (imageViewer.open || event.altKey || event.ctrlKey || event.metaKey) return;
  const target = event.target;
  if (target instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
  if (event.key === "ArrowLeft") {
    state.slideIndex = Math.max(0, state.slideIndex - 1);
  } else if (event.key === "ArrowRight") {
    state.slideIndex = Math.min(demoSlides.length - 1, state.slideIndex + 1);
  } else {
    return;
  }
  state.stepIndex = 0;
  state.source = "";
  state.imageVariant = 0;
  render();
});

imageViewer.querySelector(".viewer-close").addEventListener("click", () => imageViewer.close());
imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) imageViewer.close();
});

render();
