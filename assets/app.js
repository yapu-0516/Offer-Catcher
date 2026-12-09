(function () {
  "use strict";

  var Store = window.OfferStore;
  var STATUSES = Store.STATUSES;
  var STATUS_MAP = Object.fromEntries(
    STATUSES.map(function (status) {
      return [status.id, status];
    })
  );
  var OFFER_CRITERIA = Store.OFFER_CRITERIA;
  var DEFAULT_OFFER_WEIGHTS = Store.DEFAULT_OFFER_WEIGHTS;

  var ROUTES = {
    dashboard: { title: "今日工作台", eyebrow: "求职总览", icon: "home" },
    applications: { title: "投递看板", eyebrow: "进度管理", icon: "kanban" },
    resumes: { title: "简历版本库", eyebrow: "材料管理", icon: "file" },
    interviews: { title: "面试与复盘", eyebrow: "准备记录", icon: "mic" },
    offers: { title: "Offer 决策台", eyebrow: "多 Offer 取舍", icon: "scale" },
    assistant: { title: "AI 求职教练", eyebrow: "简历、岗位与面试", icon: "sparkles" },
    data: { title: "数据与设置", eyebrow: "个人资料与备份", icon: "chart" },
  };

  var ICONS = {
    home: '<path d="M3 10.8 12 3l9 7.8"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
    kanban:
      '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/><path d="M5.7 8h1.6M11.7 8h1.6M17.7 8h1.6"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
    sparkles:
      '<path d="m12 3-1.2 3.2L8 7.5l2.8 1.3L12 12l1.2-3.2L16 7.5l-2.8-1.3Z"/><path d="m5 12-.8 2.2L2 15l2.2.8L5 18l.8-2.2L8 15l-2.2-.8Z"/><path d="m18.5 13-.8 2.2-2.2.8 2.2.8.8 2.2.8-2.2 2.2-.8-2.2-.8Z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v5M14 11v5"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.6 14.2A8.5 8.5 0 0 1 9.8 3.4a8.5 8.5 0 1 0 10.8 10.8Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/><path d="M18 12h.01"/>',
    settings:
      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
    brain: '<path d="M9.5 4A3.5 3.5 0 0 0 6 7.5a3.4 3.4 0 0 0-1.4 6.2A3.5 3.5 0 0 0 8 19h1.5V4Z"/><path d="M14.5 4A3.5 3.5 0 0 1 18 7.5a3.4 3.4 0 0 1 1.4 6.2A3.5 3.5 0 0 1 16 19h-1.5V4Z"/><path d="M9.5 9H7M14.5 9H17M10 14H8M14 14h2"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    warning: '<path d="M10.3 3.7 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    scale:
      '<path d="m16 16 3-8 3 8a5 5 0 0 1-6 0ZM2 16l3-8 3 8a5 5 0 0 1-6 0ZM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    play: '<path d="M7 5.5v13l11-6.5Z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    server:
      '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
    database:
      '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    workflow:
      '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4a3 3 0 0 1 3 3v4"/>',
  };

  function icon(name, className) {
    var paths = ICONS[name] || ICONS.info;
    return (
      '<svg class="' +
      (className || "") +
      '" aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      paths +
      "</svg>"
    );
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/\n/g, "&#10;");
  }

  function nl2br(value) {
    return escapeHtml(value).replace(/\n/g, "<br>");
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function todayIso() {
    var date = new Date();
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");
  }

  function parseLocalDate(value) {
    if (!value) return null;
    var date = new Date(value + "T12:00:00");
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function formatDate(value, options) {
    var date = parseLocalDate(value);
    if (!date) return "未设置";
    return new Intl.DateTimeFormat("zh-CN", options || {
      month: "2-digit",
      day: "2-digit",
    }).format(date);
  }

  function formatFullDate(value) {
    var date = parseLocalDate(value);
    if (!date) return "未设置";
    return new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  }

  function daysUntil(value) {
    var date = parseLocalDate(value);
    if (!date) return null;
    var today = new Date();
    today.setHours(12, 0, 0, 0);
    return Math.round((date.getTime() - today.getTime()) / 86400000);
  }

  function dueLabel(dateValue) {
    var days = daysUntil(dateValue);
    if (days === null) return { label: "未设日期", className: "" };
    if (days < 0) return { label: "逾期 " + Math.abs(days) + " 天", className: "is-overdue" };
    if (days === 0) return { label: "今天", className: "is-soon" };
    if (days === 1) return { label: "明天", className: "is-soon" };
    if (days <= 7) return { label: days + " 天后", className: "is-soon" };
    return { label: formatDate(dateValue), className: "" };
  }

  function weekAgoIso() {
    var date = new Date();
    date.setDate(date.getDate() - 7);
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");
  }

  var state = Store.load();
  var ui = {
    route: getRoute(),
    appSearch: "",
    appStatus: "all",
    appSort: "updated",
    resumeSearch: "",
    interviewFilter: "all",
    commandQuery: "",
    compareIds: [],
    aiTab: "resume",
    aiDraft: {
      resumeId: "",
      jd: "",
      company: "",
      role: "",
      writingType: "self",
      interviewType: "业务面",
      prompt: "",
      output: "",
      outputTitle: "",
      generating: false,
      followup: "",
      history: [],
    },
    dragApplicationId: "",
    mock: {
      count: 3,
      transcript: [],
      answers: 0,
      apiMessages: [],
      generating: false,
      done: false,
      stopped: false,
      lastAnswer: "",
    },
  };
  var initialHashParts = window.location.hash.replace(/^#\/?/, "").split("/");
  if (
    initialHashParts[0] === "assistant" &&
    ["resume", "job", "writing", "interview", "mock"].includes(initialHashParts[1])
  ) {
    ui.aiTab = initialHashParts[1];
  }

  var appRoot = document.getElementById("app");
  var primaryNav = document.getElementById("primaryNav");
  var mainContent = document.getElementById("mainContent");
  var pageTitle = document.getElementById("pageTitle");
  var pageEyebrow = document.getElementById("pageEyebrow");
  // 首页问候语是 h1；顶栏标题元素在首页降级为 div，避免隐藏的 h1 遮蔽可见的 h1
  function syncPageTitleTag(route) {
    var want = route === "dashboard" ? "div" : "h1";
    if (pageTitle.tagName.toLowerCase() !== want) {
      var el = document.createElement(want);
      el.id = "pageTitle";
      el.textContent = pageTitle.textContent;
      pageTitle.replaceWith(el);
      pageTitle = el;
    }
  }
  var todayStamp = document.getElementById("todayStamp");
  var commandButton = document.getElementById("commandButton");
  var themeButton = document.getElementById("themeButton");
  var mobileMenuButton = document.getElementById("mobileMenuButton");
  var quickAddButton = document.getElementById("quickAddButton");
  var sidebar = document.getElementById("sidebar");
  var drawerBackdrop = document.getElementById("drawerBackdrop");
  var modalRoot = document.getElementById("modalRoot");
  var toastRegion = document.getElementById("toastRegion");
  var liveRegion = document.getElementById("liveRegion");
  var lastFocusedElement = null;
  var aiAbortController = null;
  var aiTimedOut = false;
  var mockAbortController = null;
  var mockTimedOut = false;

  function getRoute() {
    var route = window.location.hash.replace(/^#\/?/, "").split("/")[0];
    return ROUTES[route] ? route : "dashboard";
  }

  function saveState(message) {
    try {
      state = Store.save(state);
      if (message) showToast(message);
    } catch (error) {
      showToast(error && error.message ? error.message : "保存失败，请检查浏览器存储空间", "error");
      throw error;
    }
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.settings.theme;
    themeButton.innerHTML = icon(state.settings.theme === "dark" ? "sun" : "moon");
    themeButton.setAttribute(
      "aria-label",
      state.settings.theme === "dark" ? "切换到浅色主题" : "切换到深色主题"
    );
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        state.settings.theme === "dark" ? "#0f0f0f" : "#ffffff"
      );
    }
  }

  function renderTodayStamp() {
    todayStamp.textContent = new Intl.DateTimeFormat("zh-CN", {
      month: "long",
      day: "numeric",
      weekday: "short",
    }).format(new Date());
  }

  function renderNav() {
    var activeCount = state.applications.filter(function (application) {
      return application.status !== "rejected" && application.status !== "offer";
    }).length;
    var interviewCount = state.interviews.filter(function (interview) {
      var days = daysUntil(interview.date);
      return days !== null && days >= 0;
    }).length;
    var offerCount = state.applications.filter(function (application) {
      return application.status === "offer";
    }).length;
    var counts = {
      applications: activeCount,
      interviews: interviewCount,
      offers: offerCount,
    };

    primaryNav.innerHTML = Object.keys(ROUTES)
      .map(function (route) {
        var item = ROUTES[route];
        var count = counts[route];
        return (
          '<a class="nav-link ' +
          (ui.route === route ? "is-active" : "") +
          '"' +
          (ui.route === route ? ' aria-current="page"' : "") +
          ' href="#' +
          route +
          '" data-route="' +
          route +
          '">' +
          icon(item.icon) +
          "<span>" +
          item.title +
          "</span>" +
          (count ? '<span class="nav-count">' + count + "</span>" : "") +
          "</a>"
        );
      })
      .join("");
  }

  function setRoute(route) {
    ui.route = ROUTES[route] ? route : "dashboard";
    closeMobileMenu();
    renderNav();
    renderPage();
    mainContent.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderPage() {
    var route = ROUTES[ui.route] ? ui.route : "dashboard";
    appRoot.classList.toggle("is-home", route === "dashboard");
    pageTitle.textContent = ROUTES[route].title;
    syncPageTitleTag(route);
    pageEyebrow.textContent = ROUTES[route].eyebrow;
    renderNav();
    applyTheme();
    renderTodayStamp();

    if (route === "dashboard") mainContent.innerHTML = renderDashboard();
    if (route === "applications") mainContent.innerHTML = renderApplications();
    if (route === "resumes") mainContent.innerHTML = renderResumes();
    if (route === "interviews") mainContent.innerHTML = renderInterviews();
    if (route === "offers") mainContent.innerHTML = renderOffers();
    if (route === "assistant") mainContent.innerHTML = renderAssistant();
    if (route === "data") mainContent.innerHTML = renderDataSettings();

    ensureMobileFab();
    bindPageInputs();
  }

  function ensureMobileFab() {
    var existing = document.getElementById("mobileFab");
    if (existing) existing.remove();
    var button = document.createElement("button");
    button.id = "mobileFab";
    button.className = "mobile-fab";
    button.type = "button";
    button.setAttribute("aria-label", "新增投递");
    button.innerHTML = icon("plus");
    button.addEventListener("click", function () {
      openApplicationModal();
    });
    document.body.appendChild(button);
  }

  function getFirstName() {
    var name = state.profile.name.trim();
    return name || "同学";
  }

  function getHourWord() {
    var hour = new Date().getHours();
    if (hour < 5) return "凌晨好";
    if (hour < 9) return "早上好";
    if (hour < 11) return "上午好";
    if (hour < 13) return "中午好";
    if (hour < 18) return "下午好";
    return "晚上好";
  }

  function getDefaultResume() {
    return (
      state.resumes.find(function (resume) {
        return resume.isDefault;
      }) ||
      state.resumes[0] ||
      null
    );
  }

  function getUpcomingApplications() {
    return state.applications
      .filter(function (application) {
        return application.nextActionAt && application.nextAction;
      })
      .sort(function (a, b) {
        return a.nextActionAt.localeCompare(b.nextActionAt);
      });
  }

  function getUpcomingInterviews() {
    return state.interviews
      .filter(function (interview) {
        var days = daysUntil(interview.date);
        return days !== null && days >= 0;
      })
      .sort(function (a, b) {
        return (a.date + a.time).localeCompare(b.date + b.time);
      });
  }

  function getDashboardTasks() {
    var tasks = state.applications
      .filter(function (application) {
        return (
          application.nextAction &&
          application.nextActionAt &&
          application.status !== "rejected"
        );
      })
      .map(function (application) {
        return {
          kind: "application",
          id: application.id,
          action: "edit-application",
          icon: "clock",
          title: application.nextAction,
          sub: application.company + " · " + application.position,
          date: application.nextActionAt,
        };
      });
    tasks = tasks.concat(
      getUpcomingInterviews().map(function (interview) {
        return {
          kind: "interview",
          id: interview.id,
          action: "open-interview-prep",
          icon: "mic",
          title:
            "准备 " +
            interview.company +
            (interview.round ? " " + interview.round : ""),
          sub:
            "面试 · " +
            (interview.position || interview.company) +
            (interview.time ? " · " + interview.time : ""),
          date: interview.date,
        };
      })
    );
    tasks = tasks.concat(
      state.applications
        .filter(function (application) {
          if (
            application.status !== "offer" ||
            !application.decision ||
            !application.decision.deadline
          ) {
            return false;
          }
          var days = daysUntil(application.decision.deadline);
          return days !== null && days <= 14;
        })
        .map(function (application) {
          return {
            kind: "offer",
            id: application.id,
            action: "edit-offer-decision",
            icon: "scale",
            title: "Offer 回复截止：" + application.company,
            sub:
              application.position +
              " · " +
              formatFullDate(application.decision.deadline),
            date: application.decision.deadline,
          };
        })
    );
    return tasks.sort(function (a, b) {
      return a.date.localeCompare(b.date);
    });
  }

  function getApplicationCompleteness(application) {
    var checks = [
      { label: "城市", ok: Boolean(application.city) },
      { label: "薪资", ok: Boolean(application.salary) },
      { label: "来源", ok: Boolean(application.source) },
      {
        label: "简历",
        ok: Boolean(
          application.resumeId &&
            state.resumes.some(function (resume) {
              return resume.id === application.resumeId;
            })
        ),
      },
      { label: "投递日期", ok: Boolean(application.appliedAt) },
      { label: "下一步", ok: Boolean(application.nextAction) },
      { label: "跟进日期", ok: Boolean(application.nextActionAt) },
      { label: "联系人", ok: Boolean(application.contact) },
      { label: "备注", ok: Boolean(application.notes) },
    ];
    var completed = checks.filter(function (check) {
      return check.ok;
    }).length;
    return {
      score: Math.round((completed / checks.length) * 100),
      missing: checks
        .filter(function (check) {
          return !check.ok;
        })
        .map(function (check) {
          return check.label;
        }),
    };
  }

  function renderApplicationCompleteness(application) {
    var completeness = getApplicationCompleteness(application);
    return (
      '<div class="application-completeness' +
      (completeness.score < 70 ? " is-low" : "") +
      '" title="待补充：' +
      escapeAttr(completeness.missing.join("、") || "无") +
      '"><span>信息完整度</span><div class="completeness-track"><span style="--progress:' +
      completeness.score +
      '%"></span></div><strong>' +
      completeness.score +
      "%</strong></div>"
    );
  }

  function getChecklistProgress() {
    var done = state.checklist.filter(function (item) {
      return item.done;
    }).length;
    return {
      done: done,
      total: state.checklist.length,
      score: state.checklist.length
        ? Math.round((done / state.checklist.length) * 100)
        : 0,
    };
  }

  function renderPrepChecklist() {
    var progress = getChecklistProgress();
    var items = state.checklist
      .map(function (item) {
        return (
          '<div class="checklist-item' +
          (item.done ? " is-done" : "") +
          '"><label><input type="checkbox" data-action="toggle-checklist-item" data-id="' +
          escapeAttr(item.id) +
          '"' +
          (item.done ? " checked" : "") +
          '><span class="checklist-box">' +
          icon("check") +
          '</span><span class="checklist-copy"><strong>' +
          escapeHtml(item.label) +
          "</strong><small>" +
          escapeHtml(item.description || "补充说明") +
          "</small></span></label>" +
          (item.custom
            ? '<button class="checklist-remove" type="button" data-action="delete-checklist-item" data-id="' +
              escapeAttr(item.id) +
              '" aria-label="删除 ' +
              escapeAttr(item.label) +
              '">' +
              icon("close") +
              "</button>"
            : "") +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="prep-checklist"><div class="checklist-progress"><span>已完成 ' +
      progress.done +
      " / " +
      progress.total +
      '</span><div class="completeness-track"><span style="--progress:' +
      progress.score +
      '%"></span></div><strong>' +
      progress.score +
      "%</strong></div>" +
      '<div class="checklist-grid">' +
      items +
      "</div>" +
      '<form class="checklist-add" data-form="checklist-item"><label for="checklistLabel"><span class="sr-only">材料名称</span><input id="checklistLabel" name="label" type="text" placeholder="添加公司要求的特殊材料" autocomplete="off"></label><button class="button button-secondary button-sm" type="submit">' +
      icon("plus") +
      "添加</button></form></div>"
    );
  }

  function renderInformationGaps() {
    var gaps = state.applications
      .filter(function (application) {
        return application.status !== "rejected";
      })
      .map(function (application) {
        return {
          application: application,
          completeness: getApplicationCompleteness(application),
        };
      })
      .filter(function (item) {
        return item.completeness.missing.length;
      })
      .sort(function (a, b) {
        return a.completeness.score - b.completeness.score;
      })
      .slice(0, 4);

    if (!gaps.length) {
      return (
        '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">信息缺口</h2><p class="panel-subtitle">当前记录已经比较完整</p></div></div><div class="panel-body"><div class="quiet-box">' +
        icon("check") +
        "<span>活跃投递的关键信息都已补齐。</span></div></div></section>"
      );
    }

    return (
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">信息缺口</h2><p class="panel-subtitle">优先补齐会影响跟进判断的字段</p></div><a class="text-button" href="#applications">查看看板</a></div><div class="panel-body"><div class="gap-list">' +
      gaps
        .map(function (item) {
          return (
          '<div class="gap-row" role="button" tabindex="0" data-action="edit-application" data-id="' +
          escapeAttr(item.application.id) +
          '" aria-label="补充 ' +
          escapeAttr(item.application.company) +
          ' ' +
          escapeAttr(item.application.position) +
          '"><div class="gap-copy"><strong>' +
            escapeHtml(item.application.company) +
            "</strong><span>" +
            escapeHtml(item.application.position) +
            '</span></div><div class="gap-tags">' +
            item.completeness.missing
              .slice(0, 3)
              .map(function (label) {
                return '<span class="gap-tag">' + escapeHtml(label) + "</span>";
              })
              .join("") +
          '</div><span class="gap-go text-button" aria-hidden="true">补充</span></div>'
          );
        })
        .join("") +
      "</div></div></section>"
    );
  }

  function renderDashboard() {
    if (
      state.applications.length === 0 &&
      state.resumes.length === 0 &&
      state.interviews.length === 0
    ) {
      return renderEmptyDashboard();
    }

    var active = state.applications.filter(function (application) {
      return application.status !== "rejected" && application.status !== "offer";
    });
    var averageCompleteness = active.length
      ? Math.round(
          active.reduce(function (sum, application) {
            return sum + getApplicationCompleteness(application).score;
          }, 0) / active.length
        )
      : 0;
    var replied = state.applications.filter(function (application) {
      return ["written", "interview", "offer"].includes(application.status);
    });
    var offers = state.applications.filter(function (application) {
      return application.status === "offer";
    });
    var interviews = getUpcomingInterviews();
    var allTasks = getDashboardTasks();
    var tasks = (function () {
      var offerItems = allTasks.filter(function (task) {
        return task.kind === "offer";
      });
      var rest = allTasks.filter(function (task) {
        return task.kind !== "offer";
      });
      return offerItems.concat(rest).slice(0, 6);
    })();
    var weeklyApplied = state.applications.filter(function (application) {
      return application.appliedAt && application.appliedAt >= weekAgoIso();
    }).length;
    var weeklyProgress = Math.min(
      100,
      Math.round((weeklyApplied / Math.max(1, state.profile.weeklyGoal)) * 100)
    );
    var focusTask = allTasks[0];
    var focusTitle = "把目标岗位清单补完整";
    var focusCopy = "先建立投递记录，再决定每天推进哪些岗位。";
    if (focusTask) {
      focusTitle = focusTask.title;
      focusCopy = focusTask.sub + " · " + dueLabel(focusTask.date).label;
    }

    var focusDate = focusTask ? parseLocalDate(focusTask.date) || new Date() : new Date();
    var focusActionLabel = focusTask
      ? focusTask.kind === "interview"
        ? "打开准备单"
        : focusTask.kind === "offer"
          ? "填写决策"
          : "编辑投递"
      : "";
    var dateParts = new Intl.DateTimeFormat("zh-CN", {
      month: "2-digit",
      day: "2-digit",
    })
      .format(focusDate)
      .split("/");

    var hourWord = getHourWord();
    var offerTasks = allTasks.filter(function (task) {
      return task.kind === "offer";
    });
    var fact =
      "本周投递 " + weeklyApplied + " / " + state.profile.weeklyGoal + "，保持节奏";
    if (offerTasks.length) {
      var odue = dueLabel(offerTasks[0].date);
      fact =
        offerTasks.length +
        " 个 Offer 待答复" +
        (odue.label !== "未设日期" ? "，" + odue.label : "");
    } else if (focusTask) {
      var fdue = dueLabel(focusTask.date);
      fact =
        "先推进：" +
        focusTask.title +
        (fdue.label !== "未设日期" ? "，" + fdue.label : "");
    }

    return (
      '<div class="page-stack">' +
      '<section class="dashboard-hero">' +
      '<div class="hero-copy">' +
      '<p class="greeting-meta">' +
      escapeHtml(
        state.profile.graduation
          ? state.profile.graduation + " · " + (state.profile.degree || "应届求职")
          : "应届生首轮求职"
      ) +
      "</p>" +
      '<h1 class="greeting">' +
      escapeHtml(hourWord + "，" + getFirstName()) +
      "。" +
      escapeHtml(fact) +
      "</h1>" +
      '<p class="hero-sub">' +
      escapeHtml(
        state.profile.targetRoles
          ? "当前目标：" + state.profile.targetRoles
          : "补充目标岗位后，工作台会按投递阶段和跟进日期安排重点。"
      ) +
      "</p>" +
      '<div class="hero-actions">' +
      '<button class="button button-primary" type="button" data-action="open-application">' +
      icon("plus") +
      "新增投递</button>" +
      '<a class="button button-secondary" href="#assistant">' +
      icon("sparkles") +
      "打开求职教练</a>" +
      "</div></div>" +
      '<aside class="hero-focus" aria-label="当前重点">' +
      '<div><span class="focus-label">当前重点</span>' +
      '<div class="focus-date"><strong>' +
      escapeHtml(dateParts[1] || String(focusDate.getDate()).padStart(2, "0")) +
      '</strong><span>' +
      escapeHtml(new Intl.DateTimeFormat("zh-CN", { month: "long" }).format(focusDate)) +
      "</span></div></div>" +
      '<div class="focus-task"><strong>' +
      escapeHtml(focusTitle) +
      "</strong><p>" +
      escapeHtml(focusCopy) +
      '</p><div class="focus-line" style="--progress:' +
      weeklyProgress +
      '%"><span></span></div><p>本周投递 ' +
      weeklyApplied +
      " / " +
      state.profile.weeklyGoal +
      "</p>" +
      (focusTask
        ? '<button class="text-button" type="button" data-action="' +
          escapeAttr(focusTask.action) +
          '" data-id="' +
          escapeAttr(focusTask.id) +
          '">' +
          escapeHtml(focusActionLabel) +
          icon("arrowRight") +
          "</button>"
        : "") +
      "</div>" +
      "</aside></section>" +
      '<section class="stats-strip" aria-label="求职概况">' +
      metric(
        "活跃投递",
        active.length,
        "个",
        "briefcase",
        active.length ? "平均信息完整度 " + averageCompleteness + "%" : "先新增第一条投递"
      ) +
      metric(
        "收到回应",
        replied.length,
        "个",
        "send",
        active.length ? Math.round((replied.length / Math.max(1, state.applications.length)) * 100) + "% 回复率" : "等待投递"
      ) +
      metric("即将面试", interviews.length, "场", "mic") +
      metric(
        "Offer",
        offers.length,
        "个",
        "target",
        offers.length ? "比较条件与截止日" : "保持推进",
        offers.length ? "#offers" : "",
        offers.length ? "比较 Offer" : ""
      ) +
      "</section>" +
      '<div class="dashboard-grid">' +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">接下来要推进</h2><p class="panel-subtitle">投递跟进与面试准备合并显示，逾期事项优先</p></div><button class="text-button" type="button" data-action="open-application">添加事项</button></div><div class="panel-body">' +
      renderTaskList(tasks) +
      "</div></section>" +
      renderInformationGaps() +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">应届材料清单</h2><p class="panel-subtitle">网申、笔试、面试和签约前分批准备</p></div></div><div class="panel-body">' +
      renderPrepChecklist() +
      "</div></section>" +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">投递漏斗</h2><p class="panel-subtitle">看清停滞在哪一步</p></div><a class="text-button" href="#applications">查看看板</a></div><div class="panel-body">' +
      renderFunnel() +
      "</div></section>" +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">最近投递</h2><p class="panel-subtitle">最近更新的 5 条记录</p></div><a class="text-button" href="#applications">全部记录</a></div><div class="panel-body">' +
      renderRecentApplications() +
      "</div></section>" +
      '<section class="panel coach-card"><div class="panel-body"><h3>AI 求职教练</h3><p>先复制提示词到 Codex；配置接口后也能在页面里生成。</p><div class="hero-actions"><a class="button button-primary button-sm" href="#assistant">开始诊断</a><a class="button button-secondary button-sm" href="#data">配置 AI</a></div></div></section>' +
      "</div></div>"
    );
  }

  function metric(label, value, unit, iconName, note, actionHref, actionLabel) {
    return (
      '<div class="metric"><span class="metric-label">' +
      icon(iconName) +
      escapeHtml(label) +
      '</span><div class="metric-value">' +
      value +
      "<small>" +
      escapeHtml(unit) +
      "</small></div>" +
      (note ? '<span class="help-text">' + escapeHtml(note) + "</span>" : "") +
      (actionHref
        ? '<a class="metric-action" href="' +
          escapeAttr(actionHref) +
          '">' +
          escapeHtml(actionLabel) +
          icon("arrowRight") +
          "</a>"
        : "") +
      "</div>"
    );
  }

  function renderTaskList(tasks) {
    if (!tasks.length) {
      return (
        '<div class="empty-state" style="min-height:190px"><div class="empty-state-inner"><div class="empty-icon">' +
        icon("calendar") +
        '</div><h3>还没有后续事项</h3><p>给投递记录补上下一步和日期，或新增面试安排，工作台会自动提醒。</p><div class="empty-actions"><button class="button button-primary button-sm" type="button" data-action="open-application">' +
        icon("plus") +
        '新增投递</button></div></div></div>'
      );
    }
    return (
      '<div class="task-list">' +
      tasks
        .map(function (task) {
          var due = dueLabel(task.date);
          return (
            '<div class="task-row' +
            (task.kind === "interview" ? " is-interview" : "") +
            '">' +
            '<span class="task-icon">' +
            icon(task.icon) +
            "</span>" +
            '<div class="task-copy"><strong>' +
            escapeHtml(task.title) +
            "</strong><span>" +
            escapeHtml(task.sub) +
            "</span></div>" +
            '<button class="due-tag ' +
            due.className +
            '" type="button" data-action="' +
            task.action +
            '" data-id="' +
            escapeAttr(task.id) +
            '">' +
            escapeHtml(due.label) +
            "</button></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderFunnel() {
    var total = state.applications.length || 1;
    return (
      '<div class="funnel-list">' +
      STATUSES.map(function (status) {
        var count = state.applications.filter(function (application) {
          return application.status === status.id;
        }).length;
        return (
          '<div class="funnel-item"><span>' +
          escapeHtml(status.label) +
          '</span><div class="funnel-track"><span style="--width:' +
          Math.round((count / total) * 100) +
          "%;--bar-color:" +
          status.color +
          '"></span></div><strong>' +
          count +
          "</strong></div>"
        );
      }).join("") +
      "</div>"
    );
  }

  function renderRecentApplications() {
    var recent = state.applications
      .slice()
      .sort(function (a, b) {
        return b.updatedAt.localeCompare(a.updatedAt);
      })
      .slice(0, 5);
    if (!recent.length) {
      return '<p class="help-text">暂无投递记录。</p>';
    }
    return (
      '<div class="recent-list">' +
      recent
        .map(function (application) {
          var status = STATUS_MAP[application.status] || STATUS_MAP.applied;
          return (
            '<div class="recent-row"><div class="recent-main"><strong>' +
            escapeHtml(application.position) +
            "</strong><span>" +
            escapeHtml(application.company) +
            '</span></div><span class="recent-date">' +
            escapeHtml(formatDate(application.appliedAt)) +
            '</span><span class="status-badge" data-status="' +
            application.status +
            '">' +
            escapeHtml(status.label) +
            "</span></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderEmptyDashboard() {
    return (
      '<div class="page-stack">' +
      '<section class="dashboard-hero">' +
      '<div class="hero-copy">' +
      '<p class="greeting-meta">' +
      escapeHtml(
        state.profile.graduation
          ? state.profile.graduation + " · " + (state.profile.degree || "应届求职")
          : "应届生首轮求职"
      ) +
      "</p>" +
      '<h1 class="greeting">' +
      escapeHtml(getHourWord() + "，" + getFirstName()) +
      "。从一条投递开始</h1>" +
      '<p class="hero-sub">把求职过程变成一张可以推进的清单：简历版本、跟进日期、面试准备和复盘，都会保存在这个浏览器里。</p>' +
      '<div class="hero-actions">' +
      '<button class="button button-primary" type="button" data-action="open-application">' +
      icon("plus") +
      "新增投递</button>" +
      '<button class="button button-secondary" type="button" data-action="load-demo">' +
      icon("eye") +
      "加载演示数据</button>" +
      "</div></div>" +
      '<aside class="hero-focus" aria-label="还没有求职记录">' +
      '<div><span class="focus-label">还没有求职记录</span>' +
      '<p class="focus-copy">演示数据来自一位武大遥感专业的应届生，包含投递看板、简历版本、面试安排和两个待决策的 Offer。</p></div>' +
      "</aside></section>" +
      '<div class="onboarding-steps">' +
      '<a class="onboarding-step" href="#resumes"><strong>建立简历版本</strong><p>按目标岗位准备不同版本</p><span class="step-go">去建立' + icon("arrowRight") + "</span></a>" +
      '<button class="onboarding-step" type="button" data-action="open-application"><strong>记录投递</strong><p>写清下一步和跟进日期</p><span class="step-go">去记录' + icon("arrowRight") + "</span></button>" +
      '<a class="onboarding-step" href="#interviews"><strong>每周复盘</strong><p>看回复率并调整方向</p><span class="step-go">去复盘' + icon("arrowRight") + "</span></a>" +
      "</div>" +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">应届材料清单</h2><p class="panel-subtitle">网申、笔试、面试和签约前分批准备</p></div></div><div class="panel-body">' +
      renderPrepChecklist() +
      "</div></section></div>"
    );
  }

  function calculateOfferScore(application, weights) {
    var scores =
      application.decision && application.decision.scores
        ? application.decision.scores
        : {};
    var total = 0;
    var max = 0;
    OFFER_CRITERIA.forEach(function (criterion) {
      var weight = Math.min(5, Math.max(1, Number(weights[criterion.id]) || 3));
      var score = Math.min(5, Math.max(1, Number(scores[criterion.id]) || 3));
      total += score * weight;
      max += 5 * weight;
    });
    return Math.round((total / Math.max(1, max)) * 100);
  }

  function getRankedOffers() {
    var weights = state.settings.offerWeights || DEFAULT_OFFER_WEIGHTS;
    return state.applications
      .filter(function (application) {
        return application.status === "offer";
      })
      .map(function (application) {
        return {
          application: application,
          score: calculateOfferScore(application, weights),
        };
      })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        var aDeadline = a.application.decision.deadline || "9999-12-31";
        var bDeadline = b.application.decision.deadline || "9999-12-31";
        if (aDeadline !== bDeadline) return aDeadline.localeCompare(bDeadline);
        return b.application.updatedAt.localeCompare(a.application.updatedAt);
      });
  }

  function getOfferStanding(ranked, index) {
    if (ranked.length === 1) {
      return { label: "唯一 Offer", tone: "single" };
    }
    if (index === 0) {
      var gap = ranked[0].score - ranked[1].score;
      if (gap >= 8) return { label: "明显领先", tone: "lead" };
      if (gap >= 3) return { label: "小幅领先", tone: "lead" };
      return { label: "并列首选", tone: "close" };
    }
    var gapToTop = ranked[0].score - ranked[index].score;
    if (gapToTop >= 12) return { label: "差距较大", tone: "behind" };
    if (gapToTop >= 5) return { label: "备选", tone: "behind" };
    return { label: "接近首选", tone: "close" };
  }

  function getOfferRecommendation(ranked) {
    var top = ranked[0];
    if (ranked.length === 1) {
      return {
        tag: "单一 Offer",
        title: "先确认关键条件",
        copy:
          "当前只有一个 Offer。把薪资、试用期、带教和回复截止日期补全后，再决定是否接受。",
      };
    }
    var next = ranked[1];
    var gap = top.score - next.score;
    if (gap >= 8) {
      return {
        tag: "明显领先",
        title: top.application.company + " 更符合当前优先级",
        copy:
          "按当前权重，" + top.application.company + " 领先 " +
          next.application.company + " " + gap + " 分。优先确认它的回复截止日和签约条件。",
      };
    }
    if (gap >= 3) {
      return {
        tag: "小幅领先",
        title: top.application.company + " 暂列首选",
        copy:
          "当前领先 " + gap + " 分，差距还不算大。重点比较两边的截止日期、包裹明细和你最在意的条件。",
      };
    }
    return {
      tag: "差距接近",
      title: "两个选择需要继续确认",
      copy:
        "按当前评分只差 " + gap + " 分。建议补充包裹明细、试用期和成长路径信息后再做决定。",
    };
  }

  function getEarliestOfferDeadline(ranked) {
    var withDeadlines = ranked.filter(function (item) {
      return item.application.decision.deadline;
    });
    if (!withDeadlines.length) return null;
    return withDeadlines.sort(function (a, b) {
      return a.application.decision.deadline.localeCompare(
        b.application.decision.deadline
      );
    })[0];
  }

  function renderOfferScoreDots(value) {
    var filled = Math.round(value);
    var html = '<span class="offer-score-dots" aria-hidden="true">';
    for (var i = 1; i <= 5; i++) {
      html += '<span class="' + (i <= filled ? "is-filled" : "") + '"></span>';
    }
    return html + "</span>";
  }

  function renderOfferTextCell(value, fallback) {
    var text = String(value == null ? "" : value).trim();
    return (
      '<div class="offer-cell-copy' + (text ? "" : " is-empty") + '">' +
      (text ? nl2br(text) : escapeHtml(fallback || "待补充")) +
      "</div>"
    );
  }

  function renderOffersEmpty() {
    var hasApplications = state.applications.length > 0;
    var title = hasApplications ? "还没有进入 Offer 阶段" : "先建立投递记录";
    var copy = hasApplications
      ? "当某条投递进入 Offer 阶段，把阶段更新为 Offer，这里会自动生成对比。"
      : "记录投递后，把进入 Offer 阶段的记录更新状态，这里会自动生成对比。";
    return (
      '<div class="page-stack"><div class="page-intro"><div class="page-intro-copy"><h2>Offer 决策台</h2><p>把多个 Offer 的条件写清楚，按自己的优先级加权比较。</p></div></div>' +
      '<section class="empty-state"><div class="empty-state-inner"><div class="empty-icon">' +
      icon("scale") +
      "</div><h3>" + escapeHtml(title) + "</h3><p>" + escapeHtml(copy) +
      '</p><div class="empty-actions">' +
      (hasApplications
        ? '<a class="button button-secondary" href="#applications">查看投递看板</a>'
        : '<button class="button button-primary" type="button" data-action="open-application">' +
          icon("plus") + "新增投递</button>") +
      "</div></div></section></div>"
    );
  }

  function renderOffers() {
    var ranked = getRankedOffers();
    if (!ranked.length) return renderOffersEmpty();

    var weights = state.settings.offerWeights || DEFAULT_OFFER_WEIGHTS;
    var recommendation = getOfferRecommendation(ranked);
    var earliest = getEarliestOfferDeadline(ranked);
    var top = ranked[0];

    var deadlineCopy = "尚未设置";
    var deadlineClass = "";
    if (earliest) {
      var due = dueLabel(earliest.application.decision.deadline);
      deadlineCopy = formatFullDate(earliest.application.decision.deadline);
      deadlineClass = due.className;
    }

    var matrixHeader = ranked.map(function (item, index) {
      return (
        '<th scope="col" class="offer-column' + (index === 0 ? " is-top" : "") +
        '"><span class="offer-company">' + escapeHtml(item.application.company) +
        '</span><span class="offer-position">' + escapeHtml(item.application.position) +
        '</span><button class="offer-column-edit" type="button" data-action="edit-offer-decision" data-id="' +
        escapeAttr(item.application.id) + '" aria-label="编辑 ' +
        escapeAttr(item.application.company) + ' 的评分">' +
        icon("edit") + "编辑</button></th>"
      );
    }).join("");

    var totalCells = ranked.map(function (item, index) {
      var standing = getOfferStanding(ranked, index);
      return (
        '<td class="offer-total-cell"><div class="offer-total-value">' +
        item.score + '<small>/100</small></div><span class="offer-verdict" data-tone="' +
        standing.tone + '">' + escapeHtml(standing.label) + "</span></td>"
      );
    }).join("");

    var criterionRows = OFFER_CRITERIA.map(function (criterion) {
      var weight = weights[criterion.id] || 3;
      var cells = ranked.map(function (item) {
        var score = item.application.decision.scores[criterion.id] || 3;
        return (
          '<td><div class="offer-criterion-value"><span class="offer-criterion-number">' +
          score + "</span>" + renderOfferScoreDots(score) + "</div></td>"
        );
      }).join("");
      return (
        '<tr><th scope="row" class="offer-row-label"><strong>' +
        escapeHtml(criterion.label) + '</strong><span>权重 ' + weight +
        " · " + escapeHtml(criterion.description) + "</span></th>" + cells + "</tr>"
      );
    }).join("");

    var deadlineCells = ranked.map(function (item) {
      var deadline = item.application.decision.deadline;
      if (!deadline) return '<td><span class="offer-empty-cell">未设置</span></td>';
      var due = dueLabel(deadline);
      return (
        '<td><div class="offer-deadline-cell"><span>' +
        escapeHtml(formatFullDate(deadline)) + '</span><span class="due-tag ' +
        due.className + '">' + escapeHtml(due.label) + "</span></div></td>"
      );
    }).join("");

    var packageCells = ranked.map(function (item) {
      return "<td>" + renderOfferTextCell(item.application.decision.packageNote, "待补充包裹明细") + "</td>";
    }).join("");

    var prosCells = ranked.map(function (item) {
      return "<td>" + renderOfferTextCell(item.application.decision.pros, "待补充优势") + "</td>";
    }).join("");

    var concernCells = ranked.map(function (item) {
      return "<td>" + renderOfferTextCell(item.application.decision.concerns, "待补充顾虑") + "</td>";
    }).join("");

    var weightControls = OFFER_CRITERIA.map(function (criterion) {
      var weight = weights[criterion.id] || 3;
      return (
        '<div class="offer-weight-item"><div class="offer-weight-head"><strong>' +
        escapeHtml(criterion.label) + '</strong><span class="offer-weight-value">' +
        weight + '</span></div><input type="range" min="1" max="5" step="1" value="' +
        weight + '" data-offer-weight="' + escapeAttr(criterion.id) +
        '" aria-label="' + escapeAttr(criterion.label + "权重") + '"></div>'
      );
    }).join("");

    return (
      '<div class="page-stack">' +
      '<div class="page-intro"><div class="page-intro-copy"><h2>Offer 决策台</h2><p>按当前权重自动排名。分数只是辅助，最终决定前请确认关键条件。</p></div></div>' +
      '<section class="offer-decision-bar"><div class="offer-decision-main"><span class="offer-decision-kicker">' +
      icon("scale") + escapeHtml(recommendation.tag) + "</span><h2>" +
      escapeHtml(recommendation.title) + "</h2><p>" + escapeHtml(recommendation.copy) +
      '</p><div class="offer-decision-facts"><span>当前首选 <strong>' +
      escapeHtml(top.application.company) + "</strong></span><span>综合匹配 <strong>" +
      top.score + "/100</strong></span></div></div>" +
      '<aside class="offer-deadline-card" data-tone="' + deadlineClass +
      '"><span class="offer-deadline-label">最早截止</span><strong>' +
      escapeHtml(deadlineCopy) + "</strong>" +
      (earliest ? '<span class="offer-deadline-company">' + escapeHtml(earliest.application.company) + "</span>" : "") +
      "</aside></section>" +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">条件对比矩阵</h2><p class="panel-subtitle">点击列头的编辑按钮补充评分和备注</p></div></div><div class="panel-body offer-matrix-scroll" tabindex="0" role="region" aria-label="Offer 对比矩阵"><table class="offer-matrix"><thead><tr><th scope="col" class="offer-row-label"><span>比较项</span></th>' +
      matrixHeader + "</tr></thead><tbody><tr><th scope=\"row\" class=\"offer-row-label\"><strong>加权总分</strong><span>权重越高，这一项越影响排名</span></th>" +
      totalCells + "</tr>" + criterionRows +
      '<tr><th scope="row" class="offer-row-label"><strong>回复截止日</strong><span>确认对方能等待的最长时间</span></th>' +
      deadlineCells + "</tr><tr><th scope=\"row\" class=\"offer-row-label\"><strong>薪资包裹</strong><span>固定薪资、奖金、补贴和公积金</span></th>" +
      packageCells + "</tr><tr><th scope=\"row\" class=\"offer-row-label\"><strong>优势</strong><span>最吸引你的 2 到 3 点</span></th>" +
      prosCells + "</tr><tr><th scope=\"row\" class=\"offer-row-label\"><strong>顾虑</strong><span>需要在签约前确认的问题</span></th>" +
      concernCells + "</tr></tbody></table></div></section>" +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">比较权重</h2><p class="panel-subtitle">调整后排名会实时更新</p></div><button class="text-button" type="button" data-action="reset-offer-weights">恢复默认</button></div><div class="panel-body"><div class="offer-weight-grid">' +
      weightControls + "</div><p class=\"help-text\">权重和评分只帮助澄清偏好，不能替代对合同条款、试用期和业务前景的确认。</p></div></section>" +
      "</div>"
    );
  }

  function renderApplications() {
    var filtered = state.applications
      .filter(function (application) {
        var haystack = [
          application.company,
          application.position,
          application.city,
          application.notes,
          application.nextAction,
        ]
          .join(" ")
          .toLowerCase();
        return (
          (!ui.appSearch || haystack.includes(ui.appSearch.toLowerCase())) &&
          (ui.appStatus === "all" || application.status === ui.appStatus)
        );
      })
      .sort(function (a, b) {
        if (ui.appSort === "company") return a.company.localeCompare(b.company, "zh-CN");
        if (ui.appSort === "due") {
          return (a.nextActionAt || "9999-12-31").localeCompare(
            b.nextActionAt || "9999-12-31"
          );
        }
        return b.updatedAt.localeCompare(a.updatedAt);
      });

    return (
      '<div class="page-stack"><div class="page-intro"><div class="page-intro-copy"><h2>每一份投递，都要知道下一步</h2><p>拖动卡片更新阶段，或打开记录补充跟进日期、所用简历和面试信息。</p></div><button class="button button-primary" type="button" data-action="open-application">' +
      icon("plus") +
      "新增投递</button></div>" +
      '<section class="panel"><div class="panel-body"><div class="toolbar"><label class="search-control"><span class="sr-only">搜索投递</span>' +
      icon("search") +
      '<input id="appSearchInput" type="search" placeholder="搜索公司、岗位、城市或备注" value="' +
      escapeAttr(ui.appSearch) +
      '" autocomplete="off"></label><label><span class="sr-only">按状态筛选</span><select class="form-control select-compact" id="appStatusFilter">' +
      '<option value="all"' +
      (ui.appStatus === "all" ? " selected" : "") +
      ">全部阶段</option>" +
      STATUSES.map(function (status) {
        return (
          '<option value="' +
          status.id +
          '"' +
          (ui.appStatus === status.id ? " selected" : "") +
          ">" +
          status.label +
          "</option>"
        );
      }).join("") +
      '</select></label><div class="toolbar-spacer"></div><label><span class="sr-only">排序</span><select class="form-control select-compact" id="appSortSelect"><option value="updated"' +
      (ui.appSort === "updated" ? " selected" : "") +
      '>最近更新</option><option value="due"' +
      (ui.appSort === "due" ? " selected" : "") +
      '>跟进日期</option><option value="company"' +
      (ui.appSort === "company" ? " selected" : "") +
      ">公司名称</option></select></label>" +
      '<button class="button button-secondary button-sm" type="button" data-action="export-csv">' +
      icon("download") +
      "导出 CSV</button></div></div></section>" +
      '<section id="applicationBoard" class="kanban-grid" aria-label="投递看板">' +
      STATUSES.map(function (status) {
        return renderKanbanColumn(status, filtered);
      }).join("") +
      "</section></div>"
    );
  }

  function renderKanbanColumn(status, applications) {
    var columnApps = applications.filter(function (application) {
      return application.status === status.id;
    });
    return (
      '<section class="kanban-column" data-drop-status="' +
      status.id +
      '"><header class="column-head"><h3>' +
      escapeHtml(status.label) +
      '</h3><span class="column-count">' +
      columnApps.length +
      '</span><button class="column-add" type="button" aria-label="在' +
      escapeHtml(status.label) +
      '阶段新增投递" data-action="open-application" data-status="' +
      status.id +
      '">' +
      icon("plus") +
      '</button></header><div class="application-list">' +
      (columnApps.length
        ? columnApps.map(renderApplicationCard).join("")
        : '<div class="empty-column">' +
          (ui.appSearch || ui.appStatus !== "all"
            ? "当前筛选下没有记录"
            : "拖动记录到这里，或点击右上角添加") +
          "</div>") +
      "</div></section>"
    );
  }

  function renderApplicationCard(application) {
    var resume = state.resumes.find(function (item) {
      return item.id === application.resumeId;
    });
    var due = dueLabel(application.nextActionAt);
    var priorityLabel =
      application.priority === "high"
        ? "高优先"
        : application.priority === "low"
          ? "低优先"
          : "正常";
    return (
      '<article class="application-card" draggable="true" data-application-id="' +
      escapeAttr(application.id) +
      '"><div class="application-head"><span class="company-initial">' +
      escapeHtml(application.company.slice(0, 1) || "?") +
      '</span><div class="application-title"><strong>' +
      escapeHtml(application.position) +
      "</strong><span>" +
      escapeHtml(application.company) +
      '</span></div><button class="card-menu" type="button" aria-label="编辑投递" data-action="edit-application" data-id="' +
      escapeAttr(application.id) +
      '">' +
      icon("edit") +
      '</button></div><div class="application-meta"><span class="priority-badge" data-priority="' +
      application.priority +
      '">' +
      priorityLabel +
      "</span>" +
      (application.city ? '<span class="tag">' + escapeHtml(application.city) + "</span>" : "") +
      (resume ? '<span class="tag">' + escapeHtml(resume.title) + "</span>" : "") +
      '</div><div class="application-note">' +
      (application.nextAction
        ? "<strong>下一步：</strong>" +
          escapeHtml(application.nextAction) +
          ' <span class="due-tag ' +
          due.className +
          '">' +
          escapeHtml(due.label) +
          "</span>"
        : "<strong>下一步：</strong>尚未设置") +
      renderApplicationCompleteness(application) +
      '</div><div class="application-footer"><span>投递 ' +
      escapeHtml(formatDate(application.appliedAt)) +
      '</span><button class="text-button" type="button" data-action="delete-application" data-id="' +
      escapeAttr(application.id) +
      '">删除</button></div></article>'
    );
  }

  function renderResumes() {
    var filtered = state.resumes.filter(function (resume) {
      var haystack = [resume.title, resume.targetRole, resume.summary, resume.tags.join(" ")]
        .join(" ")
        .toLowerCase();
      return !ui.resumeSearch || haystack.includes(ui.resumeSearch.toLowerCase());
    });
    var defaultResume = getDefaultResume();
    var usedIds = new Set(
      state.applications.map(function (application) {
        return application.resumeId;
      })
    );

    return (
      '<div class="page-stack"><div class="page-intro"><div class="page-intro-copy"><h2>一份简历，只解决一类岗位</h2><p>保留版本、标记默认简历，并把每次投递绑定到实际使用的材料。</p></div><button class="button button-primary" type="button" data-action="open-resume">' +
      icon("plus") +
      "新增简历版本</button></div>" +
      '<section class="panel"><div class="panel-body"><div class="toolbar"><label class="search-control"><span class="sr-only">搜索简历</span>' +
      icon("search") +
      '<input id="resumeSearchInput" type="search" placeholder="搜索版本名称、岗位或技能" value="' +
      escapeAttr(ui.resumeSearch) +
      '" autocomplete="off"></label><div class="compare-bar"><span class="compare-selection">已选 ' +
      ui.compareIds.length +
      ' / 2</span><button class="button button-secondary button-sm" type="button" data-action="compare-resumes"' +
      (ui.compareIds.length === 2 ? "" : " disabled") +
      ">对比两个版本</button></div></div></div></section>" +
      (filtered.length
        ? '<section class="resume-grid">' +
          filtered
            .map(function (resume) {
              var uses = state.applications.filter(function (application) {
                return application.resumeId === resume.id;
              }).length;
              return (
                '<article class="resume-card ' +
                (ui.compareIds.includes(resume.id) ? "is-selected" : "") +
                '"><input class="resume-select" type="checkbox" aria-label="选择' +
                escapeAttr(resume.title) +
                '用于对比" data-compare-resume="' +
                escapeAttr(resume.id) +
                '"' +
                (ui.compareIds.includes(resume.id) ? " checked" : "") +
                '><div class="resume-card-head"><h3>' +
                escapeHtml(resume.title) +
                "</h3><p>" +
                escapeHtml(resume.targetRole || "未设置目标岗位") +
                '</p></div><div class="resume-tags"><span class="status-badge" data-status="' +
                (resume.isDefault ? "offer" : "applied") +
                '">' +
                (resume.isDefault ? "默认版本" : resume.version) +
                '</span><span class="tag">已用于 ' +
                uses +
                ' 次投递</span></div><p class="resume-preview">' +
                escapeHtml(resume.summary || resume.content || "暂无内容摘要") +
                '</p><div class="resume-tags">' +
                (resume.tags.length
                  ? resume.tags
                      .slice(0, 5)
                      .map(function (tag) {
                        return '<span class="tag">' + escapeHtml(tag) + "</span>";
                      })
                      .join("")
                  : '<span class="tag">尚未添加技能标签</span>') +
                '</div><div class="resume-card-footer"><button class="text-button" type="button" data-action="edit-resume" data-id="' +
                escapeAttr(resume.id) +
                '">编辑</button><button class="text-button" type="button" data-action="duplicate-resume" data-id="' +
                escapeAttr(resume.id) +
                '">复制</button><button class="text-button" type="button" data-action="print-resume" data-id="' +
                escapeAttr(resume.id) +
                '">打印</button>' +
                (!resume.isDefault
                  ? '<button class="text-button" type="button" data-action="set-default-resume" data-id="' +
                    escapeAttr(resume.id) +
                    '">设为默认</button>'
                  : "") +
                '<button class="text-button" type="button" data-action="delete-resume" data-id="' +
                escapeAttr(resume.id) +
                '">删除</button></div></article>'
              );
            })
            .join("") +
          "</section>"
        : '<section class="empty-state"><div class="empty-state-inner"><div class="empty-icon">' +
          icon("file") +
          '</div><h3>还没有简历版本</h3><p>粘贴简历正文，按目标岗位拆成不同版本。默认版本：' +
          escapeHtml(defaultResume ? defaultResume.title : "未设置") +
          '.</p><div class="empty-actions"><button class="button button-primary" type="button" data-action="open-resume">新增简历版本</button></div></div></section>') +
      "</div>"
    );
  }

  function renderInterviews() {
    var upcoming = getUpcomingInterviews();
    var allSorted = state.interviews.slice().sort(function (a, b) {
      return (b.date + b.time).localeCompare(a.date + a.time);
    });
    var history = allSorted.filter(function (interview) {
      var days = daysUntil(interview.date);
      return days !== null && days < 0;
    });
    var list = ui.interviewFilter === "upcoming" ? upcoming : ui.interviewFilter === "past" ? history : allSorted;
    var latestReview = allSorted.find(function (interview) {
      return interview.reflection;
    });
    var reviewMeta = "";
    if (latestReview) {
      var reviewDate = parseLocalDate(latestReview.date);
      reviewMeta = reviewDate
        ? formatFullDate(latestReview.date) + (latestReview.time ? " · " + latestReview.time : "")
        : "日期待定";
    }
    var reviewHtml =
      '<section class="panel interview-review"><div class="panel-header"><div><h2 class="panel-title">最近复盘</h2><p class="panel-subtitle">把上一场的结论变成下一次的准备</p></div></div><div class="panel-body">' +
      (latestReview
        ? '<div class="review-summary"><strong>' +
          escapeHtml(latestReview.company + " · " + (latestReview.round || latestReview.type)) +
          "</strong><span>" +
          escapeHtml(reviewMeta) +
          "</span><p>" +
          escapeHtml(latestReview.reflection) +
          "</p></div>"
        : '<p class="panel-note">面试结束后把结论写在这里，下一次可以直接复用。</p>') +
      "</div></section>";

    return (
      '<div class="page-stack"><div class="page-intro"><div class="page-intro-copy"><h2>准备时写清楚，结束后留下证据</h2><p>记录面试轮次、准备问题和复盘结论。下次遇到相似岗位，可以直接复用。</p></div><div class="page-actions"><button class="button button-secondary" type="button" data-action="export-calendar">' +
      icon("calendar") +
      '导出日历</button><button class="button button-primary" type="button" data-action="open-interview">' +
      icon("plus") +
      "新增面试</button></div></div>" +
      '<div class="interview-grid"><section class="panel"><div class="panel-header"><div><h2 class="panel-title">面试安排与记录</h2><p class="panel-subtitle">' +
      upcoming.length +
      ' 场待进行</p></div><select class="form-control select-compact" id="interviewFilter" aria-label="筛选面试记录"><option value="all"' +
      (ui.interviewFilter === "all" ? " selected" : "") +
      '>全部</option><option value="upcoming"' +
      (ui.interviewFilter === "upcoming" ? " selected" : "") +
      '>即将进行</option><option value="past"' +
      (ui.interviewFilter === "past" ? " selected" : "") +
      ">历史记录</option></select></div><div class=\"panel-body\">" +
      renderInterviewList(list) +
      '</div></section><section class="panel coach-card"><div class="panel-body"><h3>面试准备卡</h3><p>每题按“结论 → 证据 → 反思”准备。不要把团队成果全部写成个人成果。</p><div class="question-stack"><div class="question-card"><div class="question-card-head">' +
      icon("info") +
      '<strong>项目追问</strong></div><p>面试官通常会继续问：你的个人职责是什么、为什么这样做、结果怎样验证。</p></div><div class="question-card"><div class="question-card-head">' +
      icon("book") +
      '<strong>复盘模板</strong></div><p>记录被问到但没答好的问题；写出事实缺失；为下一次面试补一个更具体的例子。</p></div></div><a class="button button-primary button-block" style="margin-top:14px" href="#assistant" data-action="ai-tab" data-tab="interview">' +
      icon("sparkles") +
      "生成面试题</a></div></section></div>" +
      reviewHtml +
      "</div>"
    );
  }

  function renderInterviewList(interviews) {
    if (!interviews.length) {
      return (
        '<div class="empty-state" style="min-height:220px"><div class="empty-state-inner"><div class="empty-icon">' +
        icon("mic") +
        "</div><h3>这里还没有面试记录</h3><p>新增面试安排后，可以把准备题目和复盘写在同一条记录里。</p></div></div>"
      );
    }
    return interviews
      .map(function (interview) {
        var date = parseLocalDate(interview.date);
        var month = date
          ? new Intl.DateTimeFormat("zh-CN", { month: "short" }).format(date)
          : "待定";
        var day = date ? String(date.getDate()).padStart(2, "0") : "--";
        return (
          '<article class="interview-card" data-interview-id="' +
          escapeAttr(interview.id) +
          '"><div class="date-tile"><strong>' +
          day +
          "</strong><span>" +
          escapeHtml(month) +
          '</span></div><div class="interview-copy"><strong>' +
          escapeHtml(interview.company) +
          " · " +
          escapeHtml(interview.round || interview.type) +
          "</strong><span>" +
          escapeHtml(interview.position) +
          "｜" +
          escapeHtml(interview.time || "时间待定") +
          "｜" +
          escapeHtml(interview.location || "地点待定") +
          "</span><p>" +
          escapeHtml(
            interview.reflection ||
              interview.prepQuestions ||
              "尚未填写准备问题或面试复盘。"
          ) +
          '</p></div><div class="interview-actions"><button class="button button-secondary button-sm" type="button" data-action="open-interview-prep" data-id="' +
          escapeAttr(interview.id) +
          '">' +
          icon("printer") +
          '准备单</button><button class="button button-secondary button-sm" type="button" data-action="edit-interview" data-id="' +
          escapeAttr(interview.id) +
          '">' +
          icon("edit") +
          '编辑</button><button class="text-button" type="button" data-action="delete-interview" data-id="' +
          escapeAttr(interview.id) +
          '">删除</button></div></article>'
        );
      })
      .join("");
  }

  function normalizeSearch(value) {
    return String(value == null ? "" : value)
      .normalize("NFKC")
      .toLocaleLowerCase("zh-CN")
      .trim();
  }

  function matchesSearch(fields, query) {
    return normalizeSearch(fields.join(" ")).includes(query);
  }

  function truncateSearchText(value, maxLength) {
    var text = String(value == null ? "" : value)
      .replace(/\s+/g, " ")
      .trim();
    if (text.length <= maxLength) return text;
    return text.slice(0, Math.max(0, maxLength - 3)) + "...";
  }

  function getSearchResults(query) {
    var normalizedQuery = normalizeSearch(query);
    if (!normalizedQuery) {
      return { applications: [], resumes: [], interviews: [] };
    }

    var applications = state.applications
      .filter(function (application) {
        var status = STATUS_MAP[application.status];
        return matchesSearch(
          [
            application.company,
            application.position,
            application.city,
            application.salary,
            application.source,
            application.nextAction,
            application.contact,
            application.notes,
            status ? status.label : application.status,
          ],
          normalizedQuery
        );
      })
      .sort(function (a, b) {
        return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
      });

    var resumes = state.resumes
      .filter(function (resume) {
        return matchesSearch(
          [
            resume.title,
            resume.targetRole,
            resume.version,
            resume.summary,
            resume.content,
            Array.isArray(resume.tags) ? resume.tags.join(" ") : resume.tags,
          ],
          normalizedQuery
        );
      })
      .sort(function (a, b) {
        if (a.isDefault !== b.isDefault) return a.isDefault ? -1 : 1;
        return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
      });

    var interviews = state.interviews
      .filter(function (interview) {
        return matchesSearch(
          [
            interview.company,
            interview.position,
            interview.type,
            interview.round,
            interview.location,
            interview.prepQuestions,
            interview.reflection,
          ],
          normalizedQuery
        );
      })
      .sort(function (a, b) {
        return String(b.date || "").localeCompare(String(a.date || ""));
      });

    return {
      applications: applications,
      resumes: resumes,
      interviews: interviews,
    };
  }

  function renderSearchGroup(title, kind, iconName, items, describeItem) {
    if (!items.length) return "";
    return (
      '<section class="command-group"><div class="command-group-heading"><span>' +
      escapeHtml(title) +
      "</span><span>" +
      items.length +
      "</span></div><div class=\"command-group-list\">" +
      items
        .map(function (item) {
          var description = describeItem(item);
          return (
            '<button class="search-result" type="button" data-action="open-search-result" data-kind="' +
            kind +
            '" data-id="' +
            escapeAttr(item.id) +
            '"><span class="search-result-icon">' +
            icon(iconName) +
            '</span><span class="search-result-copy"><strong>' +
            escapeHtml(description.title) +
            "</strong><span>" +
            escapeHtml(description.meta) +
            "</span>" +
            (description.snippet
              ? "<small>" + escapeHtml(description.snippet) + "</small>"
              : "") +
            '</span><span class="search-result-type">' +
            escapeHtml(title) +
            "</span></button>"
          );
        })
        .join("") +
      "</div></section>"
    );
  }

  function renderSearchResults(query) {
    var normalizedQuery = normalizeSearch(query);
    if (!normalizedQuery) {
      return (
        '<div class="command-empty"><span class="command-empty-icon">' +
        icon("search") +
        "</span><strong>搜索整个求职工作台</strong><p>可以搜索公司、岗位、简历正文、面试准备问题或复盘。</p><div class=\"command-scope-list\"><span>投递</span><span>简历</span><span>面试</span></div></div>"
      );
    }

    var results = getSearchResults(normalizedQuery);
    var total =
      results.applications.length + results.resumes.length + results.interviews.length;
    if (!total) {
      return (
        '<div class="command-empty"><span class="command-empty-icon">' +
        icon("search") +
        "</span><strong>没有匹配记录</strong><p>换一个公司名、岗位关键词，或更短的搜索词试试。</p></div>"
      );
    }

    return (
      renderSearchGroup("投递", "application", "briefcase", results.applications, function (application) {
        var status = STATUS_MAP[application.status];
        return {
          title: application.company + " · " + application.position,
          meta: [status ? status.label : "", application.city, application.appliedAt ? "投递 " + formatDate(application.appliedAt) : ""]
            .filter(Boolean)
            .join(" · "),
          snippet: truncateSearchText(
            application.nextAction || application.notes || application.contact,
            90
          ),
        };
      }) +
      renderSearchGroup("简历", "resume", "file", results.resumes, function (resume) {
        return {
          title: resume.title || "未命名简历",
          meta: [resume.targetRole, resume.version, resume.isDefault ? "默认版本" : ""]
            .filter(Boolean)
            .join(" · "),
          snippet: truncateSearchText(resume.summary || resume.content, 90),
        };
      }) +
      renderSearchGroup("面试", "interview", "mic", results.interviews, function (interview) {
        return {
          title: interview.company + " · " + (interview.round || interview.type || "面试"),
          meta: [
            interview.date ? formatFullDate(interview.date) : "",
            interview.time,
            interview.location,
          ]
            .filter(Boolean)
            .join(" · "),
          snippet: truncateSearchText(
            interview.prepQuestions || interview.reflection,
            90
          ),
        };
      })
    );
  }

  function openCommandPalette() {
    ui.commandQuery = "";
    openModal({
      title: "全局搜索",
      subtitle: "投递、简历与面试记录",
      className: "command-modal",
      body:
        '<div class="modal-body command-palette"><label class="command-search" for="commandSearchInput">' +
        icon("search") +
        '<input id="commandSearchInput" type="search" autocomplete="off" spellcheck="false" placeholder="搜索公司、岗位、技能或面试题" value=""><kbd>Esc</kbd></label><div id="commandResults" class="command-results" aria-live="polite">' +
        renderSearchResults("") +
        "</div></div>",
    });

    var input = document.getElementById("commandSearchInput");
    var resultsContainer = document.getElementById("commandResults");
    if (!input || !resultsContainer) return;

    function getResultButtons() {
      return Array.from(resultsContainer.querySelectorAll(".search-result"));
    }

    function moveResultFocus(direction) {
      var buttons = getResultButtons();
      if (!buttons.length) return;
      var currentIndex = buttons.indexOf(document.activeElement);
      var nextIndex;
      if (currentIndex === -1) {
        nextIndex = direction > 0 ? 0 : buttons.length - 1;
      } else {
        nextIndex = (currentIndex + direction + buttons.length) % buttons.length;
      }
      buttons[nextIndex].focus();
    }

    input.addEventListener("input", function (event) {
      ui.commandQuery = event.target.value;
      resultsContainer.innerHTML = renderSearchResults(ui.commandQuery);
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveResultFocus(1);
      } else if (event.key === "Enter") {
        var firstResult = getResultButtons()[0];
        if (firstResult) {
          event.preventDefault();
          firstResult.click();
        }
      }
    });

    resultsContainer.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveResultFocus(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        moveResultFocus(-1);
      } else if (event.key === "Home") {
        event.preventDefault();
        var buttons = getResultButtons();
        if (buttons[0]) buttons[0].focus();
      } else if (event.key === "End") {
        event.preventDefault();
        var resultButtons = getResultButtons();
        if (resultButtons.length) resultButtons[resultButtons.length - 1].focus();
      }
    });
  }

  function openSearchResult(kind, id) {
    if (kind === "application") {
      if (!state.applications.some(function (item) { return item.id === id; })) return;
      closeModal();
      openApplicationModal(id);
    } else if (kind === "resume") {
      if (!state.resumes.some(function (item) { return item.id === id; })) return;
      closeModal();
      openResumeModal(id);
    } else if (kind === "interview") {
      if (!state.interviews.some(function (item) { return item.id === id; })) return;
      closeModal();
      openInterviewModal(id);
    }
  }

  function buildMockMessages(context, count) {
    var resumeText = context.resume ? context.resume.content : "";
    var system = [
      "你是资深面试官，正在与一位中国高校应届毕业生进行一对一中文面试。",
      "目标公司：" + (context.company || "未提供") + "。目标岗位：" + (context.role || "未提供") + "。",
      context.jd ? "岗位 JD：\n" + context.jd : "未提供 JD，按岗位通用能力提问。",
      "候选人简历：\n" + resumeText,
      "本场共提 " + count + " 个问题，规则：",
      "1. 每次只输出一个面试官回合，不要一次输出多个问题。",
      "2. 第一回合只提出第 1 个问题。",
      "3. 之后每个回合：先对候选人上一轮回答给出 1—2 句具体点评（点出亮点或不足），再提出下一个问题。",
      "4. 最后一个问题得到回答后：先点评，再输出「【整场小结】」，包含整体印象、2—3 个亮点、2—3 个待改进点和给应届生的具体建议；不再提出新问题。",
      "5. 只依据候选人实际给出的内容点评，不要虚构候选人的经历、数字或技能。",
      "6. 语气专业友好，像真实面试官一样自然追问，不要逐条复述规则。",
    ].join("\n");
    return [
      { role: "system", content: system },
      { role: "user", content: "面试官你好，我是候选人，可以开始提问了。" },
    ];
  }

  function renderMockPanel() {
    var aiReady = aiHasKey() && Boolean(state.settings.ai.model);
    var generating = ui.mock.generating;
    var hasTranscript = ui.mock.transcript.length > 0;
    var answersOpen = !generating && hasTranscript && !ui.mock.done;
    var messages = ui.mock.transcript
      .map(function (message, index) {
        var isStreamingTail =
          index === ui.mock.transcript.length - 1 &&
          message.role === "assistant" &&
          generating;
        return (
          '<div class="mock-msg ' +
          (message.role === "assistant" ? "is-interviewer" : "is-candidate") +
          '"' +
          (isStreamingTail ? ' id="mockMsgLast"' : "") +
          '><div class="mock-bubble-role">' +
          (message.role === "assistant" ? "面试官" : "你") +
          "</div>" +
          nl2br(message.content) +
          "</div>"
        );
      })
      .join("");
    var canLocalProxy =
      /^https?:$/.test(location.protocol) &&
      /^(127\.0\.0\.1|localhost)$/i.test(location.hostname);
    var emptyState = hasTranscript
      ? ""
      : '<div class="mock-empty">' +
        icon("mic") +
        "<h3>" +
        (aiReady ? "还没有开始本场模拟" : "模拟面试由 AI 面试官驱动") +
        "</h3><p>" +
        (aiReady
          ? "确认简历、公司岗位和 JD 后点击「开始模拟面试」。AI 会按题量逐题提问，并在每答后点评，最后给出整场小结。"
          : "当前尚未配置 AI 接口。配置后即可开始，AI 会基于你的简历逐题提问并点评。") +
        "</p>" +
        (aiReady
          ? ""
          : '<div class="button-row">' +
            '<button class="button button-primary" type="button" data-action="goto-ai-settings">' +
            icon("settings") +
            "前往配置</button>" +
            (canLocalProxy
              ? '<button class="button button-secondary" type="button" data-action="use-local-proxy">' +
                "使用本地服务代理</button>"
              : "") +
            "</div>") +
        "</div>";
    return (
      '<div class="mock-panel"><div class="coach-actions mock-head">' +
      '<button class="button button-primary" type="button" data-action="start-mock" ' +
      (generating || !aiReady ? "disabled" : "") +
      ">" +
      icon("play") +
      (hasTranscript && !generating ? "重新开始" : "开始模拟面试") +
      "</button>" +
      (generating
        ? '<button class="button button-secondary" type="button" data-action="stop-mock">' +
          icon("stop") +
          "停止</button>"
        : "") +
      (hasTranscript && !generating
        ? '<button class="button button-secondary" type="button" data-action="save-mock">' +
          icon("book") +
          "保存整场记录</button>"
        : "") +
      '<span class="coach-hint mock-mode">' +
      (ui.mock.stopped
        ? "已提前结束。可以保存当前记录，或点「重新开始」再来一场。"
        : ui.mock.done
          ? "本场已完成。可以保存整场记录，或重新开始。"
          : hasTranscript
            ? "发送回答后，面试官会先点评再提下一题。"
            : aiReady
              ? "AI 面试官模式：按题量逐题提问，每题回答后点评。"
              : "AI 面试官模式：配置 AI 接口后开始，AI 会按题量逐题提问并点评。") +
      "</span></div><div class=\"mock-chat\" id=\"mockChat\">" +
      (hasTranscript ? messages : emptyState) +
      '</div><form class="mock-answer" data-form="mock-answer"><label for="mockAnswerInput">作为候选人回答这一题</label><div class="mock-answer-row"><input class="form-control" id="mockAnswerInput" type="text" placeholder="用一两段话回答，尽量带真实细节和结果" autocomplete="off" value="' +
      escapeAttr(ui.mock.lastAnswer) +
      '"' +
      (answersOpen ? "" : " disabled") +
      '><button class="button button-primary" type="submit"' +
      (answersOpen ? "" : " disabled") +
      ">发送回答</button></div></form></div>"
    );
  }

  function updateMockChatDom() {
    var chat = document.getElementById("mockChat");
    var node = document.getElementById("mockMsgLast");
    var last = ui.mock.transcript[ui.mock.transcript.length - 1];
    if (!chat || !node || !last) return;
    node.innerHTML =
      '<div class="mock-bubble-role">面试官</div>' + nl2br(last.content);
    chat.scrollTop = chat.scrollHeight;
  }

  function startMockInterview() {
    if (ui.mock.generating) return;
    var context = getAiDraftContext();
    if (!context.resume) {
      showToast("请先在「简历版本库」创建或选择一份简历", "error");
      return;
    }
    if (!aiHasKey() || !state.settings.ai.model) {
      showToast("请先配置 AI 接口（数据页 → AI 接口），或使用本地服务代理一键填入", "error");
      return;
    }
    ui.mock.transcript = [];
    ui.mock.apiMessages = [];
    ui.mock.answers = 0;
    ui.mock.lastAnswer = "";
    ui.mock.done = false;
    ui.mock.stopped = false;
    ui.mock.apiMessages = buildMockMessages(context, ui.mock.count);
    runMockApiTurn(ui.mock.apiMessages, false);
  }

  function gotoAiSettings() {
    window.location.hash = "#data";
    window.setTimeout(function () {
      var input = document.getElementById("aiBaseUrl");
      if (!input) return;
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus({ preventScroll: true });
    }, 150);
  }

  function applyLocalProxySettings(button) {
    if (
      !/^https?:$/.test(location.protocol) ||
      !/^(127\.0\.0\.1|localhost)$/i.test(location.hostname)
    ) {
      showToast("仅本地服务页面支持一键代理", "error");
      return;
    }
    var originalButtonHtml = button ? button.innerHTML : "";
    if (button) {
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      button.innerHTML = icon("clock") + "连接中…";
    }
    var base = location.origin + "/api/ai";
    state.settings.ai = {
      enabled: true,
      baseUrl: base,
      model: state.settings.ai.model || "deepseek-chat",
      rememberKey: state.settings.ai.rememberKey,
      proxyKey: false,
    };
    saveState();
    return refreshProxyKeyMode()
      .then(function (status) {
        renderPage();
        if (!status.reachable) {
          showToast("无法连接本机服务，请确认已通过 start-with-ai.bat 启动", "error");
        } else if (aiHasKey()) {
          showToast(status.serverKey ? "已连接本机 AI 服务" : "本机服务已连接，将使用浏览器 Key");
        } else {
          showToast("本机服务已连通，但还没有可用的 Key。请检查 .env.local 后重启服务", "error");
        }
      })
      .finally(function () {
        if (button && button.isConnected) {
          button.disabled = false;
          button.removeAttribute("aria-busy");
          button.innerHTML = originalButtonHtml;
        }
      });
  }

  async function runMockApiTurn(messages, finalExpected) {
    ui.mock.generating = true;
    var controller = new AbortController();
    mockAbortController = controller;
    mockTimedOut = false;
    var idleTimer = null;
    var resetIdleTimer = function () {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(function () {
        mockTimedOut = true;
        controller.abort();
      }, 60000);
    };
    resetIdleTimer();
    ui.mock.transcript.push({ role: "assistant", content: "" });
    renderPage();
    try {
      await streamChatCompletion(
        getChatEndpoint(state.settings.ai.baseUrl),
        Store.getAiKey(),
        { model: state.settings.ai.model, messages: messages },
        function (piece) {
          resetIdleTimer();
          var lastMessage = ui.mock.transcript[ui.mock.transcript.length - 1];
          lastMessage.content += piece;
          updateMockChatDom();
        },
        controller.signal
      );
      var assistantContent = ui.mock.transcript[ui.mock.transcript.length - 1].content;
      messages.push({ role: "assistant", content: assistantContent });
      if (finalExpected) ui.mock.done = true;
      showToast("面试官已回应");
    } catch (error) {
      if (error && error.name === "AbortError") {
        var lastMessage = ui.mock.transcript[ui.mock.transcript.length - 1];
        if (lastMessage && lastMessage.content) {
          messages.push({ role: "assistant", content: lastMessage.content });
          if (finalExpected) ui.mock.done = true;
          else ui.mock.stopped = true;
          showToast("已停止，已保留生成的部分");
        } else if (lastMessage) {
          ui.mock.transcript.pop();
          var staleNode = document.getElementById("mockMsgLast");
          if (staleNode) staleNode.remove();
          ui.mock.stopped = true;
          showToast(
            mockTimedOut ? "AI 响应超时，请重试" : "已停止",
            mockTimedOut ? "error" : undefined
          );
        }
      } else {
        var emptyLast = ui.mock.transcript[ui.mock.transcript.length - 1];
        if (emptyLast && !emptyLast.content) {
          ui.mock.transcript.pop();
          var failedNode = document.getElementById("mockMsgLast");
          if (failedNode) failedNode.remove();
        }
        showToast(error && error.message ? error.message : "AI 调用失败", "error");
      }
    } finally {
      if (idleTimer) clearTimeout(idleTimer);
      ui.mock.generating = false;
      mockAbortController = null;
      renderPage();
    }
  }

  function submitMockAnswer(form) {
    if (ui.mock.generating) return;
    var input = form.querySelector("#mockAnswerInput");
    var answer = input ? String(input.value || "").trim() : "";
    if (!answer) return;
    ui.mock.lastAnswer = "";
    ui.mock.transcript.push({ role: "user", content: answer });
    var isFinal = ui.mock.answers + 1 >= ui.mock.count;
    ui.mock.answers += 1;
    ui.mock.apiMessages.push({ role: "user", content: answer });
    runMockApiTurn(ui.mock.apiMessages, isFinal);
  }

  function saveMockSession() {
    if (!ui.mock.transcript.length) return;
    var context = getAiDraftContext();
    var questionCount = ui.mock.count;
    var text = ui.mock.transcript
      .map(function (message) {
        return (message.role === "assistant" ? "面试官：" : "候选人：") + message.content;
      })
      .join("\n\n");
    state.aiOutputs.unshift({
      id: Store.createId("ai"),
      type: "mock",
      title:
        "模拟面试 · " +
        (context.role || "目标岗位") +
        " · " +
        questionCount +
        " 题",
      content: text,
      createdAt: nowIso(),
    });
    state.aiOutputs = state.aiOutputs.slice(0, 30);
    saveState("模拟面试记录已保存");
  }

  function renderAssistant() {
    var defaultResume = getDefaultResume();
    if (!ui.aiDraft.resumeId && defaultResume) ui.aiDraft.resumeId = defaultResume.id;
    var activeResume = state.resumes.find(function (resume) {
      return resume.id === ui.aiDraft.resumeId;
    });
    if (!activeResume && state.resumes[0]) {
      ui.aiDraft.resumeId = state.resumes[0].id;
      activeResume = state.resumes[0];
    }
    var aiReady = aiHasKey() && Boolean(state.settings.ai.model);
    var followupEnabled = aiReady && Boolean(ui.aiDraft.output) && !ui.aiDraft.generating;
    var tabs = [
      ["resume", "简历诊断"],
      ["job", "岗位匹配"],
      ["writing", "介绍与求职信"],
      ["interview", "面试题"],
      ["mock", "模拟面试"],
    ];

    return (
      '<div class="page-stack"><div class="page-intro"><div class="page-intro-copy"><h2>先给事实，再让 AI 整理</h2><p>本地规则助手可以直接运行。调用 AI 前会先展示提示词；没有配置接口时，可以把提示词复制到 Codex。</p></div><span class="status-badge" data-status="' +
      (aiReady ? "offer" : "written") +
      '">' +
      (aiReady ? "AI 已配置" : "本地规则模式") +
      "</span></div>" +
      '<div class="interview-grid"><section class="panel"><div class="panel-header"><div><h2 class="panel-title">应届生求职教练</h2><p class="panel-subtitle">所有生成结果都应由你核对事实</p></div></div><div class="panel-body"><div class="ai-tabs">' +
      tabs
        .map(function (tab) {
          return (
            '<button class="ai-tab ' +
            (ui.aiTab === tab[0] ? "is-active" : "") +
            '" type="button" data-action="ai-tab" data-tab="' +
            tab[0] +
            '">' +
            tab[1] +
            "</button>"
          );
        })
        .join("") +
      '</div><div class="form-grid">' +
      (ui.aiTab !== "resume" && ui.aiTab !== "job"
        ? '<div class="field span-2"><label for="aiResumeSelect">选择简历</label><select class="form-control" id="aiResumeSelect">' +
          (state.resumes.length
            ? state.resumes
                .map(function (resume) {
                  return (
                    '<option value="' +
                    escapeAttr(resume.id) +
                    '"' +
                    (ui.aiDraft.resumeId === resume.id ? " selected" : "") +
                    ">" +
                    escapeHtml(resume.title) +
                    " · " +
                    escapeHtml(resume.targetRole || "未设目标") +
                    "</option>"
                  );
                })
                .join("")
            : '<option value="">请先创建简历版本</option>') +
          "</select></div>"
        : "") +
      (ui.aiTab === "writing" || ui.aiTab === "mock"
        ? '<div class="field"><label for="aiCompany">目标公司</label><input class="form-control" id="aiCompany" value="' +
          escapeAttr(ui.aiDraft.company) +
          '" placeholder="例如：云图卫星科技"></div><div class="field"><label for="aiRole">目标岗位</label><input class="form-control" id="aiRole" value="' +
          escapeAttr(ui.aiDraft.role) +
          '" placeholder="例如：遥感算法工程师"></div><div class="field span-2"><label for="aiWritingType">生成类型</label><select class="form-control" id="aiWritingType"><option value="self"' +
          (ui.aiDraft.writingType === "self" ? " selected" : "") +
          '>1 分钟自我介绍</option><option value="cover"' +
          (ui.aiDraft.writingType === "cover" ? " selected" : "") +
          '>邮件求职信</option></select></div>'
        : "") +
      (ui.aiTab === "interview"
        ? '<div class="field span-2"><label for="aiInterviewType">面试类型</label><select class="form-control" id="aiInterviewType">' +
          ["技术面", "业务面", "HR 面", "综合面"]
            .map(function (type) {
              return (
                '<option value="' +
                type +
                '"' +
                (ui.aiDraft.interviewType === type ? " selected" : "") +
                ">" +
                type +
                "</option>"
              );
            })
            .join("") +
          "</select></div>"
        : "") +
      (ui.aiTab === "mock"
        ? '<div class="field"><label for="mockCountSelect">题量</label><select class="form-control" id="mockCountSelect"' +
          (ui.mock.transcript.length ? " disabled" : "") +
          '><option value="3"' +
          (ui.mock.count === 3 ? " selected" : "") +
          '>3 题</option><option value="5"' +
          (ui.mock.count === 5 ? " selected" : "") +
          '>5 题</option><option value="7"' +
          (ui.mock.count === 7 ? " selected" : "") +
          ">7 题</option></select></div>"
        : "") +
      '<div class="field span-2"><label for="aiJd">目标岗位 JD</label><textarea class="form-control" id="aiJd" placeholder="粘贴岗位职责和任职要求。越具体，分析越可靠。">' +
      escapeHtml(ui.aiDraft.jd) +
      "</textarea><small>岗位匹配和面试准备需要 JD；简历诊断可以只使用简历。</small></div></div>" +
      (ui.aiTab === "mock"
        ? renderMockPanel()
        : (ui.aiDraft.generating
          ? '<div class="coach-actions"><button class="button button-secondary" type="button" data-action="stop-ai">' +
            icon("stop") +
            "停止生成</button><span class=\"coach-hint\">AI 正在输出，可随时停止，已生成内容会保留</span></div>"
          : '<div class="coach-actions"><button class="button button-secondary" type="button" data-action="run-local-ai">' +
            icon("brain") +
            '本地分析</button><button class="button button-primary" type="button" data-action="run-api-ai">' +
            icon("sparkles") +
            "调用 AI</button></div>") +
          '<div style="margin-top:18px"><div class="panel-header" style="padding:0 0 10px;border:0"><div><h3 class="panel-title" style="font-size:13px">' +
          escapeHtml(ui.aiDraft.outputTitle || "分析结果") +
          '</h3><p class="panel-subtitle">生成内容保存在当前页面，可加入本地记录或复制。</p></div><button class="text-button" type="button" data-action="copy-ai-prompt">复制提示词</button></div><textarea class="prompt-output" id="aiOutputBox" readonly placeholder="' +
          (ui.aiDraft.generating ? "AI 正在生成，可随时点击停止。" : "点击本地分析或调用 AI 后，结果会显示在这里。") +
          '">' +
          escapeHtml(ui.aiDraft.output) +
          '</textarea><div class="coach-actions"><button class="button button-secondary button-sm" type="button" data-action="copy-ai-output"' +
          (ui.aiDraft.output ? "" : " disabled") +
          ">复制结果</button><button class=\"button button-secondary button-sm\" type=\"button\" data-action=\"save-ai-output\"" +
          (ui.aiDraft.output ? "" : " disabled") +
          ">保存这次结果</button><a class=\"button button-secondary button-sm\" href=\"#data\">配置 AI 接口</a></div>" +
          '<form class="ai-followup" data-form="ai-followup"><label for="aiFollowupInput">基于当前结果继续追问</label><div class="ai-followup-row"><input class="form-control" id="aiFollowupInput" type="text" placeholder="例如：把项目经历压缩成三条，突出数据规模" autocomplete="off" value="' +
          escapeAttr(ui.aiDraft.followup) +
          '"' +
          (followupEnabled ? "" : " disabled") +
          '><button class="button button-secondary" type="submit"' +
          (followupEnabled ? "" : " disabled") +
          ">追问</button></div><small>" +
          (aiReady
            ? "会连同上面的结果一起发送，适合压缩、改写或追问某一段。"
            : "配置 AI 接口后，可基于结果继续追问。") +
          "</small></form></div>") +
      "</div></section>" +
      '<aside class="panel"><div class="panel-header"><div><h2 class="panel-title">先准备这些事实</h2><p class="panel-subtitle">缺少事实时，先保留待补充</p></div></div><div class="panel-body question-stack"><div class="question-card"><div class="question-card-head">' +
      icon("file") +
      '<strong>简历</strong></div><p>写明教育、实习、项目、校园经历。每段至少说清角色、行动和结果。</p></div><div class="question-card"><div class="question-card-head">' +
      icon("briefcase") +
      '<strong>岗位</strong></div><p>粘贴完整 JD，保留职责、硬要求、技能关键词和加分项。</p></div><div class="question-card"><div class="question-card-head">' +
      icon("warning") +
      '<strong>事实边界</strong></div><p>没有数字就写“待补充”。不要为了简历好看编造规模、效果或工作年限。</p></div><div class="question-card"><div class="question-card-head">' +
      icon("copy") +
      '<strong>Codex 工作流</strong></div><p>先生成并复制提示词，在 Codex 中处理，再把结果粘贴回本地简历或面试记录。</p></div>' +
      (state.aiOutputs.length
        ? '<div class="question-card"><div class="question-card-head">' +
          icon("book") +
          '<strong>最近保存</strong></div>' +
          state.aiOutputs
            .slice(0, 3)
            .map(function (output) {
              return (
                '<details class="saved-output"><summary>' +
                escapeHtml(output.title) +
                "</summary><p>" +
                escapeHtml(output.content.slice(0, 260)) +
                (output.content.length > 260 ? "…" : "") +
                "</p></details>"
              );
            })
            .join("") +
          "</div>"
        : "") +
      "</div></aside></div></div>"
    );
  }

  function getLastSixMonths() {
    var months = [];
    var now = new Date();
    for (var index = 5; index >= 0; index -= 1) {
      var date = new Date(now.getFullYear(), now.getMonth() - index, 1);
      var key = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
      months.push({
        key: key,
        label: new Intl.DateTimeFormat("zh-CN", { month: "short" }).format(date),
        count: state.applications.filter(function (application) {
          return application.appliedAt && application.appliedAt.startsWith(key);
        }).length,
      });
    }
    return months;
  }

  function getMetrics() {
    var total = state.applications.length;
    var replies = state.applications.filter(function (application) {
      return ["written", "interview", "offer"].includes(application.status);
    }).length;
    var interviews = state.applications.filter(function (application) {
      return ["interview", "offer"].includes(application.status);
    }).length;
    var offers = state.applications.filter(function (application) {
      return application.status === "offer";
    }).length;
    return {
      total: total,
      replyRate: total ? Math.round((replies / total) * 100) : 0,
      interviewRate: total ? Math.round((interviews / total) * 100) : 0,
      offerRate: total ? Math.round((offers / total) * 100) : 0,
    };
  }

  function formatTimestamp(value) {
    var date = new Date(value || "");
    if (Number.isNaN(date.getTime())) return "尚未导出";
    return new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  }

  function getBackupSummary() {
    var counts = {
      resumes: state.resumes.length,
      applications: state.applications.length,
      interviews: state.interviews.length,
    };
    var recordCount = counts.resumes + counts.applications + counts.interviews;
    var backedUp =
      Number(state.settings.revision) > 0 &&
      Number(state.settings.lastBackupRevision) === Number(state.settings.revision);
    return {
      counts: counts,
      recordCount: recordCount,
      backedUp: backedUp,
      label: backedUp ? "备份是最新的" : state.settings.lastBackupAt ? "有未备份改动" : "尚未备份",
      detail: backedUp
        ? "上次导出于 " + formatTimestamp(state.settings.lastBackupAt) + "。"
        : state.settings.lastBackupAt
          ? "上次导出于 " + formatTimestamp(state.settings.lastBackupAt) + "，之后数据已有改动。"
          : "本地数据只保存在这个浏览器，建议先导出一份 JSON。",
    };
  }

  function renderDataSettings() {
    var metrics = getMetrics();
    var months = getLastSixMonths();
    var maxMonth = Math.max(
      1,
      Math.max.apply(
        null,
        months.map(function (month) {
          return month.count;
        })
      )
    );
    var aiKey = Store.getAiKey();
    var aiReadyNow =
      Boolean(aiKey || state.settings.ai.proxyKey) && Boolean(state.settings.ai.model);
    var canUseLocalService =
      /^https?:$/.test(location.protocol) &&
      /^(127\.0\.0\.1|localhost)$/i.test(location.hostname);
    var usingLocalService =
      canUseLocalService &&
      isLocalProxyUrl(state.settings.ai.baseUrl) &&
      Boolean(state.settings.ai.proxyKey);
    var backup = getBackupSummary();
    var session = readSession();
    var account = session && session.account ? session.account : "本机账号";

    return (
      '<div class="page-stack"><div class="page-intro"><div class="page-intro-copy"><h2>数据留在本机，随时可以带走</h2><p>设置求职目标、每周投递量、AI 接口和备份。导出的 JSON 不包含 API Key。</p></div><button class="button button-secondary" type="button" data-action="export-data">' +
      icon("download") +
      "导出备份</button></div>" +
      '<div class="stats-strip">' +
      metric("累计投递", metrics.total, "个", "briefcase") +
      metric("回复率", metrics.replyRate, "%", "send") +
      metric("面试率", metrics.interviewRate, "%", "mic") +
      metric("Offer 率", metrics.offerRate, "%", "target") +
      "</div>" +
      '<div class="data-overview"><section class="panel"><div class="panel-header"><div><h2 class="panel-title">近 6 个月投递趋势</h2><p class="panel-subtitle">按投递日期统计</p></div></div><div class="panel-body"><div class="chart-area">' +
      months
        .map(function (month, index, array) {
          return (
            '<div class="bar-column' +
            (index === array.length - 1 ? " is-current" : "") +
            '"><span class="bar-value">' +
            month.count +
            '</span><span class="bar-shape" style="--height:' +
            Math.max(3, Math.round((month.count / maxMonth) * 100)) +
            '%"></span><span class="bar-label">' +
            month.label +
            "</span></div>"
          );
        })
        .join("") +
      '</div></div></section><section class="panel"><div class="panel-header"><div><h2 class="panel-title">阶段分布</h2><p class="panel-subtitle">用于发现停滞阶段</p></div></div><div class="panel-body"><div class="distribution-list">' +
      STATUSES.map(function (status) {
        var count = state.applications.filter(function (application) {
          return application.status === status.id;
        }).length;
        return (
          '<div class="distribution-row"><span>' +
          escapeHtml(status.label) +
          '</span><div class="funnel-track"><span style="--width:' +
          Math.round((count / Math.max(1, metrics.total)) * 100) +
          "%;--bar-color:" +
          status.color +
          '"></span></div><strong>' +
          count +
          "</strong></div>"
        );
      }).join("") +
      '</div></div></section></div><div class="data-layout">' +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">个人求职资料</h2><p class="panel-subtitle">用于工作台提示和生成提示词</p></div></div><div class="panel-body"><form class="settings-form" data-form="profile">' +
      '<div class="form-grid"><div class="field"><label for="profileName">姓名</label><input class="form-control" id="profileName" name="name" value="' +
      escapeAttr(state.profile.name) +
      '" placeholder="用于页面问候"></div><div class="field"><label for="profileDegree">学历</label><input class="form-control" id="profileDegree" name="degree" value="' +
      escapeAttr(state.profile.degree) +
      '" placeholder="本科 / 硕士"></div><div class="field"><label for="profileSchool">学校</label><input class="form-control" id="profileSchool" name="school" value="' +
      escapeAttr(state.profile.school) +
      '" placeholder="学校名称"></div><div class="field"><label for="profileMajor">专业</label><input class="form-control" id="profileMajor" name="major" value="' +
      escapeAttr(state.profile.major) +
      '" placeholder="专业名称"></div><div class="field"><label for="profileGraduation">毕业届别</label><input class="form-control" id="profileGraduation" name="graduation" value="' +
      escapeAttr(state.profile.graduation) +
      '" placeholder="2027 届"></div><div class="field"><label for="profileCities">目标城市</label><input class="form-control" id="profileCities" name="targetCities" value="' +
      escapeAttr(state.profile.targetCities) +
      '" placeholder="武汉、北京"></div><div class="field span-2"><label for="profileRoles">目标岗位</label><input class="form-control" id="profileRoles" name="targetRoles" value="' +
      escapeAttr(state.profile.targetRoles) +
          '" placeholder="遥感算法、GIS 开发、自然资源信息化"></div><div class="field"><label for="profileWeeklyGoal">每周投递目标</label><input class="form-control" id="profileWeeklyGoal" name="weeklyGoal" type="number" min="1" max="50" value="' +
      state.profile.weeklyGoal +
      '"></div><div class="field"><label for="profileHours">每周可用时间（小时）</label><input class="form-control" id="profileHours" name="availableHours" type="number" min="1" max="80" value="' +
      state.profile.availableHours +
      '"></div></div><div style="display:flex;justify-content:flex-end"><button class="button button-primary" type="submit">保存个人资料</button></div></form></div></section>' +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">AI 接口</h2><p class="panel-subtitle">支持 OpenAI 兼容的 Chat Completions 接口</p></div><span class="status-badge" role="status" aria-live="polite" data-status="' +
      (aiReadyNow ? "offer" : "written") +
      '">' +
      (usingLocalService ? "本机服务已连接" : aiReadyNow ? "已配置" : "尚未配置") +
      "</span></div><div class=\"panel-body\"><form class=\"settings-form\" data-form=\"ai-settings\"><div class=\"form-grid\"><div class=\"field span-2\"><label for=\"aiBaseUrl\">接口地址</label><input class=\"form-control\" id=\"aiBaseUrl\" name=\"baseUrl\" value=\"" +
      escapeAttr(state.settings.ai.baseUrl) +
          '" placeholder="https://api.openai.com/v1"><small>支持 OpenAI 兼容接口；填基础地址或完整的 /chat/completions 地址都可以。使用本地代理时填 http://127.0.0.1:端口/api/ai。</small></div><div class="field"><label for="aiModel">模型名称</label><input class="form-control" id="aiModel" name="model" value="' +
      escapeAttr(state.settings.ai.model) +
      '" placeholder="填写你账号可用的模型名"></div><div class="field"><label for="aiKey">API Key</label><input class="form-control" id="aiKey" name="apiKey" type="password" autocomplete="new-password" spellcheck="false" placeholder="' +
      (aiKey
        ? "已保存，留空则不修改"
        : isLocalProxyUrl(state.settings.ai.baseUrl)
          ? "留空则使用服务端 Key"
          : "粘贴 API Key") +
      '"><small>浏览器内 Key 只保存在当前设备；本地服务会读取 .env.local。使用启动脚本时通常不需要手动填写。</small></div><div class="field span-2"><label class="check-row"><input type="checkbox" name="rememberKey"' +
      (state.settings.ai.rememberKey ? " checked" : "") +
      ">在这台电脑上记住 Key（不建议在共用电脑启用）</label></div></div><div style=\"display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end\">" +
      (canUseLocalService && !usingLocalService
        ? '<button class="button button-secondary" type="button" data-action="use-local-proxy">' +
          icon("server") +
          "使用本机服务</button>"
        : "") +
      '<button class="button button-secondary" type="button" data-action="clear-ai-key">清除浏览器 Key</button><button class="button button-secondary" type="button" data-action="test-ai">测试连接</button><button class="button button-primary" type="submit">保存 AI 设置</button></div></form></div></section>' +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">本地备份</h2><p class="panel-subtitle">换浏览器或清理数据前先导出</p></div><span class="status-badge" data-status="' +
      (backup.backedUp ? "offer" : "interview") +
      '">' +
      escapeHtml(backup.label) +
      "</span></div><div class=\"panel-body\"><div class=\"backup-summary\"><div><strong>" +
      escapeHtml(backup.label) +
      "</strong><p>" +
      escapeHtml(backup.detail) +
      '</p></div><div class="backup-facts"><span>简历 ' +
      backup.counts.resumes +
      "</span><span>投递 " +
      backup.counts.applications +
      "</span><span>面试 " +
      backup.counts.interviews +
      "</span></div></div><div class=\"backup-actions\"><button class=\"button button-secondary button-block\" type=\"button\" data-action=\"export-data\">" +
      icon("download") +
      '导出 JSON</button><button class="button button-secondary button-block" type="button" data-action="import-data">' +
      icon("upload") +
      '导入 JSON</button><button class="button button-secondary button-block backup-calendar" type="button" data-action="export-calendar">' +
      icon("calendar") +
      '导出面试日历</button><button class="button button-secondary button-block" type="button" data-action="export-csv">' +
      icon("download") +
      '导出投递 CSV</button></div><input id="importFile" type="file" accept=".json,application/json" hidden><p class="help-text" style="margin:14px 0 0">备份包含简历、投递、面试和设置，不包含 API Key。导入会替换当前浏览器中的数据。</p><p class="help-text">ICS 只用于把面试日期加入日历，不能替代完整数据备份。</p></div></section>' +
      '<section class="panel"><div class="panel-header"><div><h2 class="panel-title">账号</h2><p class="panel-subtitle">虚拟登录，只在本机生效</p></div><span class="status-badge" data-status="written">已登录</span></div><div class="panel-body"><div class="backup-summary"><div><strong>' +
      escapeHtml(account) +
      '</strong><p>密码不会保存。退出登录只清除登录状态，求职数据保留。</p></div><button class="button button-secondary" type="button" data-action="logout">退出登录</button></div></div></section>' +
      '<section class="panel danger-zone"><div class="panel-header"><div><h2 class="panel-title">清空本地数据</h2><p class="panel-subtitle">此操作无法通过普通刷新恢复</p></div></div><div class="panel-body"><button class="button button-danger" type="button" data-action="clear-data">清空全部数据</button></div></section></div></div>'
    );
  }

  function bindPageInputs() {
    var appSearch = document.getElementById("appSearchInput");
    if (appSearch) {
      appSearch.addEventListener("input", function (event) {
        ui.appSearch = event.target.value;
        refreshApplicationBoard();
      });
    }
    var appStatus = document.getElementById("appStatusFilter");
    if (appStatus) {
      appStatus.addEventListener("change", function (event) {
        ui.appStatus = event.target.value;
        refreshApplicationBoard();
      });
    }
    var appSort = document.getElementById("appSortSelect");
    if (appSort) {
      appSort.addEventListener("change", function (event) {
        ui.appSort = event.target.value;
        renderPage();
      });
    }
    var resumeSearch = document.getElementById("resumeSearchInput");
    if (resumeSearch) {
      resumeSearch.addEventListener("input", function (event) {
        ui.resumeSearch = event.target.value;
        withFocusPreserved("resumeSearchInput", renderPage);
      });
    }
    var interviewFilter = document.getElementById("interviewFilter");
    if (interviewFilter) {
      interviewFilter.addEventListener("change", function (event) {
        ui.interviewFilter = event.target.value;
        renderPage();
      });
    }
    ["aiJd", "aiCompany", "aiRole"].forEach(function (id) {
      var element = document.getElementById(id);
      if (!element) return;
      element.addEventListener("input", function (event) {
        var map = { aiJd: "jd", aiCompany: "company", aiRole: "role" };
        ui.aiDraft[map[id]] = event.target.value;
      });
    });
    var aiFollowup = document.getElementById("aiFollowupInput");
    if (aiFollowup) {
      aiFollowup.addEventListener("input", function (event) {
        ui.aiDraft.followup = event.target.value;
      });
    }
    var aiResume = document.getElementById("aiResumeSelect");
    if (aiResume) {
      aiResume.addEventListener("change", function (event) {
        ui.aiDraft.resumeId = event.target.value;
      });
    }
    var writingType = document.getElementById("aiWritingType");
    if (writingType) {
      writingType.addEventListener("change", function (event) {
        ui.aiDraft.writingType = event.target.value;
      });
    }
    var interviewType = document.getElementById("aiInterviewType");
    if (interviewType) {
      interviewType.addEventListener("change", function (event) {
        ui.aiDraft.interviewType = event.target.value;
      });
    }
  }

  function withFocusPreserved(id, callback) {
    var input = document.getElementById(id);
    var start = input ? input.selectionStart : null;
    var end = input ? input.selectionEnd : null;
    callback();
    var next = document.getElementById(id);
    if (next) {
      next.focus();
      if (start != null) next.setSelectionRange(start, end);
    }
  }

  function refreshApplicationBoard() {
    if (ui.route !== "applications") return;
    var board = document.getElementById("applicationBoard");
    if (!board) return;
    var filtered = state.applications
      .filter(function (application) {
        var haystack = [
          application.company,
          application.position,
          application.city,
          application.notes,
          application.nextAction,
        ]
          .join(" ")
          .toLowerCase();
        return (
          (!ui.appSearch || haystack.includes(ui.appSearch.toLowerCase())) &&
          (ui.appStatus === "all" || application.status === ui.appStatus)
        );
      })
      .sort(function (a, b) {
        if (ui.appSort === "company") return a.company.localeCompare(b.company, "zh-CN");
        if (ui.appSort === "due") {
          return (a.nextActionAt || "9999-12-31").localeCompare(
            b.nextActionAt || "9999-12-31"
          );
        }
        return b.updatedAt.localeCompare(a.updatedAt);
      });
    board.innerHTML = STATUSES.map(function (status) {
      return renderKanbanColumn(status, filtered);
    }).join("");
  }

  function openModal(options) {
    if (!modalRoot.children.length) lastFocusedElement = document.activeElement;
    var wide = options.wide ? " modal-wide" : "";
    var extraClass = options.className ? " " + options.className : "";
    modalRoot.innerHTML =
      '<div class="modal-layer" data-modal-backdrop><div class="modal' +
      wide +
      extraClass +
      '" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><header class="modal-header"><div><h2 id="modalTitle">' +
      escapeHtml(options.title) +
      "</h2>" +
      (options.subtitle ? "<p>" + escapeHtml(options.subtitle) + "</p>" : "") +
      '</div><button class="modal-close" type="button" data-action="close-modal" aria-label="关闭">' +
      icon("close") +
      "</button></header>" +
      options.body +
      "</div></div>";
    document.body.style.overflow = "hidden";
    var focusTarget =
      modalRoot.querySelector(
        'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled])'
      ) || modalRoot.querySelector(".modal-close");
    if (focusTarget) focusTarget.focus();
  }

  function closeModal() {
    modalRoot.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocusedElement && lastFocusedElement.focus) lastFocusedElement.focus();
    lastFocusedElement = null;
  }

  function openApplicationModal(id, statusPreset) {
    var application = state.applications.find(function (item) {
      return item.id === id;
    });
    var initial = application || {
      company: "",
      position: "",
      status: statusPreset || "applied",
      city: "",
      salary: "",
      source: "",
      resumeId: getDefaultResume() ? getDefaultResume().id : "",
      appliedAt: todayIso(),
      priority: "medium",
      nextAction: "",
      nextActionAt: "",
      contact: "",
      notes: "",
    };
    var resumeOptions =
      '<option value="">未绑定简历</option>' +
      state.resumes
        .map(function (resume) {
          return (
            '<option value="' +
            escapeAttr(resume.id) +
            '"' +
            (initial.resumeId === resume.id ? " selected" : "") +
            ">" +
            escapeHtml(resume.title) +
            "</option>"
          );
        })
        .join("");

    openModal({
      title: application ? "编辑投递" : "新增投递",
      subtitle: "记录公司、岗位和下一次要做的动作",
      body:
        '<form data-form="application" data-id="' +
        escapeAttr(application ? application.id : "") +
        '"><div class="modal-body"><div class="form-grid">' +
        field("公司名称", "company", initial.company, "例如：长江空间信息", true) +
        field("岗位名称", "position", initial.position, "例如：遥感算法工程师", true) +
        '<div class="field"><label for="appStatus">当前阶段</label><select class="form-control" id="appStatus" name="status">' +
        STATUSES.map(function (status) {
          return (
            '<option value="' +
            status.id +
            '"' +
            (initial.status === status.id ? " selected" : "") +
            ">" +
            status.label +
            "</option>"
          );
        }).join("") +
        '</select></div><div class="field"><label for="appPriority">优先级</label><select class="form-control" id="appPriority" name="priority">' +
        '<option value="high"' +
        (initial.priority === "high" ? " selected" : "") +
        '>高优先</option><option value="medium"' +
        (initial.priority === "medium" ? " selected" : "") +
        '>正常</option><option value="low"' +
        (initial.priority === "low" ? " selected" : "") +
        ">低优先</option></select></div>" +
        field("城市", "city", initial.city, "例如：武汉") +
        field("薪资范围", "salary", initial.salary, "例如：12K—18K") +
        field("信息来源", "source", initial.source, "校招官网、宣讲会、招聘平台") +
        field("投递日期", "appliedAt", initial.appliedAt, "", false, "date") +
        '<div class="field span-2"><label for="resumeId">使用简历</label><select class="form-control" id="resumeId" name="resumeId">' +
        resumeOptions +
        "</select></div>" +
        field("下一步动作", "nextAction", initial.nextAction, "例如：确认简历筛选状态", false, "text", "span-2") +
        field("跟进日期", "nextActionAt", initial.nextActionAt, "", false, "date") +
        field("联系人 / 渠道", "contact", initial.contact, "例如：校招邮箱") +
        '<div class="field span-2"><label for="notes">备注</label><textarea class="form-control" id="notes" name="notes" rows="4" placeholder="记录 JD 重点、岗位偏好、投递链接或注意事项">' +
        escapeHtml(initial.notes) +
        "</textarea></div></div></div>" +
        '<footer class="modal-footer">' +
        (application
          ? '<button class="button button-danger button-sm" type="button" data-action="delete-application" data-id="' +
            escapeAttr(application.id) +
            '">删除</button>'
          : "") +
        '<button class="button button-secondary" type="button" data-action="close-modal">取消</button><button class="button button-primary" type="submit">保存投递</button></footer></form>',
    });
  }

  function field(label, name, value, placeholder, required, type, className) {
    var id = "field_" + name;
    return (
      '<div class="field ' +
      (className || "") +
      '"><label for="' +
      id +
      '">' +
      escapeHtml(label) +
      (required ? ' <span aria-hidden="true" style="color:var(--danger)">*</span>' : "") +
      '</label><input class="form-control" id="' +
      id +
      '" name="' +
      name +
      '" type="' +
      (type || "text") +
      '" value="' +
      escapeAttr(value) +
      '" placeholder="' +
      escapeAttr(placeholder || "") +
      '"' +
      (required ? " required" : "") +
      ' autocomplete="off"' +
      '><span class="form-error">请填写' +
      escapeHtml(label.replace(/\s*\(.*\)\s*/, "")) +
      "</span></div>"
    );
  }

  function saveApplicationForm(form) {
    var data = new FormData(form);
    var company = String(data.get("company") || "").trim();
    var position = String(data.get("position") || "").trim();
    var valid = true;
    form.querySelectorAll("[required]").forEach(function (input) {
      var parent = input.closest(".field");
      var empty = !input.value.trim();
      parent.classList.toggle("has-error", empty);
      if (empty) valid = false;
    });
    if (!valid) {
      var firstInvalid = form.querySelector(".field.has-error input, .field.has-error textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var id = form.dataset.id;
    var existing = state.applications.find(function (item) {
      return item.id === id;
    });
    var nextStatus = String(data.get("status"));
    var now = nowIso();
    var application = {
      id: existing ? existing.id : Store.createId("application"),
      company: company,
      position: position,
      status: nextStatus,
      city: String(data.get("city") || "").trim(),
      salary: String(data.get("salary") || "").trim(),
      source: String(data.get("source") || "").trim(),
      resumeId: String(data.get("resumeId") || ""),
      appliedAt: String(data.get("appliedAt") || ""),
      priority: String(data.get("priority") || "medium"),
      nextAction: String(data.get("nextAction") || "").trim(),
      nextActionAt: String(data.get("nextActionAt") || ""),
      contact: String(data.get("contact") || "").trim(),
      notes: String(data.get("notes") || "").trim(),
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
      history: existing ? existing.history : [{ id: Store.createId("history"), status: nextStatus, at: now }],
    };
    if (existing && existing.status !== nextStatus) {
      application.history.push({
        id: Store.createId("history"),
        status: nextStatus,
        at: now,
      });
    }
    if (existing) {
      state.applications = state.applications.map(function (item) {
        return item.id === existing.id ? application : item;
      });
    } else {
      state.applications.unshift(application);
    }
    saveState(existing ? "投递记录已更新" : "投递记录已添加");
    closeModal();
    renderPage();
  }

  function openOfferDecisionModal(id) {
    var application = state.applications.find(function (item) {
      return item.id === id;
    });
    if (!application) return;
    var decision = application.decision || { scores: {} };
    var scoreControls = OFFER_CRITERIA.map(function (criterion) {
      var score = decision.scores[criterion.id] || 3;
      return (
        '<div class="offer-score-field"><div class="offer-score-head"><label for="offer_' +
        escapeAttr(criterion.id) + '">' + escapeHtml(criterion.label) + '</label><output for="offer_' +
        escapeAttr(criterion.id) + '">' + score + "</output></div><input type=\"range\" min=\"1\" max=\"5\" step=\"1\" value=\"" +
        score + '" data-offer-score="' + escapeAttr(criterion.id) +
        '" id="offer_' + escapeAttr(criterion.id) + '" aria-label="' +
        escapeAttr(criterion.label + "评分") + '"><span class="offer-score-scale"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></span></div>'
      );
    }).join("");

    openModal({
      title: "编辑 Offer 评分",
      subtitle: application.company + " · " + application.position,
      wide: true,
      body:
        '<form data-form="offer-decision" data-id="' + escapeAttr(application.id) + '">' +
        '<div class="modal-body"><div class="offer-decision-form">' +
        '<aside class="offer-score-summary" aria-live="polite"><span>当前加权分</span><strong id="offerModalScore">' +
        calculateOfferScore(application, state.settings.offerWeights || DEFAULT_OFFER_WEIGHTS) +
        '</strong><small>/100</small></aside>' +
        '<div class="offer-score-grid">' + scoreControls + "</div>" +
        '<div class="form-grid">' +
        '<div class="field"><label for="offerDeadline">回复截止日</label><input class="form-control" id="offerDeadline" name="deadline" type="date" value="' +
        escapeAttr(decision.deadline || "") + '"></div>' +
        '<div class="field span-2"><label for="offerPackage">薪资包裹</label><textarea class="form-control" id="offerPackage" name="packageNote" rows="3" placeholder="固定薪资、奖金、补贴、公积金、签约金等">' +
        escapeHtml(decision.packageNote || "") + "</textarea></div>" +
        '<div class="field"><label for="offerPros">优势</label><textarea class="form-control" id="offerPros" name="pros" rows="3" placeholder="最吸引你的 2 到 3 点">' +
        escapeHtml(decision.pros || "") + "</textarea></div>" +
        '<div class="field"><label for="offerConcerns">顾虑</label><textarea class="form-control" id="offerConcerns" name="concerns" rows="3" placeholder="签约前需要确认的问题">' +
        escapeHtml(decision.concerns || "") + "</textarea></div>" +
        "</div></div></div>" +
        '<footer class="modal-footer"><button class="button button-secondary" type="button" data-action="close-modal">取消</button><button class="button button-primary" type="submit">保存评分</button></footer></form>',
    });

    var form = modalRoot.querySelector('form[data-form="offer-decision"]');
    if (!form) return;
    var weights = state.settings.offerWeights || DEFAULT_OFFER_WEIGHTS;
    function updatePreview() {
      var scores = {};
      form.querySelectorAll("[data-offer-score]").forEach(function (input) {
        scores[input.dataset.offerScore] = Number(input.value);
        var output = form.querySelector('output[for="' + input.id + '"]');
        if (output) output.textContent = input.value;
      });
      var preview = calculateOfferScore({ decision: { scores: scores } }, weights);
      var scoreDisplay = document.getElementById("offerModalScore");
      if (scoreDisplay) scoreDisplay.textContent = String(preview);
    }
    form.querySelectorAll("[data-offer-score]").forEach(function (input) {
      input.addEventListener("input", updatePreview);
    });
  }

  function saveOfferDecisionForm(form) {
    var id = form.dataset.id;
    var application = state.applications.find(function (item) {
      return item.id === id;
    });
    if (!application) return;
    var data = new FormData(form);
    var scores = {};
    form.querySelectorAll("[data-offer-score]").forEach(function (input) {
      scores[input.dataset.offerScore] = Math.min(5, Math.max(1, Number(input.value) || 3));
    });
    application.decision = {
      scores: scores,
      deadline: String(data.get("deadline") || ""),
      packageNote: String(data.get("packageNote") || "").trim(),
      pros: String(data.get("pros") || "").trim(),
      concerns: String(data.get("concerns") || "").trim(),
    };
    application.updatedAt = nowIso();
    saveState("Offer 评分已保存");
    closeModal();
    renderPage();
  }

  function toggleChecklistItem(id) {
    var item = state.checklist.find(function (entry) {
      return entry.id === id;
    });
    if (!item) return;
    item.done = !item.done;
    item.updatedAt = nowIso();
    saveState(item.done ? "材料已完成" : "材料已恢复待办");
    renderPage();
  }

  function saveChecklistItemForm(form) {
    var data = new FormData(form);
    var label = String(data.get("label") || "").trim();
    if (!label) {
      form.classList.add("has-error");
      var input = form.querySelector("input");
      if (input) input.focus();
      return;
    }
    form.classList.remove("has-error");
    state.checklist.push({
      id: Store.createId("checklist"),
      label: label,
      description: "自定义材料",
      done: false,
      custom: true,
      updatedAt: nowIso(),
    });
    saveState("材料项已添加");
    renderPage();
  }

  function deleteChecklistItem(id) {
    var item = state.checklist.find(function (entry) {
      return entry.id === id;
    });
    if (!item || !item.custom) return;
    var position = state.checklist.indexOf(item);
    state.checklist = state.checklist.filter(function (entry) {
      return entry.id !== id;
    });
    saveState();
    renderPage();
    showToast("已删除“" + item.label + "”", null, {
      label: "撤销",
      onClick: function () {
        state.checklist.splice(Math.min(position, state.checklist.length), 0, item);
        saveState("材料项已恢复");
        renderPage();
      },
    });
  }

  function openResumeModal(id) {
    var resume = state.resumes.find(function (item) {
      return item.id === id;
    });
    var initial = resume || {
      title: "",
      targetRole: "",
      version: "v1",
      tags: [],
      summary: "",
      content: "",
      isDefault: state.resumes.length === 0,
    };
    openModal({
      title: resume ? "编辑简历版本" : "新增简历版本",
      subtitle: "建议按岗位方向拆分，不要把一份简历投给所有岗位",
      wide: true,
      body:
        '<form data-form="resume" data-id="' +
        escapeAttr(resume ? resume.id : "") +
        '"><div class="modal-body"><div class="form-grid">' +
        field("版本名称", "title", initial.title, "例如：遥感算法 · 校招版", true) +
        field("目标岗位", "targetRole", initial.targetRole, "例如：遥感算法工程师") +
        field("版本号", "version", initial.version, "例如：v1") +
        field("技能标签", "tags", initial.tags.join("、"), "用逗号或顿号分隔，例如：遥感、Python、GDAL", false) +
        '<div class="field span-2"><label for="summary">一句话摘要</label><input class="form-control" id="summary" name="summary" value="' +
        escapeAttr(initial.summary) +
        '" placeholder="这份简历主要突出什么"></div><div class="field span-2"><label for="content">简历正文</label><textarea class="form-control" id="content" name="content" rows="16" required placeholder="直接粘贴文本简历。建议包含教育背景、实习、项目、校园经历、技能。没有数字的地方写待补充。">' +
        escapeHtml(initial.content) +
        '</textarea><span class="form-error">请填写简历正文</span><small>如果使用了待补充标记，提交投递前记得补齐或删除。</small></div><div class="field span-2"><label class="check-row"><input type="checkbox" name="isDefault"' +
        (initial.isDefault ? " checked" : "") +
        ">设为默认简历</label></div></div></div><footer class=\"modal-footer\"><button class=\"button button-secondary\" type=\"button\" data-action=\"close-modal\">取消</button><button class=\"button button-primary\" type=\"submit\">" +
        (resume ? "保存版本" : "添加版本") +
        "</button></footer></form>",
    });
  }

  function saveResumeForm(form) {
    var data = new FormData(form);
    var valid = true;
    form.querySelectorAll("[required]").forEach(function (input) {
      var parent = input.closest(".field");
      var empty = !input.value.trim();
      parent.classList.toggle("has-error", empty);
      if (empty) valid = false;
    });
    if (!valid) {
      var firstInvalid = form.querySelector(".field.has-error input, .field.has-error textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    var id = form.dataset.id;
    var existing = state.resumes.find(function (item) {
      return item.id === id;
    });
    var now = nowIso();
    var isDefault = data.get("isDefault") === "on";
    var tags = String(data.get("tags") || "")
      .split(/[、,，]/)
      .map(function (tag) {
        return tag.trim();
      })
      .filter(Boolean);
    var resume = {
      id: existing ? existing.id : Store.createId("resume"),
      title: String(data.get("title") || "").trim(),
      targetRole: String(data.get("targetRole") || "").trim(),
      version: String(data.get("version") || "v1").trim(),
      tags: tags,
      summary: String(data.get("summary") || "").trim(),
      content: String(data.get("content") || "").trim(),
      isDefault: isDefault || state.resumes.length === 0,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
    };
    if (resume.isDefault) {
      state.resumes = state.resumes.map(function (item) {
        return { ...item, isDefault: false };
      });
    }
    if (existing) {
      state.resumes = state.resumes.map(function (item) {
        return item.id === existing.id ? resume : item;
      });
    } else {
      state.resumes.unshift(resume);
    }
    if (!state.resumes.some(function (item) { return item.isDefault; }) && state.resumes[0]) {
      state.resumes[0].isDefault = true;
    }
    saveState(existing ? "简历版本已更新" : "简历版本已添加");
    closeModal();
    renderPage();
  }

  function openInterviewModal(id, presetApplicationId) {
    var interview = state.interviews.find(function (item) {
      return item.id === id;
    });
    var linkedApplication = state.applications.find(function (item) {
      return item.id === (presetApplicationId || (interview ? interview.applicationId : ""));
    });
    var initial = interview || {
      applicationId: presetApplicationId || "",
      company: linkedApplication ? linkedApplication.company : "",
      position: linkedApplication ? linkedApplication.position : "",
      date: todayIso(),
      time: "",
      type: "业务面",
      round: "一面",
      location: "",
      prepQuestions: "",
      reflection: "",
      confidence: 3,
    };
    var applicationOptions =
      '<option value="">不关联投递</option>' +
      state.applications
        .map(function (application) {
          return (
            '<option value="' +
            escapeAttr(application.id) +
            '"' +
            (initial.applicationId === application.id ? " selected" : "") +
            ">" +
            escapeHtml(application.company + " · " + application.position) +
            "</option>"
          );
        })
        .join("");

    openModal({
      title: interview ? "编辑面试记录" : "新增面试",
      subtitle: "把准备问题和面试后的复盘放在同一处",
      wide: true,
      body:
        '<form data-form="interview" data-id="' +
        escapeAttr(interview ? interview.id : "") +
        '"><div class="modal-body"><div class="form-grid"><div class="field span-2"><label for="linkedApplication">关联投递</label><select class="form-control" id="linkedApplication" name="applicationId">' +
        applicationOptions +
        "</select><small>选择后会自动填入公司和岗位，仍可手动修改。</small></div>" +
        field("公司", "company", initial.company, "例如：长江空间信息", true) +
        field("岗位", "position", initial.position, "例如：遥感算法工程师", true) +
        field("面试日期", "date", initial.date, "", false, "date") +
        field("面试时间", "time", initial.time, "例如：14:00", false, "time") +
        '<div class="field"><label for="interviewType">面试类型</label><select class="form-control" id="interviewType" name="type">' +
        ["技术面", "业务面", "HR 面", "综合面", "笔试"].map(function (type) {
          return '<option value="' + type + '"' + (initial.type === type ? " selected" : "") + ">" + type + "</option>";
        }).join("") +
        '</select></div>' +
        field("轮次", "round", initial.round, "例如：一面 / 终面") +
        field("地点 / 方式", "location", initial.location, "例如：线上会议、公司现场", false, "text", "span-2") +
        '<div class="field span-2"><label for="prepQuestions">准备问题与答题提纲</label><textarea class="form-control" id="prepQuestions" name="prepQuestions" rows="7" placeholder="每题写清：考察点、你的例子、可验证结果">' +
        escapeHtml(initial.prepQuestions) +
        '</textarea></div><div class="field span-2"><label for="reflection">面试后复盘</label><textarea class="form-control" id="reflection" name="reflection" rows="6" placeholder="哪些问题没答好？缺失了哪项事实？下一次怎么改？">' +
        escapeHtml(initial.reflection) +
        '</textarea></div><div class="field"><label for="confidence">准备信心（1—5）</label><select class="form-control" id="confidence" name="confidence">' +
        [1, 2, 3, 4, 5]
          .map(function (score) {
            return '<option value="' + score + '"' + (Number(initial.confidence) === score ? " selected" : "") + ">" + score + " / 5</option>";
          })
          .join("") +
        "</select></div></div></div><footer class=\"modal-footer\">" +
        (interview
          ? '<button class="button button-danger button-sm" type="button" data-action="delete-interview" data-id="' +
            escapeAttr(interview.id) +
            '">删除</button>'
          : "") +
        '<button class="button button-secondary" type="button" data-action="close-modal">取消</button><button class="button button-primary" type="submit">保存面试记录</button></footer></form>',
    });

    var applicationSelect = document.getElementById("linkedApplication");
    if (applicationSelect) {
      applicationSelect.addEventListener("change", function (event) {
        var selected = state.applications.find(function (item) {
          return item.id === event.target.value;
        });
        if (!selected) return;
        document.getElementById("field_company").value = selected.company;
        document.getElementById("field_position").value = selected.position;
      });
    }
  }

  function renderPreparationText(value, fallback) {
    var text = String(value == null ? "" : value).trim();
    return text
      ? '<div class="prep-copy">' + nl2br(text) + "</div>"
      : '<div class="prep-copy is-empty">' + escapeHtml(fallback) + "</div>";
  }

  function openInterviewPreparation(id) {
    var interview = state.interviews.find(function (item) {
      return item.id === id;
    });
    if (!interview) return;

    var application = state.applications.find(function (item) {
      return item.id === interview.applicationId;
    });
    var displayRound = interview.round || "未填写轮次";
    var displayType = interview.type || "未填写类型";
    var linkedTitle = application
      ? application.company + " · " + application.position
      : "未关联投递记录";

    openModal({
      title: "面试准备单",
      subtitle: "核对信息后直接打印，或另存为 PDF",
      wide: true,
      className: "print-modal",
      body:
        '<div class="modal-body prep-modal-body"><article class="prep-sheet" data-print-sheet><header class="prep-sheet-header"><div><span class="prep-sheet-kicker">Offer捕手 · 面试准备单</span><h2>' +
        escapeHtml(interview.company) +
        '</h2><p class="prep-sheet-position">' +
        escapeHtml(interview.position) +
        '</p></div><div class="prep-sheet-date"><strong>' +
        escapeHtml(formatFullDate(interview.date)) +
        "</strong><span>" +
        escapeHtml(interview.time || "时间待定") +
        "</span></div></header><div class=\"prep-facts\"><div class=\"prep-fact\"><span>轮次</span><strong>" +
        escapeHtml(displayRound) +
        '</strong></div><div class="prep-fact"><span>类型</span><strong>' +
        escapeHtml(displayType) +
        '</strong></div><div class="prep-fact"><span>日期</span><strong>' +
        escapeHtml(formatFullDate(interview.date)) +
        '</strong></div><div class="prep-fact"><span>时间</span><strong>' +
        escapeHtml(interview.time || "待定") +
        '</strong></div><div class="prep-fact prep-fact-wide"><span>地点 / 方式</span><strong>' +
        escapeHtml(interview.location || "待定") +
        '</strong></div><div class="prep-fact"><span>准备信心</span><strong>' +
        escapeHtml(String(interview.confidence || 3)) +
        " / 5</strong></div></div><section class=\"prep-section\"><h3>准备问题与答题提纲</h3>" +
        renderPreparationText(interview.prepQuestions, "尚未填写准备问题。") +
        '</section><section class="prep-section"><h3>面试后复盘</h3>' +
        renderPreparationText(interview.reflection, "面试结束后补记被追问的问题、事实缺口和下一次的改进。") +
        '</section><section class="prep-section prep-linked-section"><div class="prep-section-heading"><h3>关联投递</h3><strong>' +
        escapeHtml(linkedTitle) +
        '</strong></div><div class="prep-linked-grid"><div><span>下一步</span>' +
        renderPreparationText(application ? application.nextAction : "", "尚未设置下一步。") +
        '</div><div><span>跟进日期</span><strong class="prep-inline-value">' +
        escapeHtml(application && application.nextActionAt ? formatFullDate(application.nextActionAt) : "未设置") +
        '</strong></div></div>' +
        renderPreparationText(application ? application.notes : "", "没有可用的投递备注。") +
        "</section></article></div><footer class=\"modal-footer\"><button class=\"button button-secondary\" type=\"button\" data-action=\"close-modal\">关闭</button><button class=\"button button-primary\" type=\"button\" data-action=\"print-interview-prep\">" +
        icon("printer") +
        "打印准备单</button></footer>",
    });
  }

  function printPreparationSheet() {
    if (!modalRoot.querySelector("[data-print-sheet]")) return;
    window.print();
  }

  function isResumeBulletLine(line) {
    return /^[-•·]/.test(line);
  }

  function renderResumeSheetContent(content, fallback) {
    var text = String(content || "").trim();
    if (!text) {
      return '<p class="resume-sheet-line">' + escapeHtml(fallback || "这份简历还没有内容。") + "</p>";
    }
    var lines = text
      .split("\n")
      .map(function (line) {
        return line.trim();
      })
      .filter(Boolean);
    var html = "";
    var inList = false;
    var closeList = function () {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
    };
    lines.forEach(function (line, index) {
      var next = index + 1 < lines.length ? lines[index + 1] : "";
      if (isResumeBulletLine(line)) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += "<li>" + escapeHtml(line.replace(/^[-•·]\s*/, "")) + "</li>";
        return;
      }
      closeList();
      var isHeading =
        line.length <= 24 &&
        line.indexOf("｜") === -1 &&
        line.indexOf("|") === -1 &&
        (/^(教育背景|实习经历|项目经历|校园经历|获奖情况|荣誉|技能|自我评价|课程|研究方向|语言能力)/.test(line) ||
          isResumeBulletLine(next));
      if (isHeading) {
        html += "<h3>" + escapeHtml(line) + "</h3>";
      } else if (line.indexOf("｜") !== -1 || line.indexOf("|") !== -1) {
        html += '<p class="resume-sheet-role">' + escapeHtml(line) + "</p>";
      } else {
        html += '<p class="resume-sheet-line">' + escapeHtml(line) + "</p>";
      }
    });
    closeList();
    return html;
  }

  function openResumePrint(id) {
    var resume = null;
    state.resumes.forEach(function (item) {
      if (item.id === id) resume = item;
    });
    if (!resume) return;
    var version = state.resumes.indexOf(resume) + 1;
    var name = state.profile.name || "未填写姓名";
    var position = resume.targetRole || state.profile.targetRoles || "未设置目标岗位";
    var meta = [state.profile.graduation, state.profile.school].filter(Boolean).join(" · ");
    openModal({
      title: "打印简历",
      subtitle: "核对信息后直接打印，或另存为 PDF",
      wide: true,
      className: "print-modal",
      body:
        '<div class="modal-body prep-modal-body"><article class="resume-sheet" data-print-sheet><header class="resume-sheet-header"><div><span class="resume-sheet-kicker">Offer捕手 · 简历版本 ' +
        version +
        '</span><h2>' +
        escapeHtml(name) +
        '</h2><p class="resume-sheet-position">' +
        escapeHtml(position) +
        "</p></div>" +
        (meta
          ? '<div class="resume-sheet-meta"><strong>' +
            escapeHtml(resume.title || "未命名简历") +
            "</strong><span>" +
            escapeHtml(meta) +
            "</span></div>"
          : "") +
        "</header><div class=\"resume-sheet-body\">" +
        renderResumeSheetContent(resume.content, "") +
        "</div></article></div><footer class=\"modal-footer\"><button class=\"button button-secondary\" type=\"button\" data-action=\"close-modal\">关闭</button><button class=\"button button-primary\" type=\"button\" data-action=\"print-resume-sheet\">" +
        icon("printer") +
        "打印 / 存 PDF</button></footer>",
    });
  }

  function saveInterviewForm(form) {
    var data = new FormData(form);
    var valid = true;
    form.querySelectorAll("[required]").forEach(function (input) {
      var parent = input.closest(".field");
      var empty = !input.value.trim();
      parent.classList.toggle("has-error", empty);
      if (empty) valid = false;
    });
    if (!valid) {
      var firstInvalid = form.querySelector(".field.has-error input, .field.has-error textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    var id = form.dataset.id;
    var existing = state.interviews.find(function (item) {
      return item.id === id;
    });
    var now = nowIso();
    var interview = {
      id: existing ? existing.id : Store.createId("interview"),
      applicationId: String(data.get("applicationId") || ""),
      company: String(data.get("company") || "").trim(),
      position: String(data.get("position") || "").trim(),
      date: String(data.get("date") || ""),
      time: String(data.get("time") || ""),
      type: String(data.get("type") || "业务面"),
      round: String(data.get("round") || "").trim(),
      location: String(data.get("location") || "").trim(),
      prepQuestions: String(data.get("prepQuestions") || "").trim(),
      reflection: String(data.get("reflection") || "").trim(),
      confidence: Number(data.get("confidence") || 3),
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
    };
    if (existing) {
      state.interviews = state.interviews.map(function (item) {
        return item.id === existing.id ? interview : item;
      });
    } else {
      state.interviews.unshift(interview);
    }
    saveState(existing ? "面试记录已更新" : "面试记录已添加");
    closeModal();
    renderPage();
  }

  function openCompareModal() {
    var selected = ui.compareIds
      .map(function (id) {
        return state.resumes.find(function (resume) {
          return resume.id === id;
        });
      })
      .filter(Boolean);
    if (selected.length !== 2) return;
    openModal({
      title: "简历版本对比",
      subtitle: "对照事实、岗位关键词和表达差异",
      wide: true,
      body:
        '<div class="modal-body"><div class="compare-grid"><section class="compare-column"><h3>' +
        escapeHtml(selected[0].title) +
        "<span>" +
        escapeHtml(selected[0].version) +
        '</span></h3><pre class="compare-text">' +
        escapeHtml(selected[0].content) +
        '</pre></section><section class="compare-column"><h3>' +
        escapeHtml(selected[1].title) +
        "<span>" +
        escapeHtml(selected[1].version) +
        '</span></h3><pre class="compare-text">' +
        escapeHtml(selected[1].content) +
        "</pre></section></div></div><footer class=\"modal-footer\"><button class=\"button button-secondary\" type=\"button\" data-action=\"close-modal\">关闭</button></footer>",
    });
  }

  function confirmAction(title, message, confirmLabel, callback, danger) {
    openModal({
      title: title,
      body:
        '<div class="modal-body confirm-box"><p class="confirm-message">' +
        escapeHtml(message) +
        '</p></div><footer class="modal-footer"><button class="button button-secondary" type="button" data-action="close-modal">取消</button><button class="button ' +
        (danger ? "button-danger" : "button-primary") +
        '" type="button" data-action="confirm-action">' +
        escapeHtml(confirmLabel) +
        "</button></footer>",
    });
    var confirmButton = modalRoot.querySelector('[data-action="confirm-action"]');
    confirmButton.addEventListener(
      "click",
      function () {
        closeModal();
        callback();
      },
      { once: true }
    );
  }

  function deleteApplication(id) {
    var application = state.applications.find(function (item) {
      return item.id === id;
    });
    if (!application) return;
    confirmAction(
      "删除投递记录",
      "将删除“" + application.company + " · " + application.position + "”。已关联的面试记录会保留，避免丢失复盘内容。",
      "删除投递",
      function () {
        state.applications = state.applications.filter(function (item) {
          return item.id !== id;
        });
        saveState("投递记录已删除");
        closeModal();
        renderPage();
        showToast("已删除投递", "success", {
          label: "撤销",
          onClick: function () {
            state.applications.unshift(application);
            saveState();
            renderPage();
            showToast("投递已恢复");
          },
        });
      },
      true
    );
  }

  function deleteResume(id) {
    var resume = state.resumes.find(function (item) {
      return item.id === id;
    });
    if (!resume) return;
    var used = state.applications.filter(function (application) {
      return application.resumeId === id;
    }).length;
    confirmAction(
      "删除简历版本",
      used
        ? "该版本被 " + used + " 条投递引用。删除后投递记录仍保留，但简历绑定会被清除。"
        : "将删除“" + resume.title + "”。",
      "删除版本",
      function () {
        state.resumes = state.resumes.filter(function (item) {
          return item.id !== id;
        });
        state.applications = state.applications.map(function (application) {
          return application.resumeId === id ? { ...application, resumeId: "" } : application;
        });
        if (!state.resumes.some(function (item) { return item.isDefault; }) && state.resumes[0]) {
          state.resumes[0].isDefault = true;
        }
        ui.compareIds = ui.compareIds.filter(function (selectedId) {
          return selectedId !== id;
        });
        saveState("简历版本已删除");
        closeModal();
        renderPage();
        showToast("已删除简历版本", "success", {
          label: "撤销",
          onClick: function () {
            state.resumes.unshift(resume);
            saveState();
            renderPage();
            showToast("简历版本已恢复");
          },
        });
      },
      true
    );
  }

  function deleteInterview(id) {
    var interview = state.interviews.find(function (item) {
      return item.id === id;
    });
    if (!interview) return;
    confirmAction(
      "删除面试记录",
      "将删除“" + interview.company + " · " + interview.round + "”的准备问题和复盘。",
      "删除记录",
      function () {
        state.interviews = state.interviews.filter(function (item) {
          return item.id !== id;
        });
        saveState("面试记录已删除");
        closeModal();
        renderPage();
        showToast("已删除面试记录", "success", {
          label: "撤销",
          onClick: function () {
            state.interviews.unshift(interview);
            saveState();
            renderPage();
            showToast("面试记录已恢复");
          },
        });
      },
      true
    );
  }

  function updateApplicationStatus(id, status) {
    var application = state.applications.find(function (item) {
      return item.id === id;
    });
    if (!application || application.status === status) return;
    var previousStatus = application.status;
    application.status = status;
    application.updatedAt = nowIso();
    application.history.push({
      id: Store.createId("history"),
      status: status,
      at: nowIso(),
    });
    saveState();
    renderPage();
    showToast("已移动到“" + STATUS_MAP[status].label + "”", "success", {
      label: "撤销",
      onClick: function () {
        application.status = previousStatus;
        application.updatedAt = nowIso();
        saveState();
        renderPage();
        showToast("状态已恢复");
      },
    });
  }

  var SKILL_TERMS = [
    "Java", "Python", "C++", "C语言", "JavaScript", "TypeScript", "Go", "SQL", "MySQL",
    "PostgreSQL", "Redis", "MongoDB", "Linux", "Git", "Docker", "Kubernetes", "Spring",
    "Spring Boot", "React", "Vue", "Node.js", "HTML", "CSS", "Tailwind", "Next.js",
    "机器学习", "深度学习", "PyTorch", "TensorFlow", "OpenCV", "数据分析", "数据挖掘",
    "遥感", "遥感影像", "遥感算法", "地理信息", "GIS", "WebGIS", "空间分析", "空间数据库",
    "PostGIS", "GDAL", "QGIS", "ArcGIS", "ENVI", "摄影测量", "测绘", "InSAR", "地物分类",
    "目标检测", "语义分割", "云掩膜", "样本标注", "精度评价", "坐标系统", "地图服务",
    "统计学", "Excel", "Tableau", "Power BI", "算法", "数据结构", "计算机网络",
    "操作系统", "通信", "自动化", "电气", "财务", "会计", "审计", "市场营销",
    "用户研究", "产品设计", "项目管理", "运营", "剪辑", "摄影", "写作", "英语",
    "团队协作", "沟通", "文档", "需求分析", "实验", "科研", "竞赛", "社团",
  ];

  function extractKeywords(text) {
    var source = String(text || "").toLowerCase();
    return SKILL_TERMS.filter(function (term) {
      return source.includes(term.toLowerCase());
    });
  }

  function getAiDraftContext() {
    var jd = document.getElementById("aiJd");
    var company = document.getElementById("aiCompany");
    var role = document.getElementById("aiRole");
    var resumeSelect = document.getElementById("aiResumeSelect");
    var writingType = document.getElementById("aiWritingType");
    var interviewType = document.getElementById("aiInterviewType");
    var mockCount = document.getElementById("mockCountSelect");
    if (jd) ui.aiDraft.jd = jd.value;
    if (company) ui.aiDraft.company = company.value;
    if (role) ui.aiDraft.role = role.value;
    if (resumeSelect) ui.aiDraft.resumeId = resumeSelect.value;
    if (writingType) ui.aiDraft.writingType = writingType.value;
    if (interviewType) ui.aiDraft.interviewType = interviewType.value;
    if (mockCount) ui.mock.count = Number(mockCount.value) || 3;
    var resume =
      state.resumes.find(function (item) {
        return item.id === ui.aiDraft.resumeId;
      }) || getDefaultResume();
    return {
      resume: resume,
      jd: ui.aiDraft.jd.trim(),
      company: ui.aiDraft.company.trim(),
      role: ui.aiDraft.role.trim() || (resume ? resume.targetRole : ""),
      writingType: ui.aiDraft.writingType,
      interviewType: ui.aiDraft.interviewType,
    };
  }

  function analyzeResumeLocal(resume, jd) {
    if (!resume) return "还没有简历版本。请先在“简历版本库”添加或粘贴一份简历。";
    var content = resume.content || "";
    var keywords = extractKeywords(jd + " " + (resume.targetRole || ""));
    var matched = extractKeywords(content);
    var missing = keywords.filter(function (keyword) {
      return !matched.includes(keyword);
    });
    var lines = content
      .split("\n")
      .map(function (line) {
        return line.trim();
      })
      .filter(Boolean);
    var bulletLines = lines.filter(function (line) {
      return /^[-•·]/.test(line);
    });
    var quantified = lines.filter(function (line) {
      return /\d|%|人|项|次|篇|小时|个月|万元/.test(line);
    });
    var placeholders = (content.match(/待补充|待核实|xx|XX/g) || []).length;
    var vagueTerms = ["认真负责", "学习能力强", "沟通能力强", "热爱挑战", "积极主动"]
      .filter(function (term) {
        return content.includes(term);
      });
    var sections = ["教育", "项目", "实习", "技能"].filter(function (section) {
      return content.includes(section);
    });
    var issues = [];
    if (!sections.includes("项目")) issues.push("找不到明确的“项目经历”栏目。应届生应优先展示课程、科研或竞赛项目。");
    if (!sections.includes("实习") && !sections.includes("校园")) issues.push("实习和校园经历都较少，建议至少补充一段能说明协作或执行力的经历。");
    if (!quantified.length) issues.push("正文缺少可用于验证结果的数据、规模或交付物。不要编数字，先列出可查证的频率、人数、时长或前后变化。");
    if (placeholders) issues.push("存在 " + placeholders + " 处“待补充/待核实”标记，投递前应核对。");
    if (vagueTerms.length) issues.push("存在没有证据支撑的评价词：" + vagueTerms.join("、") + "。建议替换成具体行动和结果。");
    if (missing.length) issues.push("目标岗位关键词覆盖不足：" + missing.slice(0, 10).join("、") + "。只补充你真实做过的内容。");
    if (bulletLines.length < 4) issues.push("经历描述条目偏少，建议每段经历写 2—4 条，分别说明职责、行动和结果。");

    return [
      "简历诊断结果",
      "",
      "目标版本：" + resume.title,
      "目标岗位：" + (resume.targetRole || "未填写"),
      "正文长度：" + content.length + " 字",
      "识别到的栏目：" + (sections.length ? sections.join("、") : "未识别到标准栏目"),
      "可识别关键词：" + (matched.length ? matched.join("、") : "暂无"),
      "岗位相关关键词：" + (keywords.length ? keywords.join("、") : "请补充 JD 以进行匹配"),
      "",
      "优先修改项",
      issues.length ? issues.map(function (issue, index) { return index + 1 + ". " + issue; }).join("\n") : "1. 当前结构较完整，继续检查每条经历是否写清了个人贡献和结果。",
      "",
      "建议使用的表述结构",
      "动作 + 对象/场景 + 方法或工具 + 可验证结果。",
      "示例：负责城市不透水面提取项目的数据处理与模型训练，使用 Python、GDAL 和 PyTorch 完成样本切片与 U-Net 分类，并将 mIoU 从 68.4% 提升到 72.1%。",
      "",
      "事实提醒",
      "以上是基于本地规则的初步检查，不等同于企业 ATS 的真实评分。所有数字和职责都需要你本人确认。",
    ].join("\n");
  }

  function matchJobLocal(resume, jd) {
    if (!resume) return "还没有可分析的简历，请先创建简历版本。";
    if (!jd) return "请先粘贴目标岗位 JD。没有 JD 时只能做简历通用检查，不能可靠判断岗位匹配度。";
    var jdKeywords = extractKeywords(jd);
    var resumeText = resume.content + " " + resume.tags.join(" ");
    var matched = jdKeywords.filter(function (keyword) {
      return resumeText.toLowerCase().includes(keyword.toLowerCase());
    });
    var missing = jdKeywords.filter(function (keyword) {
      return !matched.includes(keyword);
    });
    var coverage = jdKeywords.length ? Math.round((matched.length / jdKeywords.length) * 100) : 0;
    var hardGaps = ["硕士", "博士", "党员", "证书", "CET-6", "英语六级"].filter(function (term) {
      return jd.includes(term) && !resumeText.includes(term);
    });
    var confidence = jd.length > 450 ? "中高" : jd.length > 180 ? "中等" : "较低";
    var recommendation = coverage >= 70 ? "优先投递" : coverage >= 45 ? "补齐材料后投递" : "谨慎投递";
    return [
      "岗位匹配分析",
      "",
      "目标岗位：" + (ui.aiDraft.role || resume.targetRole || "未填写"),
      "使用简历：" + resume.title,
      "粗略技能覆盖率：" + coverage + "%",
      "判断置信度：" + confidence + "（依据 JD 长度与关键词完整度）",
      "建议：" + recommendation,
      "",
      "已匹配关键词",
      matched.length ? matched.join("、") : "暂无明确匹配",
      "",
      "需要核实或补强的关键词",
      missing.length ? missing.slice(0, 16).join("、") : "暂无",
      "",
      "硬性条件检查",
      hardGaps.length ? "JD 中出现但简历未识别的条件：" + hardGaps.join("、") + "。请人工核对，不能据此直接推断不符合。" : "未发现明显的学历、证书或语言硬条件缺口。仍需阅读 JD 全文确认。",
      "",
      "下一步",
      "1. 对已匹配技能补充一个真实项目证据。",
      "2. 对未匹配但会在入职后使用的技能，写清学习计划和现有相关基础。",
      "3. 用该岗位重新生成一版简历，不要把关键词机械堆进技能栏。",
      "",
      "限制说明：这不是企业真实筛选结果，只用于决定投递优先级和准备顺序。",
    ].join("\n");
  }

  function writeLocal(context) {
    var resume = context.resume;
    var role = context.role || (resume ? resume.targetRole : "") || "目标岗位";
    var company = context.company || "贵公司";
    if (!resume) return "请先创建简历版本，再生成自我介绍或求职信。";
    var content = resume.content || "";
    var evidenceLines = content
      .split("\n")
      .map(function (line) {
        return line.trim();
      })
      .filter(function (line) {
        return /^[-•·]/.test(line);
      })
      .slice(0, 2);
    var evidence = evidenceLines.length
      ? evidenceLines.map(function (line) { return line.replace(/^[-•·]\s*/, "· "); }).join("\n")
      : "· [待补充：选择一个与你最相关的课程项目、实习或校园经历]";
    var evidenceCount =
      evidenceLines.length > 1 ? "两段经历" : "一段经历";
    var name = state.profile.name || "[姓名]";
    var school = state.profile.school || "[学校]";
    var major = state.profile.major || "[专业]";
    if (context.writingType === "cover") {
      return [
        "邮件主题：" + company + " " + role + " 校招应聘｜" + (state.profile.name || "[姓名]") + "｜" + (state.profile.school || "[学校]") + " " + (state.profile.major || "[专业]"),
        "",
        "您好：",
        "",
        "我叫" + name + "，是" + school + major + "应届毕业生，希望应聘" + company + "的" + role + "岗位。",
        "",
        "与该岗位相关的基础和经历如下：",
        evidence,
        "",
        "我已完整阅读岗位要求，能从项目协作、问题拆解和执行交付开始承担工作。对岗位中暂未具备的能力，我会在入职前通过练习和项目补足，并在简历中如实呈现现有水平。",
        "",
        "随信附上简历，感谢您阅读。期待有机会进一步说明我的项目经历与岗位匹配情况。",
        "",
        name,
        "[手机]｜[邮箱]｜[作品或 GitHub 链接，可选]",
        "",
        "发送前检查：公司名称、岗位名称、项目事实、联系方式是否准确。",
      ].join("\n");
    }
    return [
      role + "｜1 分钟自我介绍",
      "",
      "面试官您好，我叫" + name + "，是" + school + major + "应届毕业生。我目前主要申请" + role + "方向。",
      "",
      "我准备用" + evidenceCount + "说明匹配度：",
      evidence,
      "",
      "这些经历让我具备岗位所需的基础技能、项目协作和问题拆解能力。我也清楚自己还在从校园项目走向真实业务，因此会优先把事实、过程和复盘讲清楚，不把团队成果全部归为个人成绩。",
      "",
      "我选择" + company + "，是因为岗位内容和我的" + role + "方向一致，也希望能从真实业务中继续积累。以上是与岗位最相关的经历，我可以就其中任一项目继续说明具体职责和取舍。",
      "",
      "使用提醒：把方括号和待补充项改成真实信息。面试前计时朗读，控制在 50—70 秒。",
    ].join("\n");
  }

  function generateQuestionsLocal(context) {
    var role = context.role || "目标岗位";
    var keywords = extractKeywords(context.jd || "").slice(0, 8);
    var resumeText = context.resume ? context.resume.content : "";
    var projectLine =
      resumeText
        .split("\n")
        .map(function (line) {
          return line.trim();
        })
        .find(function (line) {
          return /^[-•·]/.test(line);
        }) ||
      resumeText
        .split("\n")
        .map(function (line) {
          return line.trim();
        })
        .find(function (line) {
          return /项目|实习|竞赛|科研/.test(line);
        });
    var skillQuestions = keywords.slice(0, 5).map(function (keyword) {
      return "请结合一个真实经历，说明你如何使用 " + keyword + " 解决问题。";
    });
    var base = [
      "请用 1 分钟介绍自己，并说明为什么申请 " + role + "。",
      "你怎么理解这个岗位最重要的工作产出？",
      "讲一个你在项目中负责但结果不理想的经历。问题出在哪里，你后来改了什么？",
      "当团队成员意见不一致时，你如何推动达成一致？",
      "如果同时面对课程任务和求职准备，你如何安排优先级？",
      "你最近主动学习的一项与岗位相关的技能是什么？如何验证学习效果？",
      "如果入职后发现学校所学和实际工作要求存在差距，你会如何安排前三个月？",
    ];
    var projectExcerpt = projectLine
      ? projectLine
          .replace(/^[-•·]\s*/, "")
          .replace(/[。；;，,.]$/, "")
          .slice(0, 80)
      : "";
    var projectQuestion = projectLine
      ? "简历里写到“" + projectExcerpt + "”。请说明这个项目中哪些工作由你独立完成，结果如何验证？"
      : "请选择一个最能证明你岗位能力的项目，按背景、个人任务、行动和结果说明。";
    return [
      "面试题准备清单",
      "",
      "岗位：" + role,
      "面试类型：" + context.interviewType,
      "",
      "简历核验",
      "1. " + projectQuestion,
      "2. 这个项目中你遇到的最大技术或执行难点是什么？为什么选择那种解决方式？",
      "3. 有哪些成果是团队共同完成的？如何区分你的个人贡献？",
      "",
      "岗位能力",
      skillQuestions.length
        ? skillQuestions.map(function (question, index) { return index + 4 + ". " + question; }).join("\n")
        : "4. 请选择一个岗位要求中的核心技能，说明你的掌握来源和实际使用场景。",
      "",
      "行为与动机",
      base
        .slice(0, Math.max(0, 7 - skillQuestions.length))
        .map(function (question, index) {
          return 3 + skillQuestions.length + index + 1 + ". " + question;
        })
        .join("\n"),
      "",
      "每个回答至少准备三项：",
      "· 一句结论",
      "· 一个真实例子",
      "· 一个可验证结果或事后反思",
      "",
      "提醒：生成题目用于准备，不代表企业真实面试题。",
    ].join("\n");
  }

  function runLocalAssistant() {
    var context = getAiDraftContext();
    var output = "";
    var title = "";
    if (ui.aiTab === "resume") {
      output = analyzeResumeLocal(context.resume, context.jd);
      title = "简历诊断 · 本地规则";
    } else if (ui.aiTab === "job") {
      output = matchJobLocal(context.resume, context.jd);
      title = "岗位匹配 · 本地规则";
    } else if (ui.aiTab === "writing") {
      output = writeLocal(context);
      title =
        context.writingType === "cover"
          ? "求职信初稿 · 本地模板"
          : "自我介绍初稿 · 本地模板";
    } else {
      output = generateQuestionsLocal(context);
      title = "面试题清单 · 本地规则";
    }
    ui.aiDraft.output = output;
    ui.aiDraft.outputTitle = title;
    ui.aiDraft.prompt = buildPrompt(context).prompt;
    renderPage();
    showToast("本地分析已生成");
  }

  function buildPrompt(context) {
    var resumeText = context.resume ? context.resume.content : "";
    var commonRules = [
      "你是面向中国高校本科/硕士应届毕业生的求职教练。",
      "不要虚构实习、工作年限、项目规模、数字、获奖、证书或技能掌握程度。",
      "缺少事实时保留 [待补充]，并明确区分事实、推断和建议。",
      "输出使用简洁中文，先给结论，再给依据和下一步。",
      "若岗位来自遥感、GIS、测绘或自然资源信息化领域，优先核对影像预处理、坐标系、样本划分、精度评价、空间数据库、地图服务和成果图件。",
      "不要把所有遥感岗位都写成算法岗；数据处理、GIS 开发、项目实施和自然资源业务岗要分别判断。",
    ].join("\n");
    var system = commonRules;
    var prompt = "";
    var title = "";
    if (ui.aiTab === "resume") {
      title = "简历诊断与定向修改";
      prompt =
        "任务：诊断并改写以下应届生简历。\n目标岗位：" +
        (context.role || "未提供") +
        "\n目标 JD：\n" +
        (context.jd || "未提供，只做通用诊断") +
        "\n\n简历正文：\n" +
        resumeText +
        "\n\n请依次输出：\n1. 事实缺口与不可验证内容\n2. JD 关键词与简历证据映射\n3. 优先修改的 5 条经历\n4. 每条改前/改后\n5. 仍需本人补充的数据\n不要补造任何数字。";
    } else if (ui.aiTab === "job") {
      title = "岗位匹配分析";
      prompt =
        "任务：逐项核对这份应届生简历和目标 JD 的匹配情况，并说明判断依据。\n目标岗位：" +
        (context.role || "未提供") +
        "\n\nJD：\n" +
        (context.jd || "未提供") +
        "\n\n简历：\n" +
        resumeText +
        "\n\n请输出：\n1. 硬条件核对（明确/不明确/不满足）\n2. 技能与项目证据矩阵\n3. 匹配分数及加权依据\n4. 可迁移能力\n5. 2—4 周能补齐的缺口\n6. 投递建议与置信度\n不要宣称这是企业真实 ATS 结果。";
    } else if (ui.aiTab === "writing") {
      title = context.writingType === "cover" ? "定向求职信" : "一分钟自我介绍";
      prompt =
        "任务：为应届生撰写" +
        (context.writingType === "cover" ? "一封 300 字以内的中文邮件求职信" : "一份 50—70 秒中文自我介绍") +
        "。\n目标公司：" +
        (context.company || "未提供") +
        "\n目标岗位：" +
        (context.role || "未提供") +
        "\nJD：\n" +
        (context.jd || "未提供") +
        "\n\n简历：\n" +
        resumeText +
        "\n\n要求：\n1. 只使用简历中可验证的事实\n2. 用真实项目、实习、科研或校园经历说明匹配点\n3. 不写“学习能力强、认真负责”等空泛评价\n4. 输出主稿、可替换句，以及发送或面试前检查清单";
    } else {
      title = "应届生面试题与答题提纲";
      prompt =
        "任务：根据岗位和简历，为应届生准备面试题。\n面试类型：" +
        context.interviewType +
        "\n目标岗位：" +
        (context.role || "未提供") +
        "\nJD：\n" +
        (context.jd || "未提供") +
        "\n简历：\n" +
        resumeText +
        "\n\n出 10 道题，按 3 道简历核验、3 道项目深挖、2 道岗位基础、2 道行为/情景题分配。每题写清考察点、答题结构、可引用事实和追问方向。";
    }
    return { system: system, user: prompt, title: title, prompt: prompt, all: system + "\n\n" + prompt };
  }

  function getChatEndpoint(baseUrl) {
    var clean = String(baseUrl || "").trim().replace(/\/+$/, "");
    if (!clean) throw new Error("尚未填写 AI 接口地址。");
    if (/\/chat\/completions$/i.test(clean)) return clean;
    return clean + "/chat/completions";
  }

  function isLocalProxyUrl(url) {
    var clean = String(url || "").trim().replace(/\/+$/, "");
    return /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/api\/ai(\/chat\/completions)?$/i.test(
      clean
    );
  }

  function aiHasKey() {
    return Boolean(Store.getAiKey() || (state.settings.ai && state.settings.ai.proxyKey));
  }

  async function refreshProxyKeyMode() {
    if (!isLocalProxyUrl(state.settings.ai.baseUrl)) {
      if (state.settings.ai.proxyKey) {
        state.settings.ai.proxyKey = false;
        saveState();
      }
      return { reachable: false, serverKey: false };
    }
    var base = String(state.settings.ai.baseUrl).trim().replace(/\/+$/, "");
    try {
      var response = await fetch(base + "/status", { method: "GET" });
      var payload = null;
      try {
        payload = await response.json();
      } catch (error) {
        payload = null;
      }
      if (!response.ok) throw new Error("本机服务状态检查失败");
      var serverKey = Boolean(payload && payload.serverKey);
      if (Boolean(state.settings.ai.proxyKey) !== serverKey) {
        state.settings.ai.proxyKey = serverKey;
        saveState();
      }
      return { reachable: true, serverKey: serverKey };
    } catch (error) {
      state.settings.ai.proxyKey = false;
      saveState();
      return { reachable: false, serverKey: false };
    }
  }

  async function streamChatCompletion(endpoint, key, options, onDelta, signal) {
    var response;
    try {
      response = await fetch(endpoint, {
        method: "POST",
        headers: key
          ? { "Content-Type": "application/json", Authorization: "Bearer " + key }
          : { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: options.model,
          stream: true,
          messages: options.messages,
        }),
        signal: signal,
      });
    } catch (error) {
      if (error && error.name === "AbortError") throw error;
      throw new Error(
        "请求失败，可能是网络或浏览器跨域限制。请检查接口地址，或使用附带的本地代理启动脚本。"
      );
    }
    if (!response.ok) {
      var errorPayload = null;
      try {
        errorPayload = await response.json();
      } catch (error) {
        errorPayload = null;
      }
      throw new Error(
        (errorPayload &&
          errorPayload.error &&
          (errorPayload.error.message || errorPayload.error.type)) ||
          "AI 接口返回错误（HTTP " + response.status + "）"
      );
    }
    var contentType = String(response.headers.get("content-type") || "");
    if (contentType.indexOf("text/event-stream") === -1) {
      var json = null;
      try {
        json = await response.json();
      } catch (error) {
        throw new Error("接口响应无法解析，请确认返回了合法 JSON。");
      }
      var rawText =
        json && json.choices && json.choices[0] && json.choices[0].message
          ? json.choices[0].message.content
          : "";
      var text = Array.isArray(rawText)
        ? rawText
            .map(function (part) {
              return part && (part.text || part.content) ? part.text || part.content : "";
            })
            .join("")
        : rawText;
      if (!text) throw new Error("接口响应中没有可读取的文本结果。");
      onDelta(String(text));
      return;
    }
    var reader = response.body.getReader();
    var decoder = new TextDecoder();
    var buffer = "";
    while (true) {
      var chunk = await reader.read();
      if (chunk.done) break;
      buffer += decoder.decode(chunk.value, { stream: true });
      var lines = buffer.split("\n");
      buffer = lines.pop();
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (!line || line.indexOf("data:") !== 0) continue;
        var data = line.slice(5).trim();
        if (data === "[DONE]") return;
        var event = null;
        try {
          event = JSON.parse(data);
        } catch (error) {
          continue;
        }
        var delta =
          event && event.choices && event.choices[0] && event.choices[0].delta
            ? event.choices[0].delta.content
            : "";
        var piece = Array.isArray(delta)
          ? delta
              .map(function (part) {
                return part && (part.text || part.content) ? part.text || part.content : "";
              })
              .join("")
          : delta;
        if (piece) onDelta(String(piece));
      }
    }
    throw new Error("接口响应中没有可读取的文本结果。");
  }

  function updateStreamingOutput() {
    var box = document.getElementById("aiOutputBox");
    if (!box) return;
    box.value = ui.aiDraft.output;
    box.scrollTop = box.scrollHeight;
  }

  function trimAiHistory() {
    if (ui.aiDraft.history.length > 15) {
      ui.aiDraft.history = [ui.aiDraft.history[0]].concat(ui.aiDraft.history.slice(-14));
    }
  }

  async function runAiStream(messages, title) {
    ui.aiDraft.output = "";
    ui.aiDraft.outputTitle = title;
    ui.aiDraft.generating = true;
    ui.aiDraft.history = messages.slice();
    var controller = new AbortController();
    aiAbortController = controller;
    aiTimedOut = false;
    var idleTimer = null;
    var resetIdleTimer = function () {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(function () {
        aiTimedOut = true;
        controller.abort();
      }, 60000);
    };
    resetIdleTimer();
    renderPage();
    try {
      await streamChatCompletion(
        getChatEndpoint(state.settings.ai.baseUrl),
        Store.getAiKey(),
        { model: state.settings.ai.model, messages: messages },
        function (piece) {
          resetIdleTimer();
          ui.aiDraft.output += piece;
          updateStreamingOutput();
        },
        controller.signal
      );
      ui.aiDraft.history.push({ role: "assistant", content: ui.aiDraft.output });
      trimAiHistory();
      showToast("AI 结果已生成");
    } catch (error) {
      if (error && error.name === "AbortError") {
        if (ui.aiDraft.output) {
          ui.aiDraft.history.push({ role: "assistant", content: ui.aiDraft.output });
          trimAiHistory();
          showToast("已停止，已保留生成的部分");
        } else if (aiTimedOut) {
          showToast("AI 响应超时，请重试或换一个更快的模型", "error");
        } else {
          showToast("已停止");
        }
      } else {
        showToast(error && error.message ? error.message : "AI 调用失败", "error");
      }
    } finally {
      if (idleTimer) clearTimeout(idleTimer);
      ui.aiDraft.generating = false;
      aiAbortController = null;
      renderPage();
    }
  }

  async function runApiAssistant() {
    if (aiAbortController) return;
    var built = buildPrompt(getAiDraftContext());
    ui.aiDraft.prompt = built.prompt;
    if (!aiHasKey() || !state.settings.ai.model) {
      openModal({
        title: "AI 接口尚未配置",
        subtitle: "你仍然可以直接使用本地分析",
        body:
          '<div class="modal-body"><div class="report-box"><h4>当前可用方式</h4><ul><li>点击“本地分析”使用页面内置规则。</li><li>复制提示词到 Codex，再把结果粘贴回页面。</li><li>在“数据与设置”填写兼容接口、模型和 API Key；使用本地代理时 Key 可留空。</li></ul></div></div><footer class="modal-footer"><button class="button button-secondary" type="button" data-action="copy-current-prompt">复制提示词</button><a class="button button-primary" href="#data" data-action="close-modal">去配置 AI</a></footer>',
      });
      return;
    }
    runAiStream(
      [
        { role: "system", content: built.system },
        { role: "user", content: built.user },
      ],
      built.title + " · AI"
    );
  }

  async function runApiFollowup(form) {
    if (aiAbortController) return;
    var input = document.getElementById("aiFollowupInput");
    var question = input ? String(input.value || "").trim() : "";
    if (!question) return;
    if (!ui.aiDraft.output) {
      showToast("先让 AI 生成一次结果，再基于它追问", "error");
      return;
    }
    if (!aiHasKey() || !state.settings.ai.model) {
      showToast("追问需要已配置 AI 接口", "error");
      return;
    }
    var base = ui.aiDraft.history.slice();
    if (!base.length) {
      var built = buildPrompt(getAiDraftContext());
      base = [
        { role: "system", content: built.system },
        { role: "user", content: built.user },
        { role: "assistant", content: ui.aiDraft.output },
      ];
    }
    ui.aiDraft.followup = "";
    runAiStream(
      base.concat([{ role: "user", content: question }]),
      (ui.aiDraft.outputTitle || "求职分析") + " · 追问"
    );
  }

  function saveAiOutput() {
    if (!ui.aiDraft.output) return;
    state.aiOutputs.unshift({
      id: Store.createId("ai"),
      type: ui.aiTab,
      title: ui.aiDraft.outputTitle || "求职分析",
      content: ui.aiDraft.output,
      createdAt: nowIso(),
    });
    state.aiOutputs = state.aiOutputs.slice(0, 30);
    saveState("AI 结果已保存到本地");
  }

  async function copyText(text) {
    if (!text) {
      showToast("当前没有可复制的提示词", "error");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast("已复制到剪贴板");
    } catch (error) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      showToast("已复制到剪贴板");
    }
  }

  function copyAiPrompt() {
    var context = getAiDraftContext();
    var built = buildPrompt(context);
    ui.aiDraft.prompt = built.all;
    copyText(built.all);
  }

  async function saveAiSettings(form) {
    var data = new FormData(form);
    var keyInput = String(data.get("apiKey") || "").trim();
    var remember = data.get("rememberKey") === "on";
    var currentKey = Store.getAiKey();
    var nextKey = keyInput || currentKey;
    var baseUrl = String(data.get("baseUrl") || "").trim() || "https://api.openai.com/v1";
    if (!nextKey && !isLocalProxyUrl(baseUrl)) {
      showToast("请填写 API Key，或使用本地代理并设置 AI_UPSTREAM_API_KEY", "error");
      return;
    }
    if (nextKey) {
      try {
        Store.setAiKey(nextKey, remember);
      } catch (error) {
        showToast(error.message, "error");
        return;
      }
    }
    state.settings.ai = {
      enabled: true,
      baseUrl: baseUrl,
      model: String(data.get("model") || "").trim(),
      rememberKey: remember,
      proxyKey: false,
    };
    saveState();
    if (isLocalProxyUrl(baseUrl)) await refreshProxyKeyMode();
    renderPage();
    showToast("AI 接口设置已保存");
  }

  async function testAiConnection(button) {
    var form = document.querySelector('form[data-form="ai-settings"]');
    if (!form) return;
    var data = new FormData(form);
    var baseUrl = String(data.get("baseUrl") || "").trim().replace(/\/+$/, "");
    var model = String(data.get("model") || "").trim();
    var inputKey = String(data.get("apiKey") || "").trim();
    var key = inputKey || Store.getAiKey();
    var localProxy = isLocalProxyUrl(baseUrl);
    if (!baseUrl || !model || (!key && !localProxy)) {
      showToast("测试连接前请填写接口地址和模型（本地代理 + 服务端 Key 时，Key 可留空）", "error");
      return;
    }
    var original = button.textContent;
    button.disabled = true;
    button.textContent = "测试中…";
    try {
      var response = await fetch(getChatEndpoint(baseUrl), {
        method: "POST",
        headers: key
          ? { "Content-Type": "application/json", Authorization: "Bearer " + key }
          : { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: model,
          messages: [{ role: "user", content: "只回复 OK" }],
        }),
      });
      if (!response.ok) {
        var payload = null;
        try {
          payload = await response.json();
        } catch (error) {
          payload = null;
        }
        throw new Error(
          (payload && payload.error && payload.error.message) ||
            "接口返回 HTTP " + response.status
        );
      }
      showToast("AI 接口连接成功");
    } catch (error) {
      showToast(
        error.message && error.message.includes("Failed to fetch")
          ? "浏览器跨域请求失败，请确认接口允许 CORS，或使用 local-server.js 启动。"
          : error.message || "连接失败",
        "error"
      );
    } finally {
      button.disabled = false;
      button.textContent = original;
    }
  }

  function saveProfile(form) {
    var data = new FormData(form);
    state.profile = {
      name: String(data.get("name") || "").trim(),
      degree: String(data.get("degree") || "").trim(),
      school: String(data.get("school") || "").trim(),
      major: String(data.get("major") || "").trim(),
      graduation: String(data.get("graduation") || "").trim(),
      targetRoles: String(data.get("targetRoles") || "").trim(),
      targetCities: String(data.get("targetCities") || "").trim(),
      weeklyGoal: Math.max(1, Number(data.get("weeklyGoal") || 5)),
      availableHours: Math.max(1, Number(data.get("availableHours") || 8)),
    };
    saveState("个人求职资料已保存");
    renderPage();
  }

  function downloadTextFile(content, filename, type) {
    var blob = new Blob([content], { type: type });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function csvCell(value) {
    var text = String(value == null ? "" : value);
    if (/[",\n\r]/.test(text)) text = '"' + text.replace(/"/g, '""') + '"';
    return text;
  }

  function exportApplicationsCsv() {
    if (!state.applications.length) {
      showToast("还没有投递记录可导出", "error");
      return;
    }
    var header = [
      "公司",
      "岗位",
      "阶段",
      "城市",
      "薪资",
      "来源",
      "投递日期",
      "下一步",
      "跟进日期",
      "联系人",
      "Offer 截止日",
      "备注",
    ].join(",");
    var rows = state.applications.map(function (application) {
      var status = STATUS_MAP[application.status];
      return [
        application.company,
        application.position,
        status ? status.label : application.status,
        application.city,
        application.salary,
        application.source,
        application.appliedAt,
        application.nextAction,
        application.nextActionAt,
        application.contact,
        application.decision && application.decision.deadline
          ? application.decision.deadline
          : "",
        application.notes,
      ]
        .map(csvCell)
        .join(",");
    });
    downloadTextFile(
      "\uFEFF" + header + "\n" + rows.join("\n") + "\n",
      "offer-catcher-applications-" + todayIso() + ".csv",
      "text/csv;charset=utf-8"
    );
    showToast("CSV 已导出，可直接用 Excel 打开");
  }

  function parseCalendarDate(value) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
    if (!match) return null;
    var year = Number(match[1]);
    var month = Number(match[2]);
    var day = Number(match[3]);
    var date = new Date(year, month - 1, day, 12, 0, 0, 0);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  }

  function getInterviewCalendarStart(interview) {
    var date = parseCalendarDate(interview.date);
    if (!date) return null;
    var timeMatch = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(interview.time || ""));
    if (!timeMatch) {
      return { date: date, allDay: true };
    }
    date.setHours(Number(timeMatch[1]), Number(timeMatch[2]), 0, 0);
    return { date: date, allDay: false };
  }

  function padCalendarNumber(value) {
    return String(value).padStart(2, "0");
  }

  function formatCalendarDate(date) {
    return (
      date.getFullYear() +
      padCalendarNumber(date.getMonth() + 1) +
      padCalendarNumber(date.getDate())
    );
  }

  function formatCalendarDateTime(date) {
    return (
      formatCalendarDate(date) +
      "T" +
      padCalendarNumber(date.getHours()) +
      padCalendarNumber(date.getMinutes()) +
      "00"
    );
  }

  function formatCalendarStamp(date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function escapeIcs(value) {
    return String(value == null ? "" : value)
      .replace(/\\/g, "\\\\")
      .replace(/\r\n|\r|\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function renderIcsEvent(interview) {
    var start = getInterviewCalendarStart(interview);
    if (!start) return "";
    var end = new Date(start.date);
    if (start.allDay) {
      end.setDate(end.getDate() + 1);
    } else {
      end.setMinutes(end.getMinutes() + 60);
    }

    var application = state.applications.find(function (item) {
      return item.id === interview.applicationId;
    });
    var summary =
      interview.company +
      " · " +
      (interview.round || interview.type || interview.position || "面试");
    var description = [
      interview.round ? "轮次：" + interview.round : "",
      interview.type ? "类型：" + interview.type : "",
      interview.location ? "地点：" + interview.location : "",
      interview.prepQuestions ? "准备问题：\n" + interview.prepQuestions : "",
      application && application.nextAction
        ? "投递下一步：" + application.nextAction
        : "",
      application && application.nextActionAt
        ? "跟进日期：" + application.nextActionAt
        : "",
      application && application.notes ? "投递备注：\n" + application.notes : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    var lines = [
      "BEGIN:VEVENT",
      "UID:" +
        escapeIcs(
          String(interview.id || "interview") +
            "-" +
            formatCalendarDate(start.date) +
            "@offercatcher.local"
        ),
      "DTSTAMP:" + formatCalendarStamp(new Date()),
    ];
    if (start.allDay) {
      lines.push("DTSTART;VALUE=DATE:" + formatCalendarDate(start.date));
      lines.push("DTEND;VALUE=DATE:" + formatCalendarDate(end));
    } else {
      lines.push("DTSTART:" + formatCalendarDateTime(start.date));
      lines.push("DTEND:" + formatCalendarDateTime(end));
    }
    lines.push("SUMMARY:" + escapeIcs(summary));
    if (interview.location) lines.push("LOCATION:" + escapeIcs(interview.location));
    if (description) lines.push("DESCRIPTION:" + escapeIcs(description));
    lines.push("STATUS:CONFIRMED", "END:VEVENT");
    return lines.join("\r\n");
  }

  function exportInterviewsCalendar() {
    var interviews = state.interviews
      .filter(function (interview) {
        return Boolean(getInterviewCalendarStart(interview));
      })
      .sort(function (a, b) {
        return String(a.date + a.time).localeCompare(String(b.date + b.time));
      });
    if (!interviews.length) {
      showToast("没有可导出的面试日期", "error");
      return;
    }

    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//OfferCatcher Local//Interview Calendar//ZH-CN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:" + escapeIcs("Offer捕手 · 面试安排"),
    ];
    interviews.forEach(function (interview) {
      lines.push(renderIcsEvent(interview));
    });
    lines.push("END:VCALENDAR");

    downloadTextFile(
      lines.filter(Boolean).join("\r\n") + "\r\n",
      "offer-interviews-" + todayIso() + ".ics",
      "text/calendar;charset=utf-8"
    );
    showToast("已导出 " + interviews.length + " 场面试");
  }

  function exportData() {
    state.settings.lastBackupAt = new Date().toISOString();
    state.settings.lastBackupRevision = Number(state.settings.revision || 0) + 1;
    state = Store.save(state);
    var payload = Store.exportPayload(state);
    downloadTextFile(
      JSON.stringify(payload, null, 2),
      "offer-catcher-backup-" + todayIso() + ".json",
      "application/json;charset=utf-8"
    );
    renderPage();
    showToast("备份文件已导出");
  }

  function importData() {
    var input = document.getElementById("importFile");
    if (!input) return;
    input.value = "";
    input.click();
  }

  function handleImportFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var payload = JSON.parse(String(reader.result || ""));
        var imported = Store.validateImport(payload);
        var backupCounts = {
          resumes: imported.resumes.length,
          applications: imported.applications.length,
          interviews: imported.interviews.length,
        };
        confirmAction(
          "导入备份",
          "备份里有 " +
            backupCounts.resumes +
            " 份简历、" +
            backupCounts.applications +
            " 条投递、" +
            backupCounts.interviews +
            " 条面试。当前浏览器里有 " +
            state.resumes.length +
            " 份简历、" +
            state.applications.length +
            " 条投递、" +
            state.interviews.length +
            " 条面试。导入会替换这些记录。",
          "替换并导入",
          function () {
            state = imported;
            state.settings.lastBackupAt = payload.exportedAt || new Date().toISOString();
            state.settings.lastBackupRevision = Number(state.settings.revision || 0) + 1;
            saveState("备份已导入");
            ui.compareIds = [];
            ui.aiDraft.resumeId = getDefaultResume() ? getDefaultResume().id : "";
            renderPage();
          }
        );
      } catch (error) {
        showToast(error.message || "无法读取备份文件", "error");
      }
    };
    reader.onerror = function () {
      showToast("读取文件失败", "error");
    };
    reader.readAsText(file, "utf-8");
  }

  function clearAllData() {
    confirmAction(
      "清空全部本地数据",
      "简历、投递、面试、AI 设置和当前会话 API Key 都会删除。请确认已经导出必要备份。",
      "确定清空",
      function () {
        state = Store.reset();
        ui.compareIds = [];
        ui.aiDraft = {
          resumeId: "",
          jd: "",
          company: "",
          role: "",
          writingType: "self",
          interviewType: "业务面",
          prompt: "",
          output: "",
          outputTitle: "",
          generating: false,
          followup: "",
          history: [],
        };
        applyTheme();
        renderPage();
        showToast("本地数据已清空");
      },
      true
    );
  }

  function showToast(message, type, action) {
    var toast = document.createElement("div");
    toast.className = "toast" + (type === "error" ? " is-error" : "");
    toast.innerHTML =
      '<span class="toast-icon">' +
      icon(type === "error" ? "warning" : "check") +
      '</span><span class="toast-message">' +
      escapeHtml(message) +
      "</span>" +
      (action && action.label
        ? '<button class="toast-action" type="button">' + escapeHtml(action.label) + "</button>"
        : "");
    toastRegion.appendChild(toast);
    liveRegion.textContent = message;
    var timeout = setTimeout(function () {
      toast.remove();
    }, action ? 7000 : 3500);
    var actionButton = toast.querySelector(".toast-action");
    if (actionButton) {
      actionButton.addEventListener("click", function () {
        clearTimeout(timeout);
        toast.remove();
        action.onClick();
      });
    }
  }

  function closeMobileMenu() {
    sidebar.classList.remove("is-open");
    drawerBackdrop.hidden = true;
    mobileMenuButton.setAttribute("aria-expanded", "false");
  }

  function toggleMobileMenu() {
    var open = !sidebar.classList.contains("is-open");
    sidebar.classList.toggle("is-open", open);
    drawerBackdrop.hidden = !open;
    mobileMenuButton.setAttribute("aria-expanded", String(open));
  }

  document.querySelectorAll("a[href^='#']").forEach(function (anchor) {});

  document.addEventListener("click", function (event) {
    var actionElement = event.target.closest("[data-action]");
    if (!actionElement) return;
    var action = actionElement.dataset.action;
    var id = actionElement.dataset.id;
    if (action === "open-command") {
      event.preventDefault();
      openCommandPalette();
    } else if (action === "open-search-result") {
      event.preventDefault();
      openSearchResult(actionElement.dataset.kind, id);
    } else if (action === "open-application") {
      event.preventDefault();
      openApplicationModal(null, actionElement.dataset.status);
    } else if (action === "edit-application") {
      event.preventDefault();
      openApplicationModal(id);
    } else if (action === "delete-application") {
      event.preventDefault();
      deleteApplication(id);
    } else if (action === "open-resume") {
      openResumeModal();
    } else if (action === "edit-resume") {
      openResumeModal(id);
    } else if (action === "delete-resume") {
      deleteResume(id);
    } else if (action === "duplicate-resume") {
      var source = state.resumes.find(function (resume) { return resume.id === id; });
      if (source) {
        var copy = {
          ...source,
          id: Store.createId("resume"),
          title: source.title + " · 副本",
          isDefault: false,
          createdAt: nowIso(),
          updatedAt: nowIso(),
        };
        state.resumes.unshift(copy);
        saveState("简历版本已复制");
        renderPage();
      }
    } else if (action === "set-default-resume") {
      state.resumes = state.resumes.map(function (resume) {
        return { ...resume, isDefault: resume.id === id };
      });
      saveState("默认简历已更新");
      renderPage();
    } else if (action === "compare-resumes") {
      openCompareModal();
    } else if (action === "open-interview") {
      openInterviewModal();
    } else if (action === "open-interview-prep") {
      openInterviewPreparation(id);
    } else if (action === "edit-interview") {
      openInterviewModal(id);
    } else if (action === "delete-interview") {
      deleteInterview(id);
    } else if (action === "print-interview-prep") {
      printPreparationSheet();
    } else if (action === "ai-tab") {
      event.preventDefault();
      ui.aiTab = actionElement.dataset.tab || "resume";
      if (ui.route !== "assistant") {
        window.location.hash = "assistant/" + ui.aiTab;
      } else {
        history.replaceState(null, "", "#assistant/" + ui.aiTab);
        renderPage();
      }
    } else if (action === "run-local-ai") {
      runLocalAssistant();
    } else if (action === "run-api-ai") {
      runApiAssistant(actionElement);
    } else if (action === "copy-ai-prompt" || action === "copy-current-prompt") {
      copyAiPrompt();
      if (action === "copy-current-prompt") closeModal();
    } else if (action === "copy-ai-output") {
      copyText(ui.aiDraft.output);
    } else if (action === "save-ai-output") {
      saveAiOutput();
    } else if (action === "stop-ai") {
      if (aiAbortController) aiAbortController.abort();
    } else if (action === "start-mock") {
      startMockInterview();
    } else if (action === "goto-ai-settings") {
      gotoAiSettings();
    } else if (action === "use-local-proxy") {
      applyLocalProxySettings(actionElement);
    } else if (action === "stop-mock") {
      if (mockAbortController) mockAbortController.abort();
    } else if (action === "save-mock") {
      saveMockSession();
    } else if (action === "print-resume") {
      openResumePrint(id);
    } else if (action === "print-resume-sheet") {
      printPreparationSheet();
    } else if (action === "clear-ai-key") {
      Store.clearAiKey();
      state.settings.ai.rememberKey = false;
      saveState();
      renderPage();
      showToast("浏览器内 Key 已清除；本地服务环境变量不受影响");
    } else if (action === "test-ai") {
      testAiConnection(actionElement);
    } else if (action === "export-data") {
      exportData();
    } else if (action === "export-calendar") {
      exportInterviewsCalendar();
    } else if (action === "export-csv") {
      exportApplicationsCsv();
    } else if (action === "import-data") {
      importData();
    } else if (action === "clear-data") {
      clearAllData();
    } else if (action === "load-demo") {
      confirmAction(
        "加载演示数据",
        "会用一组虚构的应届生求职数据替换当前内容。当前还没有记录，可直接继续。",
        "加载演示",
        function () {
          state = Store.seedDemo();
          ui.aiDraft.resumeId = getDefaultResume() ? getDefaultResume().id : "";
          renderPage();
          showToast("演示数据已加载");
        }
      );
    } else if (action === "close-modal") {
      event.preventDefault();
      closeModal();
    } else if (action === "toggle-checklist-item") {
      event.preventDefault();
      toggleChecklistItem(id);
    } else if (action === "delete-checklist-item") {
      event.preventDefault();
      deleteChecklistItem(id);
    } else if (action === "edit-offer-decision") {
      event.preventDefault();
      openOfferDecisionModal(id);
    } else if (action === "reset-offer-weights") {
      state.settings.offerWeights = { ...DEFAULT_OFFER_WEIGHTS };
      saveState("已恢复默认权重");
      renderPage();
    } else if (action === "tour-start") {
      tourStart();
    } else if (action === "logout") {
      confirmAction(
        "退出登录",
        "只清除本机登录状态，投递、简历和面试记录都会保留。",
        "退出登录",
        function () {
          clearSession();
          document.documentElement.dataset.auth = "guest";
          document.body.classList.add("is-auth");
          var els = authElements();
          if (els.account) els.account.value = "";
          if (els.password) els.password.value = "";
          setAuthError("");
          resetAuthFlow();
          if (els.account) els.account.focus();
        }
      );
    }
  });

  document.addEventListener("submit", function (event) {
    var form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    var type = form.dataset.form;
    if (type === "application") saveApplicationForm(form);
    if (type === "offer-decision") saveOfferDecisionForm(form);
    if (type === "checklist-item") saveChecklistItemForm(form);
    if (type === "resume") saveResumeForm(form);
    if (type === "interview") saveInterviewForm(form);
    if (type === "profile") saveProfile(form);
    if (type === "ai-settings") saveAiSettings(form);
    if (type === "ai-followup") runApiFollowup(form);
    if (type === "mock-answer") submitMockAnswer(form);
  });

  document.addEventListener("change", function (event) {
    if (event.target.matches("[data-compare-resume]")) {
      var id = event.target.dataset.compareResume;
      if (event.target.checked) {
        if (ui.compareIds.length >= 2 && !ui.compareIds.includes(id)) {
          event.target.checked = false;
          showToast("最多选择两个简历版本进行对比", "error");
          return;
        }
        ui.compareIds.push(id);
      } else {
        ui.compareIds = ui.compareIds.filter(function (selectedId) {
          return selectedId !== id;
        });
      }
      renderPage();
    }
    if (event.target.matches("[data-offer-weight]")) {
      var criterionId = event.target.dataset.offerWeight;
      if (state.settings.offerWeights) {
        state.settings.offerWeights[criterionId] = Math.min(
          5,
          Math.max(1, Number(event.target.value) || 3)
        );
        saveState();
        renderPage();
      }
    }
    if (event.target.id === "importFile") {
      handleImportFile(event.target.files && event.target.files[0]);
    }
  });

  modalRoot.addEventListener("click", function (event) {
    if (event.target.matches("[data-modal-backdrop]")) closeModal();
  });

  document.addEventListener("keydown", function (event) {
    if (
      (event.ctrlKey || event.metaKey) &&
      !event.altKey &&
      String(event.key || "").toLowerCase() === "k"
    ) {
      event.preventDefault();
      openCommandPalette();
      return;
    }
    if (event.key === "Escape" && modalRoot.children.length) {
      closeModal();
      return;
    }
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target &&
      typeof event.target.matches === "function" &&
      event.target.matches("[data-action][tabindex='0']")
    ) {
      event.preventDefault();
      event.target.click();
      return;
    }
    if (event.key === "Tab" && modalRoot.children.length) {
      var modal = modalRoot.querySelector(".modal");
      var focusable = modal
        ? Array.from(
            modal.querySelectorAll(
              'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          ).filter(function (element) {
            return element.getClientRects().length > 0;
          })
        : [];
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  mainContent.addEventListener("dragstart", function (event) {
    var card = event.target.closest("[data-application-id]");
    if (!card) return;
    ui.dragApplicationId = card.dataset.applicationId;
    card.classList.add("is-dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", ui.dragApplicationId);
  });

  mainContent.addEventListener("dragend", function (event) {
    var card = event.target.closest("[data-application-id]");
    if (card) card.classList.remove("is-dragging");
    mainContent.querySelectorAll(".kanban-column").forEach(function (column) {
      column.classList.remove("is-drag-over");
    });
    ui.dragApplicationId = "";
  });

  mainContent.addEventListener("dragover", function (event) {
    var column = event.target.closest("[data-drop-status]");
    if (!column) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    mainContent.querySelectorAll(".kanban-column").forEach(function (item) {
      item.classList.toggle("is-drag-over", item === column);
    });
  });

  mainContent.addEventListener("drop", function (event) {
    var column = event.target.closest("[data-drop-status]");
    if (!column) return;
    event.preventDefault();
    var id = event.dataTransfer.getData("text/plain") || ui.dragApplicationId;
    updateApplicationStatus(id, column.dataset.dropStatus);
  });

  /* ---------- 虚拟登录与演示工作流 ---------- */

  var SESSION_KEY = "offer_catcher_session_v1";
  var DEMO_ACCOUNT = "demo@offer-catcher.local";
  var DEMO_PASSWORD = "offer2026";
  var WORKFLOW_STEPS = [
    { id: "login", label: "登录", sub: "虚拟账号", icon: "lock" },
    { id: "seed", label: "载入数据", sub: "演示记录", icon: "database" },
    { id: "dashboard", label: "工作台", sub: "今日事项", icon: "home" },
    { id: "applications", label: "投递看板", sub: "五阶段", icon: "kanban" },
    { id: "resumes", label: "简历版本", sub: "多版本对比", icon: "file" },
    { id: "interviews", label: "面试复盘", sub: "准备与记录", icon: "mic" },
    { id: "offers", label: "Offer 决策", sub: "加权对比", icon: "scale" },
    { id: "assistant", label: "AI 教练", sub: "本地与 API", icon: "sparkles" },
    { id: "search", label: "全局搜索", sub: "Ctrl K", icon: "search" },
    { id: "data", label: "数据与设置", sub: "本机备份", icon: "settings" },
    { id: "done", label: "完成", sub: "回到工作台", icon: "check" },
  ];

  function readSession() {
    try {
      var raw = window.sessionStorage.getItem(SESSION_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed && parsed.signedIn ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function writeSession(account) {
    try {
      window.sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ signedIn: true, account: account, at: Date.now() })
      );
    } catch (error) {}
  }

  function clearSession() {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch (error) {}
  }

  var authBusy = false;
  var authTimers = [];

  function authElements() {
    return {
      screen: document.getElementById("authScreen"),
      form: document.getElementById("authForm"),
      account: document.getElementById("authAccount"),
      password: document.getElementById("authPassword"),
      submit: document.getElementById("authSubmit"),
      demo: document.getElementById("authDemoButton"),
      error: document.getElementById("authError"),
      rail: document.getElementById("authFlowRail"),
      meta: document.getElementById("authFlowMeta"),
      foot: document.getElementById("authFlowFoot"),
    };
  }

  function setAuthError(message) {
    var els = authElements();
    if (els.error) els.error.textContent = message || "";
  }

  function renderFlowRail(container, doneCount, activeIndex, compact) {
    if (!container) return;
    var html = "";
    WORKFLOW_STEPS.forEach(function (step, index) {
      if (index > 0) {
        html +=
          '<span class="flow-edge" data-done="' +
          (index <= doneCount ? "true" : "false") +
          '" aria-hidden="true"></span>';
      }
      var state =
        index < doneCount ? "done" : index === activeIndex ? "active" : "pending";
      html +=
        '<div class="flow-node" data-state="' +
        state +
        '" data-id="' +
        step.id +
        '"><span class="flow-port flow-port-in" aria-hidden="true"></span>' +
        '<span class="flow-node-icon">' +
        icon(step.icon) +
        '</span><span class="flow-node-copy"><strong>' +
        escapeHtml(step.label) +
        "</strong>" +
        (compact ? "" : "<small>" + escapeHtml(step.sub) + "</small>") +
        '</span><span class="flow-port flow-port-out" aria-hidden="true"></span></div>';
    });
    container.innerHTML = html;
    var active = container.querySelector('.flow-node[data-state="active"]');
    if (active && container.scrollWidth > container.clientWidth) {
      var nodeRect = active.getBoundingClientRect();
      var railRect = container.getBoundingClientRect();
      var left =
        container.scrollLeft +
        (nodeRect.left - railRect.left) -
        (container.clientWidth - nodeRect.width) / 2;
      container.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  }

  function resetAuthFlow() {
    var els = authElements();
    renderFlowRail(els.rail, 0, 0, false);
    if (els.meta) els.meta.textContent = "待运行";
    if (els.foot) els.foot.textContent = "工作流就绪，等待执行。";
  }

  function enterApp(account) {
    writeSession(account);
    document.documentElement.dataset.auth = "signed-in";
    document.body.classList.remove("is-auth");
    renderPage();
  }

  function submitManualLogin() {
    var els = authElements();
    var account = (els.account.value || "").trim();
    var password = els.password.value || "";
    if (!account) {
      setAuthError("请输入账号。");
      els.account.focus();
      return;
    }
    if (password.length < 6) {
      setAuthError("密码至少 6 位。");
      els.password.focus();
      return;
    }
    setAuthError("");
    els.password.value = "";
    enterApp(account);
    showToast("已登录：" + account);
  }

  function clearAuthTimers() {
    authTimers.forEach(function (timer) {
      window.clearTimeout(timer);
    });
    authTimers = [];
  }

  function startDemoLogin() {
    if (authBusy) return;
    var els = authElements();
    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var stepDelay = reduceMotion ? 90 : 520;
    authBusy = true;
    clearAuthTimers();
    setAuthError("");
    els.submit.disabled = true;
    els.demo.disabled = true;
    els.demo.classList.add("is-running");
    els.account.value = DEMO_ACCOUNT;
    els.password.value = DEMO_PASSWORD;
    els.account.classList.add("is-autofilled");
    els.password.classList.add("is-autofilled");
    renderFlowRail(els.rail, 0, 0, false);
    if (els.meta) els.meta.textContent = "执行中 1 / " + WORKFLOW_STEPS.length;
    if (els.foot) els.foot.textContent = "正在执行：登录。";
    authTimers.push(
      window.setTimeout(function () {
        renderFlowRail(els.rail, 1, 1, false);
        if (els.meta) els.meta.textContent = "执行中 2 / " + WORKFLOW_STEPS.length;
        if (els.foot) els.foot.textContent = "正在执行：载入演示数据。";
        var empty =
          !state.applications.length &&
          !state.resumes.length &&
          !state.interviews.length;
        if (empty) {
          state = Store.seedDemo();
          ui.aiDraft.resumeId = getDefaultResume() ? getDefaultResume().id : "";
        }
        authTimers.push(
          window.setTimeout(function () {
            renderFlowRail(els.rail, 2, 2, false);
            if (els.meta) els.meta.textContent = "已完成";
            if (els.foot) els.foot.textContent = "工作流执行完成，正在进入工作台。";
            writeSession(DEMO_ACCOUNT);
            document.documentElement.dataset.auth = "signed-in";
            document.body.classList.remove("is-auth");
            els.password.value = "";
            els.account.classList.remove("is-autofilled");
            els.password.classList.remove("is-autofilled");
            els.demo.classList.remove("is-running");
            els.submit.disabled = false;
            els.demo.disabled = false;
            authBusy = false;
            renderPage();
            authTimers.push(
              window.setTimeout(function () {
                tourStart();
              }, reduceMotion ? 60 : 320)
            );
          }, stepDelay)
        );
      }, stepDelay)
    );
  }

  function setupAuth() {
    var els = authElements();
    if (!els.screen) return;
    if (readSession()) {
      document.documentElement.dataset.auth = "signed-in";
    } else {
      document.documentElement.dataset.auth = "guest";
      document.body.classList.add("is-auth");
      resetAuthFlow();
    }
    els.form.addEventListener("submit", function (event) {
      event.preventDefault();
      submitManualLogin();
    });
    els.demo.addEventListener("click", startDemoLogin);
    els.account.addEventListener("input", function () {
      setAuthError("");
    });
    els.password.addEventListener("input", function () {
      setAuthError("");
    });
  }

  /* ---------- 一键演示（引导巡览） ---------- */

  var tourButton = document.getElementById("tourButton");
  if (tourButton) {
    tourButton.innerHTML = icon("play") + '<span class="tour-label">一键演示</span>';
  }

  var TOUR_STEPS = [
    {
      route: "dashboard",
      selectors: [".hero-focus"],
      icon: "home",
      short: "看重点",
      title: "早上先看今天最该推进什么",
      text: "学生打开工作台，先确认最紧急的 Offer 截止日、面试准备和本周投递目标。演示结束后会恢复原始数据。",
      duration: 5000,
    },
    {
      route: "applications",
      selectors: ["form[data-form='application']", ".tour-demo-application"],
      icon: "kanban",
      short: "新建投递",
      title: "投递一家遥感算法岗位",
      text: "学生填写公司、岗位、城市、薪资和下一步，保存后这条投递会出现在看板里。",
      duration: 6000,
      action: "createApplication",
    },
    {
      route: "applications",
      selectors: [".tour-demo-application"],
      icon: "check",
      short: "确认记录",
      title: "新投递已经进入已投阶段",
      text: "卡片里保留了下一次要做的在线测评和跟进日期，学生不用另外维护表格。",
      duration: 5000,
    },
    {
      route: "applications",
      selectors: [".kanban-column[data-drop-status='written'] .tour-demo-application"],
      icon: "arrowRight",
      short: "更新阶段",
      title: "收到笔试后更新投递阶段",
      text: "学生把这条记录从已投推进到笔试，阶段历史和更新时间会自动保留。",
      duration: 5000,
      action: "advanceApplication",
    },
    {
      route: "resumes",
      selectors: [".compare-grid", ".resume-grid"],
      icon: "file",
      short: "对比简历",
      title: "面试前对比两版简历",
      text: "学生打开遥感研发和 GIS 版本，对照项目关键词、技能和岗位方向，决定这次投递使用哪一版。",
      duration: 5500,
      action: "compareResumes",
    },
    {
      route: "interviews",
      selectors: ["form[data-form='interview']", ".tour-demo-interview"],
      icon: "mic",
      short: "安排面试",
      title: "把笔试结果推进成一场面试",
      text: "学生把面试关联到刚更新的投递，填写时间、轮次、方式、准备问题和信心评分。",
      duration: 6000,
      action: "scheduleInterview",
    },
    {
      route: "interviews",
      selectors: ["[data-print-sheet]", ".tour-demo-interview"],
      icon: "printer",
      short: "准备单",
      title: "打开准备单核对面试问题",
      text: "准备单集中显示岗位、轮次、时间、准备提纲和关联投递，可以打印或另存为 PDF。",
      duration: 5500,
      action: "openInterviewPrep",
    },
    {
      route: "assistant",
      aiTab: "resume",
      selectors: ["#aiOutputBox", ".ai-tabs"],
      icon: "sparkles",
      short: "AI 诊断",
      title: "用 AI 教练检查这份简历",
      text: "学生把岗位 JD 和简历交给本地分析，系统给出关键词覆盖、事实缺口和优先修改项。",
      duration: 6000,
      action: "runAiDiagnosis",
    },
    {
      route: "offers",
      selectors: [".offer-weight-grid", ".offer-decision-bar"],
      icon: "scale",
      short: "调权重",
      title: "按自己的偏好调整 Offer 权重",
      text: "学生提高薪资福利权重，比较矩阵和当前推荐会立即重新计算。",
      duration: 5500,
      action: "adjustOfferWeight",
    },
    {
      route: "dashboard",
      selectors: [".tour-demo-task"],
      icon: "home",
      short: "看结果",
      title: "回到工作台查看新任务",
      text: "新投递的笔试下一步、新安排的面试和刚调整的 Offer 偏好都进入同一条求职时间线。",
      duration: 5500,
      action: "highlightDashboardTask",
    },
    {
      icon: "check",
      short: "完成",
      title: "学生模拟结束",
      text: "演示完成后会恢复演示前的数据，新增投递、阶段变化和面试记录不会留在你的真实求职档案里。",
      duration: 5000,
    },
  ];

  var TOUR_DEMO_COMPANY = "苍穹遥感科技";
  var TOUR_DEMO_POSITION = "遥感算法工程师（校招）";

  function tourWait(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  function tourDateFromNow(days) {
    var date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 10);
  }

  function tourSetField(selector, value, eventName) {
    var field = document.querySelector(selector);
    if (!field) return;
    field.value = value;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event(eventName || "change", { bubbles: true }));
  }

  async function tourTypeText(selector, value, delay) {
    var field = document.querySelector(selector);
    if (!field) return;
    field.focus({ preventScroll: true });
    field.value = "";
    for (var i = 0; i < value.length; i += 1) {
      field.value += value.charAt(i);
      field.dispatchEvent(new Event("input", { bubbles: true }));
      await tourWait(delay || 16);
    }
  }

  function tourSetActionStatus(text) {
    if (!tourState.card) return;
    var hint = tourState.card.querySelector(".tour-auto-hint");
    if (hint) hint.textContent = text;
  }

  function tourSetActionBusy(busy) {
    tourState.actionRunning = busy;
    if (!tourState.card) return;
    tourState.card.classList.toggle("is-busy", busy);
    tourState.card.setAttribute("aria-busy", busy ? "true" : "false");
    tourState.card.querySelectorAll("[data-tour]").forEach(function (button) {
      button.disabled = busy;
    });
  }

  async function tourActionCreateApplication() {
    openApplicationModal();
    tourLayout(TOUR_STEPS[tourState.index]);
    await tourWait(260);
    tourLayout(TOUR_STEPS[tourState.index]);
    tourSetActionStatus("正在模拟：填写一条新投递");
    await tourTypeText("#field_company", TOUR_DEMO_COMPANY, 34);
    await tourTypeText("#field_position", TOUR_DEMO_POSITION, 18);
    tourSetField("#appStatus", "applied", "change");
    tourSetField("#appPriority", "high", "change");
    await tourTypeText("#field_city", "北京", 45);
    await tourTypeText("#field_salary", "18K—25K", 30);
    await tourTypeText("#field_source", "校招官网", 28);
    tourSetField("#field_appliedAt", tourDateFromNow(0), "input");
    tourSetField("#field_nextAction", "准备在线测评", 24);
    tourSetField("#field_nextActionAt", tourDateFromNow(2), "input");
    await tourTypeText("#field_contact", "校招邮箱", 28);
    await tourTypeText("#notes", "遥感影像算法岗位，先准备在线测评和项目追问。", 8);
    await tourWait(300);
    var form = document.querySelector('form[data-form="application"]');
    if (form) form.requestSubmit();
    await tourWait(650);
    var application = state.applications.find(function (item) {
      return item.company === TOUR_DEMO_COMPANY && item.position === TOUR_DEMO_POSITION;
    });
    if (application) {
      tourState.demoApplicationId = application.id;
      var card = document.querySelector(
        '[data-application-id="' + application.id + '"]'
      );
      if (card) card.classList.add("tour-demo-application");
    }
  }

  async function tourActionAdvanceApplication() {
    var application = state.applications.find(function (item) {
      return item.id === tourState.demoApplicationId;
    });
    if (!application) return;
    tourSetActionStatus("正在模拟：把投递推进到笔试");
    updateApplicationStatus(application.id, "written");
    await tourWait(600);
    var card = document.querySelector(
      '.kanban-column[data-drop-status="written"] [data-application-id="' +
        application.id +
        '"]'
    );
    if (card) card.classList.add("tour-demo-application");
  }

  async function tourActionCompareResumes() {
    if (state.resumes.length < 2) return;
    tourSetActionStatus("正在模拟：打开双版本简历对比");
    ui.compareIds = state.resumes.slice(0, 2).map(function (resume) {
      return resume.id;
    });
    renderPage();
    await tourWait(320);
    openCompareModal();
    tourLayout(TOUR_STEPS[tourState.index]);
    await tourWait(320);
    tourLayout(TOUR_STEPS[tourState.index]);
  }

  async function tourActionScheduleInterview() {
    if (modalRoot.children.length) closeModal();
    tourSetActionStatus("正在模拟：填写面试安排");
    openInterviewModal(null, tourState.demoApplicationId);
    tourLayout(TOUR_STEPS[tourState.index]);
    await tourWait(280);
    tourLayout(TOUR_STEPS[tourState.index]);
    tourSetField("#linkedApplication", tourState.demoApplicationId, "change");
    tourSetField("#field_date", tourDateFromNow(6), "input");
    tourSetField("#field_time", "14:00", "input");
    tourSetField("#interviewType", "技术面", "change");
    tourSetField("#field_round", "一面", "input");
    tourSetField("#field_location", "线上会议", "input");
    tourSetField(
      "#prepQuestions",
      "1. 说明影像预处理和样本划分流程。\n2. 解释 mIoU、总体精度和 Kappa 的区别。\n3. 讲清项目中哪些工作由本人完成。",
      "input"
    );
    tourSetField("#confidence", "4", "change");
    await tourWait(350);
    var form = document.querySelector('form[data-form="interview"]');
    if (form) form.requestSubmit();
    await tourWait(650);
    var interview = state.interviews.find(function (item) {
      return (
        item.applicationId === tourState.demoApplicationId &&
        item.date === tourDateFromNow(6)
      );
    });
    if (interview) {
      tourState.demoInterviewId = interview.id;
      var card = document.querySelector(
        '[data-interview-id="' + interview.id + '"]'
      );
      if (card) card.classList.add("tour-demo-interview");
    }
  }

  async function tourActionOpenInterviewPrep() {
    if (!tourState.demoInterviewId) return;
    tourSetActionStatus("正在模拟：打开面试准备单");
    openInterviewPreparation(tourState.demoInterviewId);
    tourLayout(TOUR_STEPS[tourState.index]);
    await tourWait(320);
    tourLayout(TOUR_STEPS[tourState.index]);
  }

  async function tourActionRunAiDiagnosis() {
    if (modalRoot.children.length) closeModal();
    tourSetActionStatus("正在模拟：运行本地简历诊断");
    ui.aiTab = "resume";
    ui.aiDraft.company = TOUR_DEMO_COMPANY;
    ui.aiDraft.role = TOUR_DEMO_POSITION;
    ui.aiDraft.resumeId = getDefaultResume() ? getDefaultResume().id : "";
    ui.aiDraft.jd =
      "负责遥感影像预处理、样本构建、模型训练与精度评价。要求熟悉 Python、PyTorch、GDAL，理解语义分割、mIoU、坐标系统和空间数据质量检查。";
    renderPage();
    await tourWait(360);
    runLocalAssistant();
    await tourWait(600);
    tourLayout(TOUR_STEPS[tourState.index]);
  }

  async function tourActionAdjustOfferWeight() {
    tourSetActionStatus("正在模拟：提高薪资福利权重");
    var input = document.querySelector('[data-offer-weight="compensation"]');
    if (!input) return;
    input.value = "5";
    input.dispatchEvent(new Event("change", { bubbles: true }));
    await tourWait(450);
    tourLayout(TOUR_STEPS[tourState.index]);
  }

  async function tourActionHighlightDashboardTask() {
    tourSetActionStatus("正在模拟：确认新增事项进入工作台");
    var task = Array.from(document.querySelectorAll(".task-row")).find(function (row) {
      return row.textContent.includes(TOUR_DEMO_COMPANY);
    });
    if (task) task.classList.add("tour-demo-task");
    await tourWait(220);
  }

  var TOUR_ACTIONS = {
    createApplication: tourActionCreateApplication,
    advanceApplication: tourActionAdvanceApplication,
    compareResumes: tourActionCompareResumes,
    scheduleInterview: tourActionScheduleInterview,
    openInterviewPrep: tourActionOpenInterviewPrep,
    runAiDiagnosis: tourActionRunAiDiagnosis,
    adjustOfferWeight: tourActionAdjustOfferWeight,
    highlightDashboardTask: tourActionHighlightDashboardTask,
  };

  var tourState = {
    active: false,
    index: -1,
    overlay: null,
    spotlight: null,
    card: null,
    flow: null,
    autoTimer: null,
    tickTimer: null,
    paused: false,
    hoverPaused: false,
    actionRunning: false,
    actionToken: 0,
    stateSnapshot: null,
    uiSnapshot: null,
    demoApplicationId: "",
    demoInterviewId: "",
  };

  function tourIsActive() {
    return tourState.active;
  }

  function tourFindTarget(step) {
    var selectors = step.selectors || [];
    for (var i = 0; i < selectors.length; i++) {
      var nodes = document.querySelectorAll(selectors[i]);
      for (var j = 0; j < nodes.length; j++) {
        var rect = nodes[j].getBoundingClientRect();
        if (nodes[j].getClientRects().length && rect.width > 0 && rect.height > 0) {
          return nodes[j];
        }
      }
    }
    return null;
  }

  function tourBuildDom() {
    var overlay = document.createElement("div");
    overlay.className = "tour-overlay";
    var spotlight = document.createElement("div");
    spotlight.className = "tour-spotlight";
    var card = document.createElement("div");
    card.className = "tour-card";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    card.setAttribute("aria-label", "功能演示");
    card.setAttribute("aria-live", "polite");
    card.tabIndex = -1;
    card.addEventListener("click", function (event) {
      var button = event.target.closest("[data-tour]");
      if (!button) return;
      var which = button.dataset.tour;
      if (which === "next") tourNext();
      else if (which === "prev") tourPrev();
      else if (which === "toggle") tourTogglePause();
      else if (which === "skip") tourEnd();
    });
    card.addEventListener("mouseenter", function () {
      tourState.hoverPaused = true;
      tourClearAuto();
      tourUpdateAutoState();
    });
    card.addEventListener("mouseleave", function () {
      tourState.hoverPaused = false;
      tourScheduleAuto();
    });
    var flow = document.createElement("div");
    flow.className = "tour-flow";
    flow.setAttribute("role", "region");
    flow.setAttribute("aria-label", "自动演示进度");
    flow.innerHTML =
      '<div class="tour-flow-head"><span class="flow-head-title">' +
      icon("workflow") +
      '自动演示</span><span class="tour-flow-meta"></span></div>' +
      '<div class="flow-rail flow-rail-compact"></div>';
    tourState.overlay = overlay;
    tourState.spotlight = spotlight;
    tourState.card = card;
    tourState.flow = flow;
    document.body.appendChild(overlay);
    document.body.appendChild(spotlight);
    document.body.appendChild(flow);
    document.body.appendChild(card);
  }

  function renderTourFlow(container, activeIndex) {
    if (!container) return;
    var html = "";
    TOUR_STEPS.forEach(function (step, index) {
      var state =
        index < activeIndex ? "done" : index === activeIndex ? "active" : "pending";
      if (index > 0) {
        html +=
          '<span class="flow-edge" data-done="' +
          (index <= activeIndex ? "true" : "false") +
          '" aria-hidden="true"></span>';
      }
      html +=
        '<div class="flow-node" data-state="' +
        state +
        '"><span class="flow-port flow-port-in" aria-hidden="true"></span>' +
        '<span class="flow-node-icon">' +
        icon(step.icon) +
        '</span><span class="flow-node-copy"><strong>' +
        escapeHtml(step.short || step.title) +
        "</strong></span>" +
        '<span class="flow-port flow-port-out" aria-hidden="true"></span></div>';
    });
    container.innerHTML = html;
    var active = container.querySelector('.flow-node[data-state="active"]');
    if (active && container.scrollWidth > container.clientWidth) {
      var nodeRect = active.getBoundingClientRect();
      var railRect = container.getBoundingClientRect();
      var left =
        container.scrollLeft +
        (nodeRect.left - railRect.left) -
        (container.clientWidth - nodeRect.width) / 2;
      container.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  }

  function tourRenderCard(step, index) {
    var isLast = index === TOUR_STEPS.length - 1;
    var isFirst = index === 0;
    var paused = tourState.paused || tourState.hoverPaused;
    tourState.card.innerHTML =
      '<div class="tour-card-top">' +
      '<span class="tour-step-badge">' + icon(step.icon) + (index + 1) + " / " + TOUR_STEPS.length + "</span>" +
      '<span class="tour-top-actions"><button class="tour-pause" type="button" data-tour="toggle" aria-pressed="' +
      (tourState.paused ? "true" : "false") +
      '">' +
      (paused ? "继续自动演示" : "暂停自动演示") +
      '</button><button class="tour-skip" type="button" data-tour="skip">退出</button></span>' +
      "</div>" +
      '<h3 class="tour-title">' + escapeHtml(step.title) + "</h3>" +
      '<p class="tour-text">' + escapeHtml(step.text) + "</p>" +
      '<div class="tour-progress" role="progressbar" aria-label="本页自动播放进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="tour-progress-fill"></span></div>' +
      '<p class="tour-auto-hint">' +
      (tourState.hoverPaused
        ? "指针停留时已暂停，移开后继续"
        : tourState.paused
          ? "自动播放已暂停"
          : "自动播放中，悬停可暂停") +
      "</p>" +
      '<div class="tour-card-actions">' +
      '<button class="button button-secondary button-sm" type="button" data-tour="prev"' +
      (isFirst ? ' style="visibility:hidden"' : "") +
      ">上一步</button>" +
      '<button class="button button-primary button-sm" type="button" data-tour="next">' +
      (isLast ? "完成演示" : "下一步") +
      "</button>" +
      "</div>";
    tourState.card.classList.toggle("is-paused", paused);
    if (tourState.flow) {
      renderTourFlow(tourState.flow.querySelector(".flow-rail"), index);
      var meta = tourState.flow.querySelector(".tour-flow-meta");
      if (meta) {
        meta.textContent = String(index + 1).padStart(2, "0") + " / " + TOUR_STEPS.length;
      }
    }
  }

  function tourLayout(step) {
    var card = tourState.card;
    var spotlight = tourState.spotlight;
    var modal = document.querySelector(".modal-layer .modal");
    if (modal && window.innerWidth >= 1100) {
      var modalRect = modal.getBoundingClientRect();
      spotlight.style.display = "block";
      spotlight.style.top = modalRect.top - 8 + "px";
      spotlight.style.left = modalRect.left - 8 + "px";
      spotlight.style.width = modalRect.width + 16 + "px";
      spotlight.style.height = modalRect.height + 16 + "px";
      var modalCardWidth = Math.min(500, window.innerWidth - modalRect.right - 56);
      var modalCardHeight = card.offsetHeight || 280;
      card.style.transform = "";
      card.style.width = modalCardWidth + "px";
      card.style.left = window.innerWidth - modalCardWidth - 24 + "px";
      card.style.top =
        Math.max(24, Math.min(modalRect.top, window.innerHeight - modalCardHeight - 24)) +
        "px";
      card.focus({ preventScroll: true });
      return;
    }
    var target = tourFindTarget(step);
    if (!target) {
      spotlight.style.display = "none";
      card.style.transform = "translate(-50%, -50%)";
      card.style.left = "50%";
      card.style.top = "50%";
      card.style.width = "min(520px, calc(100vw - 24px))";
      return;
    }
    spotlight.style.display = "block";
    var current = target.getBoundingClientRect();
    if (current.top < 70 || current.bottom > window.innerHeight - 30) {
      target.scrollIntoView({ block: "center", behavior: "auto" });
    }
    var rect = target.getBoundingClientRect();
    var pad = 8;
    spotlight.style.top = rect.top - pad + "px";
    spotlight.style.left = rect.left - pad + "px";
    spotlight.style.width = rect.width + pad * 2 + "px";
    spotlight.style.height = rect.height + pad * 2 + "px";

    card.style.transform = "";
    var cardWidth = Math.min(520, window.innerWidth - 24);
    card.style.width = cardWidth + "px";
    var cardHeight = card.offsetHeight || 220;
    var left;
    var top;
    if (rect.right + cardWidth + 28 < window.innerWidth) {
      left = rect.right + 16;
      top = rect.top;
    } else if (rect.left - cardWidth - 28 > 0) {
      left = rect.left - cardWidth - 16;
      top = rect.top;
    } else if (rect.bottom + cardHeight + 28 < window.innerHeight) {
      left = rect.left;
      top = rect.bottom + 16;
    } else {
      left = rect.left;
      top = rect.top - cardHeight - 16;
    }
    left = Math.max(12, Math.min(left, window.innerWidth - cardWidth - 12));
    top = Math.max(12, Math.min(top, window.innerHeight - cardHeight - 12));
    card.style.left = left + "px";
    card.style.top = top + "px";
    card.focus({ preventScroll: true });
  }

  function tourPrefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function tourClearAuto() {
    if (tourState.autoTimer) window.clearTimeout(tourState.autoTimer);
    if (tourState.tickTimer) window.clearInterval(tourState.tickTimer);
    tourState.autoTimer = null;
    tourState.tickTimer = null;
  }

  function tourUpdateAutoState(ratio) {
    var card = tourState.card;
    if (!card) return;
    var paused = tourState.paused || tourState.hoverPaused;
    var fill = card.querySelector(".tour-progress-fill");
    var progress = card.querySelector(".tour-progress");
    var hint = card.querySelector(".tour-auto-hint");
    var toggle = card.querySelector('[data-tour="toggle"]');
    var value = Math.max(0, Math.min(1, Number(ratio) || 0));
    card.classList.toggle("is-paused", paused);
    if (fill) fill.style.width = Math.round(value * 100) + "%";
    if (progress) progress.setAttribute("aria-valuenow", String(Math.round(value * 100)));
    if (toggle) {
      toggle.textContent = tourState.paused ? "继续自动演示" : "暂停自动演示";
      toggle.setAttribute("aria-pressed", String(tourState.paused));
    }
    if (hint) {
      var canHover =
        window.matchMedia && window.matchMedia("(hover: hover)").matches;
      hint.textContent = tourState.hoverPaused
        ? "指针停留时已暂停，移开后继续"
        : tourState.paused
          ? "自动播放已暂停"
          : canHover
            ? "自动播放中，悬停可暂停"
            : "自动播放中，可暂停";
    }
  }

  function tourScheduleAuto() {
    tourClearAuto();
    if (!tourIsActive()) return;
    if (
      tourState.actionRunning ||
      tourState.paused ||
      tourState.hoverPaused ||
      document.hidden
    ) {
      tourUpdateAutoState(0);
      return;
    }
    var step = TOUR_STEPS[tourState.index];
    var duration = step && step.duration ? step.duration : 7000;
    var startedAt = Date.now();
    tourUpdateAutoState(0);
    tourState.tickTimer = window.setInterval(function () {
      tourUpdateAutoState((Date.now() - startedAt) / duration);
    }, 100);
    tourState.autoTimer = window.setTimeout(function () {
      tourClearAuto();
      tourNext();
    }, duration);
  }

  function tourTogglePause() {
    if (!tourIsActive() || tourState.actionRunning) return;
    tourState.paused = !tourState.paused;
    tourState.hoverPaused = false;
    tourClearAuto();
    tourUpdateAutoState(0);
    if (!tourState.paused && !tourState.hoverPaused) tourScheduleAuto();
  }

  function tourWaitRoute(route, done) {
    var settled = false;
    function finish() {
      if (settled) return;
      settled = true;
      window.removeEventListener("hashchange", onChange, true);
      window.setTimeout(done, 0);
    }
    function onChange() {
      if (getRoute() === route) finish();
    }
    window.addEventListener("hashchange", onChange, true);
    window.setTimeout(finish, 600);
  }

  function tourGoTo(index) {
    var step = TOUR_STEPS[index];
    if (!step) return;
    tourClearAuto();
    var actionToken = ++tourState.actionToken;
    var tabChanged = false;
    if (step.aiTab && ui.aiTab !== step.aiTab) {
      ui.aiTab = step.aiTab;
      tabChanged = true;
    }
    tourState.index = index;
    tourRenderCard(step, index);
    var paint = function (scheduleAuto) {
      if (!tourIsActive() || actionToken !== tourState.actionToken) return;
      tourLayout(step);
      if (scheduleAuto) tourScheduleAuto();
    };
    var proceed = function () {
      if (!tourIsActive() || actionToken !== tourState.actionToken) return;
      paint(false);
      var action = step.action && TOUR_ACTIONS[step.action];
      if (!action) {
        paint(true);
        return;
      }
      tourSetActionBusy(true);
      tourSetActionStatus("正在模拟学生操作");
      Promise.resolve(action())
        .then(function () {
          if (!tourIsActive() || actionToken !== tourState.actionToken) return;
          tourSetActionBusy(false);
          paint(true);
        })
        .catch(function (error) {
          console.warn("演示操作失败", error);
          if (!tourIsActive() || actionToken !== tourState.actionToken) return;
          tourSetActionBusy(false);
          paint(true);
        });
    };
    if (step.route && step.route !== ui.route) {
      window.location.hash = "#" + step.route;
      tourWaitRoute(step.route, function () {
        window.requestAnimationFrame(proceed);
      });
    } else if (tabChanged) {
      renderPage();
      window.requestAnimationFrame(proceed);
    } else {
      window.requestAnimationFrame(proceed);
    }
  }

  function tourNext() {
    if (!tourIsActive() || tourState.actionRunning) return;
    tourClearAuto();
    if (tourState.index >= TOUR_STEPS.length - 1) {
      tourEnd();
      return;
    }
    tourGoTo(tourState.index + 1);
  }

  function tourPrev() {
    if (!tourIsActive() || tourState.actionRunning) return;
    tourClearAuto();
    tourGoTo(Math.max(0, tourState.index - 1));
  }

  function tourReposition() {
    if (!tourIsActive()) return;
    var step = TOUR_STEPS[tourState.index];
    if (step) tourLayout(step);
  }

  function tourEnd() {
    if (!tourState.active) return;
    tourClearAuto();
    tourState.actionToken += 1;
    tourState.actionRunning = false;
    tourState.active = false;
    tourState.index = -1;
    tourState.hoverPaused = false;
    if (tourState.overlay) tourState.overlay.remove();
    if (tourState.spotlight) tourState.spotlight.remove();
    if (tourState.flow) tourState.flow.remove();
    if (tourState.card) tourState.card.remove();
    tourState.overlay = null;
    tourState.spotlight = null;
    tourState.flow = null;
    tourState.card = null;
    document.body.classList.remove("is-tour");
    if (modalRoot.children.length) closeModal();
    if (tourState.stateSnapshot) {
      state = Store.save(tourState.stateSnapshot);
      ui = JSON.parse(JSON.stringify(tourState.uiSnapshot));
      history.replaceState(null, "", "#" + ui.route);
      renderPage();
      showToast("演示操作已恢复，原数据未改变");
    }
    tourState.stateSnapshot = null;
    tourState.uiSnapshot = null;
    tourState.demoApplicationId = "";
    tourState.demoInterviewId = "";
  }

  function tourStart() {
    if (document.documentElement.dataset.auth !== "signed-in") return;
    if (tourIsActive()) {
      tourEnd();
      return;
    }
    if (modalRoot.children.length) closeModal();
    tourState.stateSnapshot = JSON.parse(JSON.stringify(state));
    tourState.uiSnapshot = JSON.parse(JSON.stringify(ui));
    tourState.demoApplicationId = "";
    tourState.demoInterviewId = "";
    tourState.actionToken += 1;
    state = Store.seedDemo();
    ui.aiDraft.resumeId = getDefaultResume() ? getDefaultResume().id : "";
    renderPage();
    showToast("演示数据已加载，结束后恢复原数据");
    tourState.paused = tourPrefersReducedMotion();
    tourState.hoverPaused = false;
    tourState.active = true;
    tourBuildDom();
    document.body.classList.add("is-tour");
    tourGoTo(0);
  }

  document.addEventListener(
    "keydown",
    function (event) {
      if (!tourIsActive()) return;
      if (tourState.actionRunning) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        return;
      }
      var handled = false;
      if (event.key === "Escape") {
        tourEnd();
        handled = true;
      } else if (event.key === "ArrowRight") {
        tourNext();
        handled = true;
      } else if (event.key === "ArrowLeft") {
        tourPrev();
        handled = true;
      } else if (
        (event.key === " " || event.code === "Space") &&
        !(event.target && event.target.closest && event.target.closest("button"))
      ) {
        tourTogglePause();
        handled = true;
      } else if (
        event.key === "Enter" &&
        !(event.target && event.target.closest && event.target.closest("button"))
      ) {
        tourNext();
        handled = true;
      } else if (
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        String(event.key || "").toLowerCase() === "k"
      ) {
        handled = true;
      }
      if (handled) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
      }
    },
    true
  );

  window.addEventListener("resize", tourReposition);
  window.addEventListener("scroll", tourReposition, true);
  document.addEventListener("visibilitychange", function () {
    if (!tourIsActive()) return;
    if (document.hidden) tourClearAuto();
    else tourScheduleAuto();
  });

  themeButton.addEventListener("click", function () {
    state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });
  var commandShortcut = /Mac|iPhone|iPad|iPod/.test(navigator.platform || "")
    ? "⌘ K"
    : "Ctrl K";
  commandButton.innerHTML =
    icon("search") +
    '<span class="command-label">搜索</span><kbd>' +
    escapeHtml(commandShortcut) +
    "</kbd>";
  mobileMenuButton.innerHTML = icon("menu");
  mobileMenuButton.addEventListener("click", toggleMobileMenu);
  drawerBackdrop.addEventListener("click", closeMobileMenu);
  quickAddButton.addEventListener("click", function () {
    openApplicationModal();
  });

  window.addEventListener("hashchange", function () {
    var route = getRoute();
    var parts = window.location.hash.replace(/^#\/?/, "").split("/");
    if (
      route === "assistant" &&
      parts[1] &&
      ["resume", "job", "writing", "interview", "mock"].includes(parts[1])
    ) {
      ui.aiTab = parts[1];
    }
    if (route !== ui.route) setRoute(route);
    else if (route === "assistant") renderPage();
  });

  setupAuth();
  applyTheme();
  if (state.settings.ai && isLocalProxyUrl(state.settings.ai.baseUrl)) {
    refreshProxyKeyMode().then(function () {
      if (ui.route === "data" || ui.route === "assistant") renderPage();
    });
  }
  renderPage();
  if (document.documentElement.dataset.auth !== "signed-in") {
    window.setTimeout(function () {
      var accountInput = document.getElementById("authAccount");
      if (accountInput && !readSession()) accountInput.focus({ preventScroll: true });
    }, 1300);
  }
  // 启动动画：入场约 0.8 秒落定，静置 0.25 秒后加速溶解；pointer-events: none 不阻断交互
  (function () {
    var splash = document.getElementById("bootSplash");
    if (!splash) return;
    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(function () {
      splash.classList.add("boot-exit");
      window.setTimeout(function () {
        splash.remove();
      }, 260);
    }, reduceMotion ? 700 : 1050);
  })();
  window.OfferCatcherApp = {
    getState: function () {
      return state;
    },
    render: renderPage,
  };
})();
