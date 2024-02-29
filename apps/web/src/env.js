(function (window) {
  process.env = process.env || {};
  window.__env = window.__env || {};
  // window.__env.apiBaseUrl = "http://localhost:3000";
  // window.__env.homepage = "http://localhost:4200";
  // window.__env.loggingService = true;

  window.__env.apiBaseUrl =
    process.env.API_URL || "https://regigrid.themarkhor.tech";
  window.__env.homepage =
    process.env.HOME_PAGE || "https://regigrid.themarkhor.tech";
  window.__env.loggingService =
    (process.env.LOG === "true" ? true : false) || false;
})(this);
