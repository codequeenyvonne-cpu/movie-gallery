(function () {
  "use strict";

  var MOVIES = [
    {
      id: 1,
      title: "Nocturne Lane",
      category: "Thriller",
      year: 2024,
      description:
        "A sound engineer uncovers a frequency buried in old film prints—one that was never meant to be played in an empty theater.",
      poster: "https://picsum.photos/seed/nocturne/400/600",
      hero: "images/movie1.jpg",
      trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0",
    },
    {
      id: 2,
      title: "The Last Projection",
      category: "Drama",
      year: 2023,
      description:
        "As their single-screen cinema faces closure, a father and daughter run one final festival weekend under fading bulbs.",
      poster: "https://picsum.photos/seed/projection/400/600",
      hero: "https://picsum.photos/seed/projectionh/1920/800",
      trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0",
    },
    {
      id: 3,
      title: "Velvet Circuit",
      category: "Sci-Fi",
      year: 2025,
      description:
        "In a city where memories are rented by the hour, a courier chooses which recollections to keep when the contract ends at midnight.",
      poster: "https://picsum.photos/seed/velvet/400/600",
      hero: "https://picsum.photos/seed/velveth/1920/800",
      trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0",
    },
    {
      id: 4,
      title: "Winter Arc",
      category: "Drama",
      year: 2022,
      description:
        "Two siblings return to a coastal town to settle an estate, finding reels of home footage that contradict every family story.",
      poster: "https://picsum.photos/seed/winterarc/400/600",
      hero: "https://picsum.photos/seed/winterarch/1920/800",
      trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0",
    },
    {
      id: 5,
      title: "Midnight Courier",
      category: "Action",
      year: 2024,
      description:
        "A bicycle courier accepts one last delivery through a locked-down district—no questions, no reroutes, no stops.",
      poster: "https://picsum.photos/seed/courier/400/600",
      hero: "https://picsum.photos/seed/courierh/1920/800",
      trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0",
    },
    {
      id: 6,
      title: "Paper Ghosts",
      category: "Horror",
      year: 2023,
      description:
        "Archivists digitizing a newspaper morgue find the same obituary photograph attached to unrelated names—dated years apart.",
      poster: "https://picsum.photos/seed/paperghost/400/600",
      hero: "https://picsum.photos/seed/paperghosth/1920/800",
      trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0",
    },
    {
      id: 7,
      title: "Signal & Static",
      category: "Sci-Fi",
      year: 2022,
      description:
        "A radio astronomer argues for silence on the airwaves while her station picks up a reply that sounds like applause.",
      poster: "https://picsum.photos/seed/signal/400/600",
      hero: "https://picsum.photos/seed/signalh/1920/800",
      trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0",
    },
    {
      id: 8,
      title: "Brass Hour",
      category: "Thriller",
      year: 2025,
      description:
        "When the city clocks run backward for exactly sixty minutes, a conductor must finish a score before the hour resolves.",
      poster: "https://picsum.photos/seed/brass/400/600",
      hero: "https://picsum.photos/seed/brassh/1920/800",
      trailer: "https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0",
    },
  ];

  var CATEGORIES = ["All", "Drama", "Thriller", "Sci-Fi", "Action", "Horror"];

  function escapeHtml(text) {
    var div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function findMovie(id) {
    var n = Number(id);
    return MOVIES.find(function (m) {
      return m.id === n;
    });
  }

  function categoryBrowseIcon(cat) {
    switch (cat) {
      case "Drama":
        return "bi-heart";
      case "Thriller":
        return "bi-lightning-charge";
      case "Sci-Fi":
        return "bi-stars";
      case "Action":
        return "bi-lightning";
      case "Horror":
        return "bi-moon-stars";
      default:
        return "bi-film";
    }
  }

  function buildNavTickerGroupsHtml() {
    var prefixes = ["Now showing", "Trending", "Staff pick", "Just in", "Audiences love", "New trailer"];
    var items = MOVIES.map(function (m, i) {
      var prefix = prefixes[i % prefixes.length];
      return (
        '<span class="navbar-ticker__item">' +
        '<i class="bi bi-film navbar-ticker__item-icon" aria-hidden="true"></i>' +
        '<span class="navbar-ticker__prefix">' +
        escapeHtml(prefix) +
        '</span><a class="navbar-ticker__title" href="movie-details.html?id=' +
        m.id +
        '">' +
        escapeHtml(m.title) +
        "</a></span>"
      );
    });
    items.push(
      '<span class="navbar-ticker__item navbar-ticker__item--accent">' +
      '<i class="bi bi-gift navbar-ticker__item-icon" aria-hidden="true"></i>' +
      '<span class="navbar-ticker__prefix">Offer</span>' +
      '<a class="navbar-ticker__title" href="pricing.html">Save on Standard &amp; Premium this month</a></span>'
    );
    var joined = items.join("");
    return (
      '<div class="navbar-ticker__group">' +
      joined +
      "</div>" +
      '<div class="navbar-ticker__group" aria-hidden="true">' +
      joined +
      "</div>"
    );
  }

  function buildNavNotifyDropdownHtml() {
    var rows = MOVIES.slice(0, 4).map(function (m) {
      return (
        "<li>" +
        '<a class="dropdown-item nav-notify-menu__item" href="movie-details.html?id=' +
        m.id +
        '">' +
        '<span class="nav-notify-menu__icon"><i class="bi bi-play-circle-fill" aria-hidden="true"></i></span>' +
        '<span><span class="nav-notify-menu__title">' +
        escapeHtml(m.title) +
        '</span><span class="nav-notify-menu__sub text-muted d-block small">Open details</span></span></a></li>'
      );
    });
    return (
      rows.join("") +
      '<li><hr class="dropdown-divider border-secondary opacity-25" /></li>' +
      '<li><a class="dropdown-item small" href="movies.html"><i class="bi bi-collection-play me-2" aria-hidden="true"></i>Browse all titles</a></li>'
    );
  }

  function injectNavbar(activePath) {
    var el = document.getElementById("navbar-root");
    if (!el) return;

    var navMatch = activePath;
    if (navMatch === "movie-details.html") navMatch = "movies.html";

    var links = [
      { href: "index.html", label: "Home", icon: "bi-house-door" },
      { href: "movies.html", label: "Movies", icon: "bi-film" },
      { href: "pricing.html", label: "Pricing", icon: "bi-credit-card-2-front" },
      { href: "login.html", label: "Login", icon: "bi-box-arrow-in-right" },
      { href: "register.html", label: "Register", icon: "bi-person-plus" },
      { href: "contact.html", label: "Contact", icon: "bi-envelope" },
    ];

    var navItems = links
      .map(function (l) {
        var active =
          navMatch === l.href || (navMatch === "" && l.href === "index.html")
            ? " active"
            : "";
        return (
          '<li class="nav-item"><a class="nav-link d-inline-flex align-items-center' +
          active +
          '" href="' +
          l.href +
          '"><i class="bi ' +
          l.icon +
          ' me-2" aria-hidden="true"></i><span>' +
          escapeHtml(l.label) +
          "</span></a></li>"
        );
      })
      .join("");

    var qVal = escapeHtml(getQueryParam("q") || "");

    el.innerHTML =
      '<nav class="navbar navbar-expand-lg navbar-dark navbar-cinema navbar-cinema--tall navbar-cinema--layout sticky-top flex-column p-0 align-items-stretch">' +
      '<div class="container navbar-cinema__shell">' +
      '<div class="navbar-cinema__row navbar-cinema__row--primary">' +
      '<a class="navbar-brand navbar-cinema__brand d-inline-flex align-items-center gap-2 gap-md-3" href="index.html" aria-label="Movie Gallery home">' +
      '<span class="site-brand-mark site-brand-mark--zigcircle" aria-hidden="true">' +
      '<img src="images/logo.png" alt="" class="site-brand-logo" width="75" height="75" decoding="async">' +
      "</span>" +
      '<span class="navbar-brand-text">Movie Gallery</span></a>' +
      '<button class="navbar-toggler navbar-cinema__toggler d-lg-none" type="button" data-bs-toggle="collapse" data-bs-target="#navMain" aria-controls="navMain" aria-expanded="false" aria-label="Toggle navigation">' +
      '<span class="navbar-toggler-icon"></span></button>' +
      '<div class="collapse navbar-collapse navbar-cinema__collapse" id="navMain">' +
      '<div class="navbar-cinema__nav-toolbar">' +
      '<ul class="navbar-nav navbar-cinema__nav-links flex-column flex-lg-row flex-wrap justify-content-center justify-content-lg-end align-items-center align-items-lg-stretch gap-lg-1 mb-0">' +
      navItems +
      "</ul>" +
      '<div class="navbar-cinema__tools d-flex align-items-center gap-2 justify-content-center flex-shrink-0">' +
      '<span class="nav-live-pill" title="Demo status indicator"><span class="nav-live-pill__dot" aria-hidden="true"></span>Live</span>' +
      '<div class="dropdown">' +
      '<button type="button" class="btn btn-nav-icon position-relative" id="navNotifyBtn" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false" aria-label="Movie notifications">' +
      '<i class="bi bi-bell" aria-hidden="true"></i>' +
      '<span class="nav-notify-badge position-absolute top-0 start-100 translate-middle badge rounded-pill">4</span>' +
      "</button>" +
      '<ul class="dropdown-menu dropdown-menu-end dropdown-menu-dark nav-notify-menu shadow-lg" aria-labelledby="navNotifyBtn">' +
      '<li><h6 class="dropdown-header text-uppercase small letter-spacing-1 mb-0">Spotlight</h6></li>' +
      buildNavNotifyDropdownHtml() +
      "</ul></div></div></div></div></div>" +
      '<div class="navbar-cinema__row navbar-cinema__row--search">' +
      '<form id="nav-search-form" class="nav-search-form" role="search" action="movies.html" method="get" autocomplete="off">' +
      '<div class="input-group input-group-nav-search">' +
      '<span class="input-group-text" aria-hidden="true"><i class="bi bi-search"></i></span>' +
      '<input type="search" name="q" class="form-control" placeholder="Search movies…" aria-label="Search movies" value="' +
      qVal +
      '" />' +
      '<button class="btn btn-nav-search" type="submit"><i class="bi bi-arrow-right" aria-hidden="true"></i><span class="visually-hidden">Search</span></button>' +
      "</div></form></div></div>" +
      '<div class="navbar-ticker w-100" role="region" aria-label="Movie updates">' +
      '<div class="navbar-ticker__edge d-none d-md-flex" aria-hidden="true">' +
      '<span class="navbar-ticker__edge-inner"><i class="bi bi-broadcast-pin me-1" aria-hidden="true"></i>Now</span></div>' +
      '<div class="navbar-ticker__viewport">' +
      '<div class="navbar-ticker__track">' +
      buildNavTickerGroupsHtml() +
      "</div></div></div></nav>";
  }

  function initNavbarExtras() {
    var form = document.getElementById("nav-search-form");
    if (form) {
      form.addEventListener("submit", function () {
        var input = form.querySelector('input[name="q"]');
        if (input && !input.value.trim()) {
          input.removeAttribute("name");
        }
      });
    }
    var notifyBtn = document.getElementById("navNotifyBtn");
    if (notifyBtn && typeof bootstrap !== "undefined" && bootstrap.Dropdown) {
      bootstrap.Dropdown.getOrCreateInstance(notifyBtn);
    }
  }

  function injectFooter() {
    var el = document.getElementById("footer-root");
    if (!el) return;
    el.innerHTML =
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="row align-items-center gy-3">' +
      '<div class="col-md-6 text-center text-md-start">© ' +
      new Date().getFullYear() +
      " Movie Gallery. Demo frontend.</div>" +
      '<div class="col-md-6 text-center text-md-end">' +
      '<a href="pricing.html" class="me-3 d-inline-flex align-items-center"><i class="bi bi-wallet2 me-1" aria-hidden="true"></i>Pricing</a>' +
      '<a href="contact.html" class="me-3 d-inline-flex align-items-center"><i class="bi bi-envelope me-1" aria-hidden="true"></i>Contact</a>' +
      '<a href="movies.html" class="d-inline-flex align-items-center"><i class="bi bi-collection-play me-1" aria-hidden="true"></i>Browse</a></div></div></div></footer>';
  }

  function movieCardHtml(movie) {
    return (
      '<div class="movie-card">' +
      '<a class="movie-card__link" href="movie-details.html?id=' +
      movie.id +
      '">' +
      '<div class="movie-card__poster position-relative">' +
      '<img src="' +
      escapeHtml(movie.poster) +
      '" alt="' +
      escapeHtml(movie.title) +
      '" loading="lazy">' +
      '<span class="movie-card__play-icon" aria-hidden="true"><i class="bi bi-play-fill"></i></span>' +
      "</div>" +
      '<div class="movie-card__body">' +
      '<h3 class="movie-card__title">' +
      escapeHtml(movie.title) +
      "</h3>" +
      '<p class="movie-card__meta">' +
      escapeHtml(movie.category) +
      " · " +
      movie.year +
      "</p></div></a></div>"
    );
  }

  function openTrailerModal(trailerUrl) {
    var modalEl = document.getElementById("trailerModal");
    var frame = document.getElementById("trailerFrame");
    if (!modalEl || !frame) return;

    frame.src = trailerUrl;
    var modal = new bootstrap.Modal(modalEl);
    modalEl.addEventListener(
      "hidden.bs.modal",
      function onHide() {
        frame.src = "";
        modalEl.removeEventListener("hidden.bs.modal", onHide);
      },
      { once: true }
    );
    modal.show();
  }

  function ensureTrailerModal() {
    if (document.getElementById("trailerModal")) return;
    var wrap = document.createElement("div");
    wrap.innerHTML =
      '<div class="modal fade" id="trailerModal" tabindex="-1" aria-labelledby="trailerModalLabel" aria-hidden="true">' +
      '<div class="modal-dialog modal-dialog-centered modal-lg modal-fullscreen-sm-down">' +
      '<div class="modal-content bg-cinema">' +
      '<div class="modal-header border-secondary">' +
      '<h5 class="modal-title d-flex align-items-center gap-2" id="trailerModalLabel"><i class="bi bi-play-btn" aria-hidden="true"></i> Trailer</h5>' +
      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>' +
      '<div class="modal-body p-0 ratio ratio-16x9 bg-black">' +
      '<iframe id="trailerFrame" class="w-100 h-100 border-0" title="Trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
      "</div></div></div></div>";
    document.body.appendChild(wrap.firstElementChild);
  }

  function initHome() {
    var hero = MOVIES[0];
    var heroBg = document.querySelector(".hero-cinema__bg");
    var heroTitle = document.getElementById("hero-title");
    var heroMeta = document.getElementById("hero-meta");
    var heroDesc = document.getElementById("hero-desc");
    var heroPlay = document.getElementById("hero-trailer");
    var heroDetails = document.getElementById("hero-details");

    if (heroBg && hero) {
      heroBg.style.backgroundImage = "url(" + hero.hero + ")";
    }
    if (heroTitle) heroTitle.textContent = hero.title;
    if (heroMeta) heroMeta.textContent = hero.category + " · " + hero.year;
    if (heroDesc) heroDesc.textContent = hero.description;
    if (heroPlay) {
      heroPlay.addEventListener("click", function () {
        ensureTrailerModal();
        openTrailerModal(hero.trailer);
      });
    }
    if (heroDetails) heroDetails.href = "movie-details.html?id=" + hero.id;

    var featured = document.getElementById("featured-row");
    if (featured) {
      featured.innerHTML = MOVIES.slice(0, 6).map(movieCardHtml).join("");
    }

    var trending = document.getElementById("trending-row");
    if (trending) {
      trending.innerHTML = MOVIES.slice().reverse().map(movieCardHtml).join("");
    }

    var catRow = document.getElementById("categories-row");
    if (catRow) {
      catRow.innerHTML = CATEGORIES.filter(function (c) {
        return c !== "All";
      })
        .map(function (c) {
          var ico = categoryBrowseIcon(c);
          return (
            '<div class="col-6 col-sm-4 col-md-2">' +
            '<a href="movies.html?category=' +
            encodeURIComponent(c) +
            '" class="category-tile d-block text-center py-4 px-2 rounded border movie-card" style="text-decoration:none;">' +
            '<i class="bi ' +
            ico +
            ' category-tile__icon d-block mb-2" aria-hidden="true"></i>' +
            '<span class="text-muted small d-block mb-1">Browse</span>' +
            "<strong>" +
            escapeHtml(c) +
            "</strong></a></div>"
          );
        })
        .join("");
    }
  }

  function initMovies() {
    var grid = document.getElementById("movies-grid");
    var searchInput = document.getElementById("movie-search");
    var chips = document.getElementById("category-chips");
    var urlCat = getQueryParam("category");
    var stateCategory = "All";
    if (urlCat && CATEGORIES.indexOf(urlCat) !== -1) {
      stateCategory = urlCat;
    }

    var urlQ = getQueryParam("q");
    var state = { query: "", category: stateCategory };
    if (urlQ && searchInput) {
      searchInput.value = urlQ;
      state.query = urlQ.trim().toLowerCase();
    }

    if (chips) {
      chips.innerHTML = CATEGORIES.map(function (c) {
        var active = c === state.category ? " is-active" : "";
        var chipIco = c === "All" ? "bi-grid-3x3-gap" : "bi-tag";
        return (
          '<button type="button" class="filter-chip' +
          active +
          '" data-category="' +
          escapeHtml(c) +
          '"><i class="bi ' +
          chipIco +
          ' filter-chip__icon" aria-hidden="true"></i>' +
          escapeHtml(c) +
          "</button>"
        );
      }).join("");

      chips.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-chip");
        if (!btn) return;
        var cat = btn.getAttribute("data-category");
        state.category = cat;
        chips.querySelectorAll(".filter-chip").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-category") === cat);
        });
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value.trim().toLowerCase();
        render();
      });
    }

    function render() {
      var list = MOVIES.filter(function (m) {
        var catOk = state.category === "All" || m.category === state.category;
        var qOk =
          !state.query ||
          m.title.toLowerCase().includes(state.query) ||
          m.description.toLowerCase().includes(state.query);
        return catOk && qOk;
      });
      if (!grid) return;
      if (!list.length) {
        grid.innerHTML =
          '<div class="col-12 text-center text-muted py-5"><i class="bi bi-film-slash d-block fs-1 mb-3 opacity-50" aria-hidden="true"></i>No titles match your filters.</div>';
        return;
      }
      grid.innerHTML = list
        .map(function (m) {
          return '<div class="col-6 col-md-4 col-lg-3">' + movieCardHtml(m) + "</div>";
        })
        .join("");
    }

    render();
  }

  function initMovieDetail() {
    var id = getQueryParam("id");
    var movie = findMovie(id);
    var root = document.getElementById("detail-root");
    if (!root) return;

    if (!movie) {
      root.innerHTML =
        '<div class="container py-5 text-center"><i class="bi bi-film-slash display-4 text-muted mb-3 d-block" aria-hidden="true"></i><p class="text-muted mb-3">Film not found.</p><a href="movies.html" class="btn btn-accent"><i class="bi bi-arrow-left me-2" aria-hidden="true"></i>Back to movies</a></div>';
      return;
    }

    document.title = movie.title + " — Movie Gallery";

    root.innerHTML =
      '<div class="container py-4 py-lg-5">' +
      '<div class="row g-4 g-lg-5 align-items-start">' +
      '<div class="col-lg-4 col-xl-3">' +
      '<div class="detail-poster"><img src="' +
      escapeHtml(movie.poster) +
      '" alt="' +
      escapeHtml(movie.title) +
      '"></div></div>' +
      '<div class="col-lg-8 col-xl-9">' +
      '<h1 class="detail-title mb-2">' +
      escapeHtml(movie.title) +
      "</h1>" +
      '<p class="detail-meta mb-4">' +
      '<span class="me-3"><i class="bi bi-bookmark me-1" aria-hidden="true"></i>' +
      escapeHtml(movie.category) +
      '</span><span><i class="bi bi-calendar3 me-1" aria-hidden="true"></i>' +
      movie.year +
      "</span></p>" +
      '<p class="lead text-secondary fs-6 lh-lg mb-4">' +
      escapeHtml(movie.description) +
      "</p>" +
      '<div class="d-flex flex-wrap gap-2">' +
      '<button type="button" class="btn btn-accent" id="detail-trailer"><i class="bi bi-play-circle me-2" aria-hidden="true"></i>Watch trailer</button>' +
      '<a href="movies.html" class="btn btn-outline-cinema"><i class="bi bi-collection me-2" aria-hidden="true"></i>More films</a></div></div></div></div>';

    var btn = document.getElementById("detail-trailer");
    if (btn) {
      btn.addEventListener("click", function () {
        ensureTrailerModal();
        openTrailerModal(movie.trailer);
      });
    }
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function initLoginForm() {
    var form = document.getElementById("login-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = form.querySelector('[name="email"]');
      var password = form.querySelector('[name="password"]');
      var ok = true;

      if (!validateEmail(email.value.trim())) {
        email.setCustomValidity("Enter a valid email.");
        ok = false;
      } else email.setCustomValidity("");

      if (password.value.length < 6) {
        password.setCustomValidity("At least 6 characters.");
        ok = false;
      } else password.setCustomValidity("");

      if (!ok) {
        form.reportValidity();
        return;
      }
      form.classList.add("was-validated");
      alert("Demo only: credentials are not sent anywhere.");
    });
  }

  function initRegisterPlanBanner() {
    var host = document.getElementById("register-plan-banner");
    if (!host) return;
    var plan = (getQueryParam("plan") || "").toLowerCase();
    var labels = { basic: "Basic", standard: "Standard", premium: "Premium" };
    var label = labels[plan];
    if (!label) return;
    host.classList.remove("d-none");
    host.innerHTML =
      '<div class="toolbar-cinema py-2 px-3 mb-0 small text-center text-md-start">' +
      '<i class="bi bi-tag-fill me-2 text-secondary" aria-hidden="true"></i>' +
      "Selected plan: <strong>" +
      escapeHtml(label) +
      "</strong> — payment (MTN MoMo, Airtel Money, PayPal) is not connected in this demo." +
      "</div>";
  }

  function initRegisterForm() {
    var form = document.getElementById("register-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var pass = form.querySelector('[name="password"]');
      var pass2 = form.querySelector('[name="password2"]');
      var ok = true;

      if (name.value.trim().length < 2) {
        name.setCustomValidity("Enter your name.");
        ok = false;
      } else name.setCustomValidity("");

      if (!validateEmail(email.value.trim())) {
        email.setCustomValidity("Enter a valid email.");
        ok = false;
      } else email.setCustomValidity("");

      if (pass.value.length < 8) {
        pass.setCustomValidity("Use at least 8 characters.");
        ok = false;
      } else pass.setCustomValidity("");

      if (pass.value !== pass2.value) {
        pass2.setCustomValidity("Passwords must match.");
        ok = false;
      } else pass2.setCustomValidity("");

      if (!ok) {
        form.reportValidity();
        return;
      }
      form.classList.add("was-validated");
      alert("Demo only: no account is created.");
    });
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = form.querySelector('[name="email"]');
      var message = form.querySelector('[name="message"]');
      var ok = true;

      if (!validateEmail(email.value.trim())) {
        email.setCustomValidity("Enter a valid email.");
        ok = false;
      } else email.setCustomValidity("");

      if (message.value.trim().length < 10) {
        message.setCustomValidity("Please write at least 10 characters.");
        ok = false;
      } else message.setCustomValidity("");

      if (!ok) {
        form.reportValidity();
        return;
      }
      form.classList.add("was-validated");
      alert("Demo only: message not sent.");
    });
  }

  function currentPageFile() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    return path;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    var file = currentPageFile();

    injectNavbar(file);
    injectFooter();
    initNavbarExtras();

    if (page === "home") initHome();
    if (page === "movies") initMovies();
    if (page === "detail") initMovieDetail();
    if (page === "login") initLoginForm();
    if (page === "register") {
      initRegisterPlanBanner();
      initRegisterForm();
    }
    if (page === "contact") initContactForm();
  });
})();
