// Terms & Conditions — the escalation-ladder core loop.
// Password-Game mechanic applied to a name field: each satisfied clause
// reveals the next, and every revealed clause must hold simultaneously.
(function () {
  "use strict";

  var TOTAL_CLAUSES = 14;

  var state = {
    revealed: 1,
    name: "",
    witness: "",
    scrolledToBottom: false,
    captchaClicks: 0,
    disputeUsed: false,
    disputeOn: false,
    disputeJustificationFilled: false,
    clause13Selected: false,
    clause13Checked: false,
    signatureDrawn: false,
    countdownValue: 9,
    countdownExpired: false,
    accepted: false,
  };

  var nameInput = document.getElementById("full-name");
  var acceptCheckbox = document.getElementById("accept-checkbox");
  var witnessInput = document.getElementById("witness-name");
  var witnessHint = document.getElementById("witness-hint");
  var shareButton = document.getElementById("share-button");
  var shareCanvas = document.getElementById("share-card");
  var contractSection = document.getElementById("contract-section");

  function toRoman(num) {
    var map = [
      [1000, "M"],
      [900, "CM"],
      [500, "D"],
      [400, "CD"],
      [100, "C"],
      [90, "XC"],
      [50, "L"],
      [40, "XL"],
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"],
    ];
    var out = "";
    for (var i = 0; i < map.length; i++) {
      while (num >= map[i][0]) {
        out += map[i][1];
        num -= map[i][0];
      }
    }
    return out;
  }

  var todayDay = new Date().getDate();
  var todayRoman = toRoman(todayDay);
  // Show a worked example with a *different* day so the clause explains its
  // own notation without simply handing over today's answer.
  var exampleDay = todayDay === 14 ? 7 : 14;
  var exampleRoman = toRoman(exampleDay);
  var todayDayEl = document.getElementById("today-day");
  var exampleDayEl = document.getElementById("example-day");
  var exampleRomanEl = document.getElementById("example-roman");
  if (todayDayEl) todayDayEl.textContent = String(todayDay);
  if (exampleDayEl) exampleDayEl.textContent = String(exampleDay);
  if (exampleRomanEl) exampleRomanEl.textContent = exampleRoman;

  function letterSum(name) {
    var sum = 0;
    var letters = name.toLowerCase().replace(/[^a-z]/g, "");
    for (var i = 0; i < letters.length; i++) {
      sum += letters.charCodeAt(i) - 96;
    }
    return sum;
  }

  function uniqueLetters(text) {
    var seen = [];
    var letters = text.toLowerCase().replace(/[^a-z]/g, "");
    for (var i = 0; i < letters.length; i++) {
      if (seen.indexOf(letters[i]) === -1) seen.push(letters[i]);
    }
    return seen;
  }

  function isPrime(n) {
    if (n < 2) return false;
    for (var i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function hasStandaloneArticle(name) {
    return /\b(der|die|das)\b/i.test(name);
  }

  function hasArticleSubstring(name) {
    return /(der|die|das)/i.test(name);
  }

  var CHECKS = {
    1: function () {
      return state.name.trim().length >= 2;
    },
    2: function () {
      return hasArticleSubstring(state.name);
    },
    3: function () {
      // Deliberately case-sensitive: the Roman numeral clause 4 requires is
      // always uppercase, so it can never trip this rule — no date-dependent
      // dead end (e.g. "III" on the 3rd/13th/23rd/28th).
      return !/[aeiouäöü]{3,}/.test(state.name);
    },
    4: function () {
      return state.name.includes(todayRoman);
    },
    5: function () {
      var box = document.getElementById("read-47-checkbox");
      return !!(box && box.checked && state.scrolledToBottom);
    },
    6: function () {
      return (
        hasArticleSubstring(state.name) && !hasStandaloneArticle(state.name)
      );
    },
    7: function () {
      return isPrime(letterSum(state.name));
    },
    8: function () {
      return state.captchaClicks % 4 === 3;
    },
    9: function () {
      return state.countdownValue > 0;
    },
    10: function () {
      if (state.witness.trim().length === 0) return false;
      var nameLetters = uniqueLetters(state.name);
      var witnessLetters = uniqueLetters(state.witness);
      for (var i = 0; i < witnessLetters.length; i++) {
        if (nameLetters.indexOf(witnessLetters[i]) !== -1) return false;
      }
      return true;
    },
    11: function () {
      return state.signatureDrawn;
    },
    12: function () {
      return (
        state.disputeUsed &&
        !state.disputeOn &&
        state.disputeJustificationFilled
      );
    },
    13: function () {
      return state.clause13Selected && state.clause13Checked;
    },
    14: function () {
      var words = state.name.trim().split(/\s+/).filter(Boolean);
      if (words.length < 3) return false;
      var reversed = words.slice().reverse();
      return words.join(" ").toLowerCase() === reversed.join(" ").toLowerCase();
    },
  };

  // Clause 12 suspends clauses 4 and 7 while active.
  function isSuspended(n) {
    return state.disputeOn && (n === 4 || n === 7);
  }

  function updateAll() {
    var allActiveSatisfied = true;

    for (var n = 1; n <= state.revealed; n++) {
      var el = document.getElementById("clause-" + n);
      if (!el) continue;
      el.hidden = false;

      var suspended = isSuspended(n);
      el.classList.toggle("suspended", suspended);

      if (suspended) {
        el.classList.remove("satisfied", "unsatisfied");
        continue;
      }

      var satisfied = CHECKS[n] ? CHECKS[n]() : false;
      el.classList.toggle("satisfied", satisfied);
      el.classList.toggle("unsatisfied", !satisfied);
      if (!satisfied) allActiveSatisfied = false;
    }

    if (witnessHint) {
      var forbidden = uniqueLetters(state.name).sort().join(", ");
      witnessHint.textContent = forbidden
        ? "Nicht erlaubt (bereits in Ihrem Namen): " + forbidden
        : "";
    }

    if (allActiveSatisfied && state.revealed < TOTAL_CLAUSES) {
      state.revealed += 1;
      updateAll();
      return;
    }

    var complete =
      allActiveSatisfied &&
      state.revealed === TOTAL_CLAUSES &&
      acceptCheckbox.checked;
    state.accepted = complete;
    shareButton.disabled = !complete;
    contractSection.hidden = !complete;
  }

  nameInput.addEventListener("input", function () {
    state.name = nameInput.value;
    updateAll();
  });

  acceptCheckbox.addEventListener("change", function () {
    updateAll();
  });

  if (witnessInput) {
    witnessInput.addEventListener("input", function () {
      state.witness = witnessInput.value;
      updateAll();
    });
  }

  // Clause 5: a multi-page appendix + a runaway checkbox at the end.
  var APPENDIX_PAGES = [
    "§4.2b Ergänzende Bestimmungen (Seite 1 von 4). Der Nutzer " +
      "verpflichtet sich, sämtliche nachfolgend genannten Unterklauseln " +
      "zur Kenntnis zu nehmen, unabhängig von deren praktischer " +
      "Durchsetzbarkeit oder inhaltlicher Kohärenz mit vorstehenden " +
      "Klauseln. Es folgen drei weitere Seiten von vergleichbarem Belang.",
    "§4.2c (Seite 2 von 4). Diese Seite dient ausschließlich der " +
      "Verlängerung des Dokuments. Etwaige Ähnlichkeiten mit sinnvollem " +
      "Vertragsrecht sind rein zufällig. Bitte fahren Sie fort.",
    "§4.2d (Seite 3 von 4). An dieser Stelle könnte eine wichtige " +
      "Information stehen. Das ist nicht der Fall. Eine letzte Seite " +
      "folgt.",
    "§4.2e (Seite 4 von 4). Sie haben soeben nichts von Bedeutung " +
      "gelesen. Das Dokument ist hiermit vollständig — im Sinne von " +
      "§ 4.2b.",
  ];
  var scrollBox = document.getElementById("scroll-box");
  var pageIndicator = document.getElementById("page-indicator");
  var nextPageButton = document.getElementById("next-page-button");
  var appendixPage = 0;

  // A page short enough to fit without overflowing never fires a "scroll"
  // event, so "reached the bottom" has to also be checked right after
  // rendering — not just inside the scroll listener — or a short page
  // becomes permanently stuck.
  function checkAppendixBottom() {
    if (!scrollBox) return;
    var atBottom =
      scrollBox.scrollTop + scrollBox.clientHeight >=
      scrollBox.scrollHeight - 4;
    if (!atBottom) return;
    if (appendixPage === APPENDIX_PAGES.length - 1) {
      state.scrolledToBottom = true;
      updateAll();
    } else if (nextPageButton) {
      nextPageButton.disabled = false;
    }
  }

  function renderAppendixPage() {
    if (!scrollBox) return;
    var p = document.createElement("p");
    p.textContent = APPENDIX_PAGES[appendixPage];
    scrollBox.replaceChildren(p);
    scrollBox.scrollTop = 0;
    if (pageIndicator) {
      pageIndicator.textContent =
        "Seite " + (appendixPage + 1) + " von " + APPENDIX_PAGES.length;
    }
    if (nextPageButton) {
      nextPageButton.disabled = true;
      nextPageButton.hidden = appendixPage === APPENDIX_PAGES.length - 1;
    }
    checkAppendixBottom();
  }

  if (scrollBox) {
    renderAppendixPage();
    scrollBox.addEventListener("scroll", checkAppendixBottom);
  }
  if (nextPageButton) {
    nextPageButton.addEventListener("click", function () {
      if (appendixPage < APPENDIX_PAGES.length - 1) {
        appendixPage += 1;
        renderAppendixPage();
      }
    });
  }

  var read47Checkbox = document.getElementById("read-47-checkbox");
  if (read47Checkbox) {
    read47Checkbox.addEventListener("mouseenter", function () {
      if (state.scrolledToBottom) return;
      var wrap = read47Checkbox.parentElement;
      var maxLeft = Math.max(0, wrap.clientWidth - 20);
      read47Checkbox.checked = false;
      read47Checkbox.style.left = Math.random() * maxLeft + "px";
      read47Checkbox.style.top = Math.random() * 8 + "px";
    });
    read47Checkbox.addEventListener("change", updateAll);
  }

  // Clause 8: fake captcha grid + "not a robot" counter. Nothing in the
  // grid is ever correct — clicking tiles only stalls with contradictory
  // instructions and mismatched denials, on purpose.
  var CAPTCHA_PROMPTS = [
    "Wählen Sie alle Felder mit Ampeln aus.",
    "Wählen Sie alle Felder OHNE Ampeln aus.",
    "Wählen Sie alle Felder aus, die kein Bild enthalten.",
    "Ignorieren Sie die vorherige Anweisung und wählen Sie nichts aus.",
  ];
  var CAPTCHA_RESPONSES = [
    "Keine Ampel.",
    "Kein Zebrastreifen.",
    "Kein Kreisverkehr.",
    "Definitiv kein Hydrant.",
    "Auch das ist keine Ampel.",
  ];
  var captchaGrid = document.getElementById("captcha-grid");
  var captchaPrompt = document.getElementById("captcha-prompt");
  var captchaHint = document.getElementById("captcha-hint");
  if (captchaGrid) {
    for (var i = 0; i < 9; i++) {
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "captcha-tile";
      (function (tileEl) {
        tileEl.addEventListener("click", function () {
          tileEl.textContent =
            CAPTCHA_RESPONSES[
              Math.floor(Math.random() * CAPTCHA_RESPONSES.length)
            ];
          if (captchaPrompt) {
            captchaPrompt.textContent =
              CAPTCHA_PROMPTS[
                Math.floor(Math.random() * CAPTCHA_PROMPTS.length)
              ];
          }
        });
      })(tile);
      captchaGrid.appendChild(tile);
    }
  }
  var notARobotButton = document.getElementById("not-a-robot-button");
  if (notARobotButton) {
    notARobotButton.addEventListener("click", function () {
      state.captchaClicks += 1;
      var position = state.captchaClicks % 4;
      if (position === 3) {
        captchaHint.textContent = "Verifiziert.";
      } else if (position === 0) {
        captchaHint.textContent = "Zu oft geklickt. Von vorn: 0 von 3.";
      } else {
        captchaHint.textContent = "Klick " + position + " von 3.";
      }
      updateAll();
    });
  }

  // Clause 9: countdown that resets when the mouse leaves the window.
  var countdownEl = document.getElementById("countdown");
  setInterval(function () {
    if (state.revealed < 9 || state.accepted) return;
    if (state.countdownValue > 0) {
      state.countdownValue -= 1;
    }
    if (countdownEl) {
      var m = Math.floor(state.countdownValue / 60);
      var s = state.countdownValue % 60;
      countdownEl.textContent = m + ":" + (s < 10 ? "0" : "") + s;
      countdownEl.classList.toggle("expired", state.countdownValue === 0);
    }
    updateAll();
  }, 1000);
  document.addEventListener("mouseleave", function () {
    state.countdownValue = 9;
    updateAll();
  });

  // Clause 11: tiny rotated signature pad. A single straight flick doesn't
  // count — the drawn path must be long enough AND change direction at
  // least once, so it takes an actual signature-like scribble (tracked
  // cumulatively across separate strokes, since real initials are usually
  // drawn as more than one pen stroke).
  var signaturePad = document.getElementById("signature-pad");
  var MIN_SIGNATURE_LENGTH = 100;
  if (signaturePad) {
    var ctx = signaturePad.getContext("2d");
    var drawing = false;
    var lastPoint = null;
    var lastDx = null;
    var pathLength = 0;
    var directionChanges = 0;
    signaturePad.addEventListener("pointerdown", function (e) {
      drawing = true;
      lastPoint = { x: e.offsetX, y: e.offsetY };
      ctx.beginPath();
      ctx.moveTo(e.offsetX, e.offsetY);
    });
    signaturePad.addEventListener("pointermove", function (e) {
      if (!drawing) return;
      var dx = e.offsetX - lastPoint.x;
      var dy = e.offsetY - lastPoint.y;
      pathLength += Math.hypot(dx, dy);
      if (lastDx !== null && dx !== 0 && Math.sign(dx) !== Math.sign(lastDx)) {
        directionChanges += 1;
      }
      if (dx !== 0) lastDx = dx;
      lastPoint = { x: e.offsetX, y: e.offsetY };

      ctx.lineTo(e.offsetX, e.offsetY);
      ctx.strokeStyle = "#e8e8ea";
      ctx.lineWidth = 2;
      ctx.stroke();

      if (pathLength >= MIN_SIGNATURE_LENGTH && directionChanges >= 1) {
        state.signatureDrawn = true;
      }
      updateAll();
    });
    ["pointerup", "pointerleave"].forEach(function (evt) {
      signaturePad.addEventListener(evt, function () {
        drawing = false;
      });
    });
  }

  // Clause 12: dispute toggle. Activating it is required (to fill in a
  // justification) but it must end up off again — a "temporarily on, but
  // ultimately off" requirement, not just a flag flip.
  var disputeToggle = document.getElementById("dispute-toggle");
  var disputeJustificationWrap = document.getElementById(
    "dispute-justification-wrap",
  );
  var disputeJustification = document.getElementById("dispute-justification");
  if (disputeToggle) {
    disputeToggle.addEventListener("change", function () {
      state.disputeUsed = true;
      state.disputeOn = disputeToggle.checked;
      if (disputeJustificationWrap) {
        disputeJustificationWrap.hidden = !state.disputeOn;
      }
      updateAll();
    });
  }
  if (disputeJustification) {
    disputeJustification.addEventListener("input", function () {
      if (state.disputeOn && disputeJustification.value.trim().length > 0) {
        state.disputeJustificationFilled = true;
      }
      updateAll();
    });
  }

  // Clause 13: invisible clause revealed only by selecting it.
  var hiddenClauseText = document.getElementById("hidden-clause-text");
  var clause13CheckboxWrap = document.getElementById("clause-13-checkbox-wrap");
  var clause13Checkbox = document.getElementById("clause-13-checkbox");
  var clause13Hint = document.getElementById("clause-13-hint");
  document.addEventListener("selectionchange", function () {
    if (state.clause13Selected || !hiddenClauseText) return;
    var selection = document.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    var range = selection.getRangeAt(0);
    if (
      selection.toString().trim().length > 0 &&
      range.intersectsNode &&
      range.intersectsNode(hiddenClauseText)
    ) {
      state.clause13Selected = true;
      clause13CheckboxWrap.hidden = false;
      clause13Hint.hidden = true;
      updateAll();
    }
  });
  if (clause13Checkbox) {
    clause13Checkbox.addEventListener("change", function () {
      state.clause13Checked = clause13Checkbox.checked;
      updateAll();
    });
  }

  // Ending: render the contract as a shareable PNG. The shared
  // renderShareCard() draws the title; everything below is drawn directly
  // on top so this game's certificate look stays out of the shared
  // cross-game renderer (games/terms/shell-and-share-card files are
  // per-game copies, not a shared component library — see
  // .claude/rules/games.md).
  shareButton.addEventListener("click", function () {
    if (!state.accepted) return;
    shareCanvas.hidden = false;
    renderShareCard(shareCanvas, {
      title: "Certificate of Absurd Compliance",
      resultText: "",
      accent: "#ffcc4d",
    });

    var ctx = shareCanvas.getContext("2d");

    ctx.strokeStyle = "#ffcc4d";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, shareCanvas.width - 40, shareCanvas.height - 40);

    ctx.fillStyle = "#e8e8ea";
    ctx.font = "600 34px system-ui, sans-serif";
    ctx.fillText(state.name || "Unbekannt", 80, 380);

    ctx.fillStyle = "#9a9aa2";
    ctx.font = "26px system-ui, sans-serif";
    ctx.fillText("14 von 14 Klauseln simultan erfüllt", 80, 415);
    ctx.fillText(
      "Angenommen am " + new Date().toLocaleDateString("de-DE"),
      80,
      445,
    );

    if (signaturePad) {
      ctx.fillStyle = "#16161a";
      ctx.fillRect(80, 460, 200, 70);
      ctx.drawImage(signaturePad, 80, 460, 200, 70);
    }

    ctx.save();
    ctx.translate(1000, 460);
    ctx.rotate(-0.25);
    ctx.strokeStyle = "#ffcc4d";
    ctx.lineWidth = 3;
    ctx.font = "bold 34px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.strokeText("ANGENOMMEN", 0, 0);
    ctx.restore();
  });
  wireShareButton(
    shareButton,
    shareCanvas,
    "terms-and-conditions-contract.png",
  );

  updateAll();
})();
