(() => {
  "use strict";

  const projects = [...document.querySelectorAll(".case")];
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const expandButton = document.querySelector(".expand-all");
  const count = document.querySelector(".result-count");

  function visibleProjects() {
    return projects.filter((project) => !project.hidden);
  }

  function updateExpandButton() {
    const allOpen = visibleProjects().every((project) => project.querySelector("details").open);
    expandButton.textContent = allOpen ? "모두 접기" : "모두 펼치기";
  }

  function applyFilter(area) {
    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === area));
    });
    projects.forEach((project) => {
      project.hidden = area !== "all" && project.dataset.area !== area;
    });
    count.textContent = visibleProjects().length + "개 프로젝트";
    updateExpandButton();
  }

  function revealLinkedProject(hash) {
    const project = projects.find((entry) => "#" + entry.id === hash);
    if (!project) return;
    if (project.hidden) applyFilter("all");
    project.querySelector("details").open = true;
    updateExpandButton();
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  expandButton.addEventListener("click", () => {
    const visible = visibleProjects();
    const open = visible.some((project) => !project.querySelector("details").open);
    visible.forEach((project) => { project.querySelector("details").open = open; });
    updateExpandButton();
  });

  projects.forEach((project) => {
    project.querySelector("details").addEventListener("toggle", updateExpandButton);
  });

  document.querySelectorAll("[data-project-link]").forEach((link) => {
    link.addEventListener("click", () => revealLinkedProject(link.hash));
  });
  window.addEventListener("hashchange", () => revealLinkedProject(window.location.hash));
  document.querySelectorAll("[data-print]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  applyFilter("all");
  revealLinkedProject(window.location.hash);
  document.documentElement.classList.add("enhanced");
  if (document.querySelector(".pdf-link")) {
    document.documentElement.classList.add("site-hosted");
  }
})();
