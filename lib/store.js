let initialized = false;
export function startStore() {
  if (initialized) return;
  initialized = true;

  (() => {
    const bar = document.querySelector("body>nav"),
      menu = document.getElementById("menu24"),
      mobile = matchMedia("(max-width:850px)");
    const position = () =>
      Math.max(
        0,
        Math.min(scrollY, document.documentElement.scrollHeight - innerHeight),
      );
    let anchor = position();
    function reveal() {
      anchor = position();
      bar.classList.remove("hide25");
    }
    function track() {
      if (!mobile.matches) return;
      const y = position();
      if (
        y <= bar.offsetHeight ||
        !menu.hidden ||
        bar.querySelector(":focus-visible")
      ) {
        reveal();
        return;
      }
      if (bar.classList.contains("hide25")) {
        anchor = Math.max(anchor, y);
        if (anchor - y >= 10) reveal();
      } else {
        anchor = Math.min(anchor, y);
        if (y - anchor >= 18) {
          bar.classList.add("hide25");
          anchor = y;
        }
      }
    }
    window.addEventListener("scroll", track, { passive: true });
    mobile.addEventListener("change", reveal);
    bar.addEventListener("focusin", reveal);
  })();

  (() => {
    let t = document.getElementById("toggle24"),
      m = document.getElementById("menu24");
    function show(on) {
      m.hidden = !on;
      t.setAttribute("aria-expanded", String(on));
      t.querySelector("path").setAttribute(
        "d",
        on ? "M4 4L20 20M4 20L20 4" : "M2 5h20M2 12h20M2 19h14",
      );
    }
    document.addEventListener("click", (e) =>
      show(t.contains(e.target) && m.hidden),
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !m.hidden) {
        show(false);
        t.focus();
      }
    });
    document.addEventListener("focusin", (e) => {
      if (!m.hidden && !m.contains(e.target) && !t.contains(e.target))
        show(false);
    });
  })();

  const main = document.getElementById("heroimg"),
    shots = [
      main.src,
      document.getElementById("packshot9").src,
      document.getElementById("detail").src,
    ],
    alts = [main.alt, "זוג הרפידות ואריזת המותג", "תחתית רפידת SHIFT 01"];
  let index = 0;

  const track = document.querySelector(".track10"),
    mini = document.querySelector("#mini10");
  document.querySelector("#case10").src = shots[1];
  const movie = document.querySelector("#galleryFilm");
  function bindLoop22(clip) {
    let visible = false,
      pausedByUser = false;
    clip.loop = true;
    clip.muted = true;
    function syncLoop() {
      if (visible && !pausedByUser && !document.hidden)
        clip.play().catch(() => {});
      else clip.pause();
    }
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
        syncLoop();
      },
      { threshold: [0, 0.15] },
    ).observe(clip);
    document.addEventListener("visibilitychange", syncLoop);
    clip.onclick = () => {
      pausedByUser = !clip.paused;
      syncLoop();
    };
  }

  movie.autoplay = false;
  movie.loop = false;
  movie.muted = true;
  movie.pause();
  const frames31 = Array.from(track.children),
    filmIndex = frames31.indexOf(movie.parentElement);
  track.insertAdjacentHTML("afterend", '<div id="rail31"><i></i></div>');
  const rail31 = document.querySelector("#rail31 i"),
    reduce31 = matchMedia("(prefers-reduced-motion:reduce)");
  let hold31 = reduce31.matches,
    seen31 = false,
    timer31,
    progress31,
    drag31;
  function sync31() {
    clearTimeout(timer31);
    progress31?.cancel();
    rail31.style.transform = "scaleX(0)";
    const run = seen31 && !hold31 && !document.hidden;

    if (index === filmIndex && run) {
      if (movie.ended) {
        slide(1);
        return;
      }
      movie.play().catch((e) => {
        if (e.name === "NotAllowedError" && index === filmIndex) {
          hold31 = true;
          sync31();
        }
      });
    } else movie.pause();
    if (!run || index === filmIndex || drag31) return;
    if (!reduce31.matches)
      progress31 = rail31.animate(
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: 7000, fill: "forwards" },
      );
    timer31 = setTimeout(() => slide(1), 7000);
  }
  function jump10(i) {
    const old = index,
      dir = Math.sign(i - old);
    index = (i + frames31.length) % frames31.length;
    frames31.forEach((f, j) => {
      f.getAnimations().forEach((a) => a.cancel());
      f.setAttribute("aria-hidden", String(j !== index));
      mini.children[j].setAttribute("aria-pressed", String(j === index));
    });
    if (index !== old) {
      if (index === filmIndex) movie.currentTime = 0;
      if (!reduce31.matches) {
        const timing = { duration: 480, easing: "cubic-bezier(.22,.72,.2,1)" };
        frames31[old].animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: "translateX(" + -dir * 18 + "%)" },
          ],
          timing,
        );
        frames31[index].animate(
          [
            { opacity: 0, transform: "translateX(" + dir * 22 + "%)" },
            { opacity: 1, transform: "none" },
          ],
          timing,
        );
      }
    }
    sync31();
  }
  function slide(k) {
    jump10(index + k);
  }
  frames31.forEach((im, i) => {
    const key = document.createElement("button"),
      img = new Image();
    img.src = i === filmIndex ? movie.poster : im.src;
    if (i === filmIndex) key.className = "movieKey";
    img.alt = "";
    key.append(img);
    key.setAttribute(
      "aria-label",
      i === filmIndex ? "סרטון פירוק בתלת ממד" : im.alt,
    );
    key.onclick = () => {
      if (i === filmIndex) hold31 = false;
      jump10(i);
    };
    mini.append(key);
  });

  movie.addEventListener("ended", () => {
    if (index === filmIndex && seen31 && !hold31 && !document.hidden) slide(1);
  });
  movie.addEventListener("timeupdate", () => {
    if (index === filmIndex && movie.duration && !reduce31.matches)
      rail31.style.transform =
        "scaleX(" + movie.currentTime / movie.duration + ")";
  });
  track.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      slide(e.key === "ArrowRight" ? 1 : -1);
    }
  };
  track.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    drag31 = { x: e.clientX, y: e.clientY, id: e.pointerId };
    track.setPointerCapture(e.pointerId);
    clearTimeout(timer31);
    progress31?.pause();
  };
  function release31(e) {
    if (!drag31 || e.pointerId !== drag31.id) return;
    const x = e.clientX - drag31.x,
      y = e.clientY - drag31.y;
    drag31 = null;
    if (
      e.type === "pointerup" &&
      Math.abs(x) > 35 &&
      Math.abs(x) > 1.25 * Math.abs(y)
    ) {
      slide(-Math.sign(x));
      return;
    }
    if (index === filmIndex && e.type === "pointerup" && Math.hypot(x, y) < 9)
      hold31 = !hold31;
    sync31();
  }
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) =>
    track.addEventListener(ev, release31),
  );
  document.addEventListener("visibilitychange", sync31);
  reduce31.addEventListener("change", () => {
    hold31 = reduce31.matches;
    sync31();
  });
  new IntersectionObserver(
    ([entry]) => {
      seen31 = entry.intersectionRatio >= 0.32;
      sync31();
    },
    { threshold: [0, 0.32] },
  ).observe(track);
  jump10(0);
  function point(i) {
    document
      .querySelectorAll(".zones44 .spot")
      .forEach((el, j) => el.setAttribute("aria-pressed", String(i === j)));
    document
      .querySelectorAll(".row44")
      .forEach((el, j) => el.classList.toggle("lit44", i === j));
    const row = document.getElementById("row44" + i),
      r = row.getBoundingClientRect();
    if (r.bottom > innerHeight - 100 || r.top < 62)
      row.scrollIntoView({
        block: "center",
        behavior: reduce31.matches ? "instant" : "smooth",
      });
  }

  const $ = (q) => document.querySelector(q),
    dlg = $("#modal"),
    sizes = [
      ["XS", "35–37", 235],
      ["S", "38–40", 250],
      ["M", "41–43", 265],
      ["L", "44–46", 280],
      ["XL", "47–49", 295],
    ],
    bag = {};
  let picked = -1;
  function popup(t, h) {
    $("#title").innerText = t;
    $("#inside").innerHTML = h;
    if (!dlg.open) dlg.showModal();
  }
  function guide() {
    popup(
      "מדריך מידות",
      '<p>הוציאו רפידה קיימת ומדדו במילימטרים מהעקב ועד הקצה הארוך ביותר. השוו לאורך בטבלה.</p><svg viewBox="0 0 360 100" aria-label="מדידה מקצה העקב עד קצה האצבעות" role="img"><path d="M14 39C14 5 65 7 119 16C197 30 240 -8 310 6C365 17 354 66 298 70C220 76 179 45 118 57C64 65 14 77 14 39Z" fill="#161616"/><ellipse cx="54" cy="38" rx="26" ry="18" fill="#e6fa19"/><path d="M267 18Q315 12 310 35T270 56Q246 52 250 36T267 18Z" fill="#e6fa19"/><path d="M14 54V97M346 50V97M14 88H346M24 81L14 88L24 95M336 81L346 88L336 95" fill="none" stroke="#111" stroke-width="1.7"/></svg><label for="mm">אורך הרפידה שלך במ״מ</label><input id="mm" type="number" step="1" min="1" max="999" inputmode="numeric" placeholder="260" oninput="compareMM()"><div id="diff" aria-live="polite"></div><table><tr><th>מידה</th><th>אירופה</th><th>אורך במ״מ</th></tr>' +
        sizes
          .map(
            ([s, e, l]) =>
              "<tr><td>" +
              s +
              '</td><td><bdi dir="ltr">' +
              e +
              "</bdi></td><td>" +
              l +
              "</td></tr>",
          )
          .join("") +
        '</table><p>נתוני הספק לפני גזירה. עובי הרפידה עדיין לא נמדד.</p><button class="cta" onclick="dlg.close();document.getElementById(&quot;pair&quot;).scrollIntoView()">לבחירת מידה ←</button>',
    );
  }
  let fitPick34 = -1;
  let qty = 1,
    mixed = false,
    choices = [-1, -1, -1];
  const mode11 = $("#mode11"),
    shared = $("#shared11"),
    separate = $("#separate11");
  function choose(q) {
    qty = q;
    document
      .querySelectorAll(".offers button")
      .forEach((b, i) => b.setAttribute("aria-pressed", (i % 3) + 1 === q));
    sync();
  }
  const picker47 = document.querySelector("#picker47");
  let target48 = null,
    last48 = 0;
  let top55 = false;
  function pick47(j) {
    if (document.activeElement.closest("#pairTop,#pair"))
      top55 = !!document.activeElement.closest("#pairTop");
    document.getElementById("help48").onclick = () => {
      picker47.close();
      openFit32(0, j);
    };
    const cur = j < 0 ? picked : choices[j];
    document.querySelector("#who47").innerHTML =
      j < 0
        ? "איזו מידה <span>לבחור?</span>"
        : "מידה <span>לזוג " + (j + 1) + "</span>";
    const list = picker47.querySelector(".list47");
    list.replaceChildren();
    sizes.forEach(([sz, eu, l], i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", i === cur);
      b.innerHTML =
        '<i></i><b dir="ltr">' + eu + "</b><span>" + l / 10 + " ס״מ</span>";
      b.onclick = () => {
        if (j <= 0) picked = i;
        choices[Math.max(j, 0)] = i;
        picker47.close();
        sync();
      };
      list.append(b);
    });
    picker47.showModal();
  }
  picker47.onclick = (e) => {
    if (e.target === picker47) picker47.close();
  };
  for (const suffix of ["", "Top"])
    for (let j = -1; j < 3; j++) {
      let b = document.createElement("button");
      b.type = "button";
      b.className = "open47";
      b.setAttribute("aria-haspopup", "dialog");
      b.onclick = () => {
        top55 = suffix === "Top";
        pick47(j);
      };
      document
        .getElementById((j < 0 ? "shared11" : "separate11") + suffix)
        .append(b);
    }
  function label47(b, i, j) {
    b.classList.toggle("chosen47", i >= 0);
    b.innerHTML =
      (j >= 0 ? "<strong>זוג " + (j + 1) + "</strong>" : "") +
      (i < 0
        ? "<span>בחירת מידת נעל (EU)</span>"
        : '<bdi dir="ltr">EU ' +
          sizes[i][1] +
          "</bdi><small>" +
          sizes[i][2] / 10 +
          " ס״מ</small>") +
      "<i></i>";
  }
  function active11() {
    return mixed && qty > 1 ? choices.slice(0, qty) : Array(qty).fill(picked);
  }
  function switch11(m) {
    if (m && !mixed && choices[0] < 0) choices[0] = picked;
    if (!m && mixed && choices[0] >= 0) picked = choices[0];
    mixed = m;
    sync();
  }
  function sync() {
    sync55("");
    sync55("Top");
  }
  function sync55(suffix) {
    const get = (id) => document.getElementById(id + suffix),
      shared = get("shared11"),
      separate = get("separate11"),
      mode11 = get("mode11");
    let diff = mixed && qty > 1;
    mode11.hidden = qty === 1;
    Array.from(mode11.children).forEach((b, i) =>
      b.setAttribute("aria-pressed", i === Number(diff)),
    );
    shared.hidden = diff;
    separate.hidden = !diff;
    label47(shared.firstChild, picked, -1);
    Array.from(separate.children).forEach((r, i) => {
      r.hidden = i >= qty;
      label47(r, choices[i], i);
    });
    const note = get("fitNote34");
    note.hidden = fitPick34 < 0 || last48 >= (diff ? qty : 1);
    if (!note.hidden) {
      const [size, eu] = sizes[fitPick34],
        same = active11()[last48] === fitPick34;
      note.innerHTML =
        (same
          ? diff
            ? "סימנו לזוג " + (last48 + 1)
            : "סימנו עבורך"
          : "ההמלצה לפי האורך") +
        " <bdi>" +
        size +
        " · " +
        eu +
        '</bdi> <button type="button">לבחירת מידה</button>';
      const edit = note.querySelector("button");
      edit.setAttribute(
        "aria-label",
        same ? "שינוי המידה שנבחרה" : "חזרה למידה המומלצת",
      );
      edit.textContent = same ? "שינוי מידה" : "חזרה להמלצה";
      edit.onclick = () => {
        if (!same) {
          choices[last48] = fitPick34;
          if (!last48) picked = fitPick34;
          sync();
        } else {
          pick47(diff ? last48 : -1);
          return;
        }
        (diff ? separate : shared).scrollIntoView({ block: "center" });
      };
    }
    let arr = active11();
    get("hint").textContent = arr.every((i) => i < 0)
      ? "בחרו לפי מידת הנעל האירופית (EU)"
      : "האורך בס״מ מתייחס לרפידה לפני גזירה";
    get("add").disabled = arr.includes(-1);
    get("add").textContent = "הוספה לסל · " + [0, 179, 299, 399][qty] + " ₪";
  }
  function adjust(k, n) {
    bag[k] = Math.max(0, (bag[k] || 0) + n);
    cart();
  }
  const drawer53 = document.querySelector("#cart53");
  function close53(go = false) {
    if (drawer53.classList.contains("closing53")) return;
    const done = () => {
      drawer53.close();
      drawer53.classList.remove("closing53");
      if (go) document.querySelector("#pairTop").scrollIntoView();
    };
    drawer53.classList.add("closing53");
    const anim = drawer53
      .getAnimations()
      .find((a) => a.animationName === "leave53");
    if (anim) anim.finished.then(done, done);
    else done();
  }
  drawer53.oncancel = (e) => {
    e.preventDefault();
    close53();
  };
  drawer53.onclick = (e) => {
    if (
      e.clientX < drawer53.getBoundingClientRect().left &&
      e.target === drawer53
    )
      return close53();
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.key != null) {
      adjust(b.dataset.key, Number(b.dataset.delta));
      return;
    }
    close53(b.hasAttribute("data-shop"));
  };
  function render53(n, saving) {
    const main = drawer53.querySelector(".body53"),
      foot = drawer53.querySelector(".foot53"),
      active = document.activeElement.id;
    const pair =
      '<svg class="pair53" aria-hidden="true" viewBox="0 0 260 240"><use href="#unit7" transform="translate(88 126) rotate(-89) scale(.455 .455) translate(-250 -140)"/><use href="#unit7" transform="translate(170 119) rotate(-61) scale(.455 -.455) translate(-250 -140)"/></svg>';
    drawer53.querySelector("output").textContent = n;
    main.innerHTML = n
      ? Object.keys(bag)
          .filter((k) => bag[k])
          .map((k) => {
            const range = sizes[k][1];
            const edit = (d, txt, kind, label) =>
              '<button id="bag' +
              k +
              kind +
              '" class="' +
              kind +
              '" data-key="' +
              k +
              '" data-delta="' +
              d +
              '" aria-label="' +
              label +
              " במידה " +
              range +
              '">' +
              txt +
              "</button>";
            return (
              '<div class="item53"><div class="pic53">' +
              pair +
              '</div><div><div class="line53"><b dir="ltr">SHIFT 01</b><span>' +
              179 * bag[k] +
              ' ₪</span></div><div class="size53">מידה <bdi dir="ltr">EU ' +
              range +
              '</bdi></div><div class="edit53"><div class="step53">' +
              edit(-1, "−", "minus53", "הפחתת זוג") +
              "<span>" +
              bag[k] +
              "</span>" +
              edit(1, "+", "plus53", "הוספת זוג") +
              "</div>" +
              edit(-bag[k], "הסרה", "remove53", "הסרת כל הזוגות") +
              "</div></div></div>"
            );
          })
          .join("") +
        '<div class="deal53">' +
        (n === 1
          ? "שני זוגות ב־299 ₪ במקום 358 ₪"
          : n === 2
            ? "עוד זוג ב־100 ₪ לחבילה של שלושה"
            : "הנחת החבילה כבר בפנים") +
        "</div>"
      : '<div class="empty53">' +
        pair +
        "<strong>הסל שלך עדיין ריק</strong><span>מתחילים בבחירת חבילה ומידה לנעליים שלך.</span></div>";
    foot.innerHTML =
      (n
        ? '<div aria-live="polite">' +
          (saving
            ? '<div class="sum53"><span>מחיר לפני הנחה</span><span>' +
              179 * n +
              ' ₪</span></div><div class="sum53 saved53"><span>הנחת חבילה</span><bdi dir="ltr">−' +
              saving +
              " ₪</bdi></div>"
            : "") +
          '<div class="sum53 total53"><span>סך הכול</span><span>' +
          (179 * n - saving) +
          " ₪</span></div></div>"
        : "") +
      '<button class="back53" ' +
      (n ? "" : "data-shop") +
      ">" +
      (n ? "חזרה לחנות" : "לבחירת חבילה") +
      "<span>←</span></button>";
    if (!drawer53.open) {
      drawer53.showModal();
      main.scrollTop = 0;
    } else
      (
        document.getElementById(active) || drawer53.querySelector(".back53")
      ).focus({ preventScroll: true });
  }
  function cart() {
    let n = Object.values(bag).reduce((x, y) => x + y, 0),
      saving = Math.floor(n / 3) * 138 + (n % 3 === 2 ? 59 : 0);
    $("#count").innerText = n;
    if (drawer53.open || matchMedia("(max-width:850px)").matches)
      return render53(n, saving);
    popup(
      "הסל שלי",
      n
        ? Object.keys(bag)
            .filter((k) => bag[k])
            .map(
              (k) =>
                '<div class="row"><b dir="ltr">SHIFT 01 / ' +
                sizes[k][0] +
                '</b><button aria-label="הפחתה" onclick="adjust(' +
                k +
                ',-1)">−</button>' +
                bag[k] +
                '<button aria-label="הוספה" onclick="adjust(' +
                k +
                ',1)">＋</button></div>',
            )
            .join("") +
            "<hr>" +
            (saving ? "<p>חיסכון בחבילה " + saving + " ₪</p>" : "") +
            "<p>סך הכול <b>" +
            (179 * n - saving) +
            ' ₪</b></p><small>הנחת החבילה מחושבת אוטומטית בקנייה של שניים או שלושה זוגות.</small><button class="cta" onclick="dlg.close()">חזרה לחנות</button>'
        : '<p>הסל ריק כרגע.</p><a class="cta" onclick="dlg.close()" href="#pair">לבחירת מידה ←</a>',
    );
  }
  $("#addTop").onclick = $("#add").onclick = () => {
    let a = active11();
    if (a.includes(-1)) return;
    for (let i of a) bag[i] = (bag[i] || 0) + 1;
    cart();
  };
  choose(1);

  const fit32 = document.getElementById("fit32"),
    body32 = document.getElementById("fitBody");
  function openFit32(n = 0, j = null) {
    target48 = j;
    fit32.showModal();
    step32(n);
  }
  fit32.onclose = () => {
    body32.innerHTML = "";
    const j = target48;
    target48 = null;
    if (j !== null) pick47(j);
  };
  const fitSteps = [
    [
      "הרפידה יוצאת בקלות?",
      "פתחו את השרוכים ונסו להרים בעדינות את שפת הרפידה באזור העקב.",
      ["כן, היא יוצאת", 1],
      ["היא מחוברת לנעל", 2],
      ["איפה בדיוק מרימים?", 3],
    ],
    [
      "יש מקום להזיז את האצבעות?",
      "נעלו את הנעל עם הרפידה המקורית והגרביים הרגילים שלכם. נסו להזיז מעט את האצבעות כלפי מעלה.",
      ["כן, יש מקום", 4],
      ["מרגיש צפוף", 5],
      ["קשה לדעת", 6],
    ],
    [
      "נשמור את הזוג הזה כמו שהוא.",
      "את SHIFT 01 מכניסים במקום הרפידה המקורית. כששתיהן בנעל, נשאר פחות מקום לרגל. השאירו את הרפידה המחוברת במקומה ונסו נעלי הליכה או סניקרס עם רפידה שיוצאת בקלות.",
      ["מצאתי זוג עם רפידה נשלפת", 1],
      ["איך בודקים זוג אחר?", 0],
    ],
    [
      "מתחילים מאחור",
      "החליקו אצבע בין דופן הנעל לרפידה, ממש מאחורי העקב. אם הקצה מתרומם בקלות, אפשר לשלוף. אם הוא נשאר צמוד, אל תמשכו בכוח.",
      ["הצלחתי להרים", 1],
      ["היא נשארת במקום", 2],
    ],
    [
      "מה אורך הרפידה שלך?",
      "הניחו את הרפידה שהוצאתם על משטח ישר. יישרו את העקב עם האפס ומדדו בקו ישר עד הקצה הרחוק ביותר.",
    ],
    [
      "ננסה נעל עם קצת יותר מקום?",
      "קיצור בקצה משנה את האורך בלבד. כדי שיהיה מקום גם לאצבעות וגם לריכוך, נסו זוג מרווח יותר עם רפידה נשלפת.",
      ["לבדיקת זוג אחר", 0],
    ],
    [
      "נבדוק עוד רגע בעמידה",
      "אם האצבעות כבר נלחצות לחלק העליון, כדאי לנסות נעל אחרת. עובי הרפידה החדשה עדיין לא אומת.",
      ["יש מקום, נמשיך למדידה", 4],
      ["ננסה זוג אחר", 0],
    ],
  ];
  function step32(n) {
    const [title, text, ...options] = fitSteps[n];
    const level = [1, 2, 1, 1, 3, 2, 2][n];
    body32.innerHTML =
      '<div class="steps32" aria-label="שלב ' +
      level +
      ' מתוך 3">' +
      [1, 2, 3]
        .map((i) => '<i class="' + (i <= level ? "done32" : "") + '"></i>')
        .join("") +
      '</div><h2 tabindex="-1" id="fitTitle">' +
      title +
      "</h2><p>" +
      text +
      "</p>" +
      (n === 4
        ? '<video id="ruler32" muted playsinline preload="auto" aria-label="מדידה של רפידה באורך 27 סנטימטרים" poster="/media/558cdcb9d2fd.jpeg" src="/media/4dc8bb72a429.mp4"></video><button class="replay32" onclick="let v=document.getElementById(\'ruler32\');v.currentTime=0;v.play()">לניגון חוזר ↻</button><label for="cm32">אורך בס״מ</label><input id="cm32" inputmode="decimal" dir="ltr" placeholder="27" oninput="match32(this.value)"><div id="result32" aria-live="polite"></div><small>השוואה לפי טבלת הספק שטרם אומתה במדידה פיזית.</small>'
        : options
            .map(
              ([name, j]) =>
                '<button class="opt32" onclick="step32(' +
                j +
                ')">' +
                name +
                "<span>←</span></button>",
            )
            .join("")) +
      (n
        ? '<button class="reset32" onclick="step32(0)">להתחלה ↻</button>'
        : "");
    fit32.scrollTop = 0;
    document.getElementById("fitTitle").focus({ preventScroll: true });
    if (n === 4) {
      const v = document.getElementById("ruler32");
      v.muted = true;
      if (!reduce31.matches) v.play().catch(() => {});
      else v.currentTime = 6;
    }
    if (!reduce31.matches)
      body32.animate(
        [
          { opacity: 0.3, transform: "translateX(-12px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 230 },
      );
  }
  function applyFit34() {
    const length = Math.round(
      Number(document.getElementById("cm32").value.trim().replace(",", ".")) *
        10,
    );
    const idx = sizes.findIndex((row) => row[2] >= length);
    if (idx < 0 || length < sizes[0][2]) return;
    const fromPicker = target48 !== null;
    last48 = Math.max(0, target48 ?? 0);
    target48 = null;
    fitPick34 = idx;
    choices[last48] = idx;
    if (!last48) picked = idx;
    sync();
    fit32.close();
    if (fromPicker) {
      const field =
        mixed && qty > 1
          ? document.getElementById("separate11" + (top55 ? "Top" : ""))
              .children[last48]
          : document.getElementById("shared11" + (top55 ? "Top" : ""))
              .firstChild;
      field.focus({ preventScroll: true });
      field.scrollIntoView({
        block: "center",
        behavior: reduce31.matches ? "instant" : "smooth",
      });
      return false;
    }
  }
  function match32(val) {
    const out = document.getElementById("result32"),
      str = val.trim().replace(",", "."),
      mm = Math.round(Number(str) * 10);
    if (!str) {
      out.innerHTML = "";
      return;
    }
    if (!/^\d{1,2}(\.\d)?$/.test(str) || mm < 235 || mm > 295) {
      out.textContent =
        "הטבלה מכסה אורכים בין 23.5 ל־29.5 ס״מ. בדקו שהזנתם סנטימטרים עם ספרה אחת לכל היותר אחרי הנקודה.";
      return;
    }
    const [size, range, len] = sizes.find((row) => row[2] >= mm);
    out.innerHTML =
      "<b>לפי האורך כדאי לבדוק מידה " +
      size +
      "</b><br>מידות נעל <bdi>" +
      range +
      "</bdi> · אורך " +
      len / 10 +
      " ס״מ. " +
      (mm === len ? "האורך זהה." : "הפרש של " + (len - mm) + " מ״מ.") +
      ' בדקו גם את טווח המידות, הרוחב והגובה לפני גזירה.<a href="#bundle26" onclick="return applyFit34()">' +
      (target48 === null
        ? "לבחירת חבילה"
        : target48 < 0
          ? "לבחירת החבילה עם המידה הזו"
          : "לסימון המידה לזוג " + (target48 + 1)) +
      " ←</a>";
  }
  function compareMM() {
    let m = $("#mm"),
      x = m.valueAsNumber;
    document
      .querySelectorAll("#inside tr")
      .forEach((r) => r.classList.remove("match"));
    let result = "";
    if (m.value) {
      if (!m.validity.valid) result = "יש להזין אורך שלם במילימטרים, למשל 260.";
      else {
        let j = sizes.findIndex((s) => s[2] >= x);
        if (x < 235 || j < 0)
          result =
            "האורך שהזנת מחוץ לטווח האורכים בטבלה. אין לנו התאמה מאומתת עבורו.";
        else {
          let [a, b, l] = sizes[j];
          document.querySelectorAll("#inside tr")[j + 1].classList.add("match");
          result =
            "מידה " +
            a +
            " " +
            (l === x
              ? "באותו אורך"
              : "ארוכה ב־" + (l - x) + " מ״מ מהרפידה שלך") +
            ". זו השוואת אורך בלבד. יש לבדוק גם את טווח המידות, הרוחב והגובה.";
        }
      }
    }
    $("#diff").textContent = result;
  }
  document.querySelectorAll(".ask34").forEach((btn) =>
    btn.addEventListener("click", () => {
      const opening = btn.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll(".ask34").forEach((item) => {
        const show = opening && item === btn,
          panel = document.getElementById(item.getAttribute("aria-controls"));
        item.setAttribute("aria-expanded", String(show));
        panel.hidden = !show;
        if (show && !reduce31.matches)
          panel.animate(
            [
              { opacity: 0.25, transform: "translateY(-6px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 220 },
          );
      });
      if (opening && btn.getBoundingClientRect().top < 65)
        btn.scrollIntoView({ block: "start" });
    }),
  );

  (() => {
    const data = [
        [
          "18:15",
          "״יושבים לקפה. בא לך לבוא?״",
          "כל היום חיכית לראות את החברים. עכשיו, אחרי שעות על הרגליים, אפילו עשר דקות הליכה לבית הקפה נשמעות כמו סיבה לוותר.",
          "כמה כיף פשוט לענות ״אני בדרך״.",
          "מפגש עם חברים בבית קפה אחרי העבודה",
        ],
        [
          "17:40",
          "״עוד גול אחד ודי?״",
          "התיק כבר על הכתף. הילדה מגלגלת אליך את הכדור, והעיניים שלך מחפשות את הספסל הכי קרוב.",
          "הכי כיף כשה״עוד אחד״ מגיע ממך.",
          "אבא ובתו משחקים בכדור בפארק",
        ],
        [
          "16:20",
          "״רגע, מה יש בסוף הסמטה?״",
          "אחרי בוקר שלם ברגל, כבר פתחת את המפה כדי למצוא את הדרך למלון. ואז מגיע ריח של לחם טרי מקצה המדרגות.",
          "לפעמים דווקא שם מתחיל הסיפור של הטיול.",
          "זוג מטייל בסמטה ליד מאפייה",
        ],
      ],
      box = document.getElementById("story"),
      buttons = [...document.querySelectorAll(".moments button")],
      motion = matchMedia("(prefers-reduced-motion: reduce)"),
      mobile = matchMedia("(max-width:850px)");
    box.setAttribute("aria-live", "off");
    const frame = document.createElement("div");
    frame.className = "stage29";
    frame.append(...box.children);
    const slides = data.map(([clock, title, body, last, alt], i) => {
      const el = frame.cloneNode(true);
      el.querySelector("img").style.transform =
        "translateY(" + (-i * 100) / 3 + "%)";
      el.querySelector("img").alt = alt;
      for (const [k, v] of Object.entries({
        time: clock,
        h3: title,
        p: body,
        strong: last,
      }))
        el.querySelector(k).textContent = v;
      el.setAttribute("aria-hidden", String(i !== 0));
      box.append(el);
      return el;
    });
    let current = 0,
      drag = null;
    box.setAttribute("aria-live", "polite");
    function change(n, dir) {
      const i = (n + 3) % 3;
      if (i !== current) {
        const prev = slides[current],
          next = slides[i];
        slides.forEach((el) =>
          el.getAnimations({ subtree: true }).forEach((anim) => anim.cancel()),
        );
        prev.setAttribute("aria-hidden", "true");
        next.setAttribute("aria-hidden", "false");
        buttons.forEach((btn, j) =>
          btn.setAttribute("aria-pressed", String(i === j)),
        );
        if (!motion.matches) {
          const timing = {
            duration: 460,
            easing: "cubic-bezier(.22,.72,.2,1)",
          };
          prev.animate(
            [
              { opacity: 1, transform: "translateX(0)" },
              { opacity: 0, transform: "translateX(" + dir * 16 + "%)" },
            ],
            timing,
          );
          next.animate(
            [
              { opacity: 0, transform: "translateX(" + -dir * 22 + "%)" },
              { opacity: 1, transform: "translateX(0)" },
            ],
            timing,
          );
          next.querySelector(".words28").animate(
            [
              { opacity: 0, transform: "translateY(9px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { ...timing, delay: 90, fill: "backwards" },
          );
        }
        current = i;
      }
    }
    window.story = (i) => change(i, Math.sign(i - current));
    box.addEventListener("pointerdown", (e) => {
      if (
        !mobile.matches ||
        !e.isPrimary ||
        e.target.closest("button") ||
        e.button !== 0
      )
        return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
      box.setPointerCapture(e.pointerId);
    });
    function finish(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      drag = null;
      if (
        e.type === "pointerup" &&
        Math.abs(dx) > 36 &&
        Math.abs(dx) > Math.abs(dy) * 1.3
      )
        change(current + Math.sign(dx), Math.sign(dx));
    }
    for (const ev of ["pointerup", "pointercancel", "lostpointercapture"])
      box.addEventListener(ev, finish);
  })();

  (() => {
    bindLoop22(document.getElementById("fit13"));
  })();

  (() => {
    const q = (s) => document.querySelector(s),
      pref = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = q("#step21");
    let enabled = !pref,
      visible = false;
    step.muted = true;
    function updateStep() {
      if (visible && enabled && !document.hidden) step.play().catch(() => {});
      else step.pause();
    }
    new IntersectionObserver(([a]) => {
      visible = a.isIntersecting;
      updateStep();
    }).observe(step);
    document.addEventListener("visibilitychange", updateStep);
    step.onclick = () => {
      enabled = step.paused;
      updateStep();
    };
  })();

  (() => {
    let el = document.querySelector(".wall11"),
      out = document.querySelector(".nav12 output"),
      v = document.querySelector("#scan12");

    const cards = Array.from(el.children),
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    const nav = document.querySelector(".nav12");
    nav
      .querySelectorAll("button")
      .forEach((btn, i) => (btn.onclick = () => step(i ? 1 : -1)));
    el.insertAdjacentHTML("beforeend", '<div class="progress30"><i></i></div>');
    const bar = el.querySelector(".progress30 i");
    nav.prepend(bar.parentElement);
    let index = 0,
      paused = motion.matches,
      inView = false,
      drag = null,
      clock,
      progress;
    function restart() {
      clearTimeout(clock);
      progress?.cancel();
      out.setAttribute("aria-live", paused ? "polite" : "off");
      if (!inView || paused || document.hidden || drag) return;
      if (!motion.matches)
        progress = bar.animate(
          [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          { duration: 7000, fill: "forwards" },
        );
      clock = setTimeout(() => step(1), 7000);
    }
    function step(dir) {
      const old = index;
      index = (old + dir + cards.length) % cards.length;
      const offset = (i, k) => ((i - k + 3) % 3 === 2 ? 1 : -((i - k + 3) % 3));
      cards.forEach((card, i) => {
        card.getAnimations().forEach((a) => a.cancel());
        const x = offset(i, index),
          from = offset(i, old);
        card.setAttribute("aria-hidden", String(x !== 0));
        const pos = (n) =>
          "translateX(calc(" + n * 100 + "% + " + n * 12 + "px))";
        card.style.transform = pos(x);
        if (dir && !motion.matches) {
          const start = Math.abs(x - from) > 1 ? x - dir : from;
          card.animate([{ transform: pos(start) }, { transform: pos(x) }], {
            duration: 430,
            easing: "cubic-bezier(.22,.72,.2,1)",
          });
        }
      });
      out.textContent = String(index + 1).padStart(2, "0") + " / 03";
      restart();
    }
    el.onkeydown = (e) => {
      if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
        e.preventDefault();
        step(e.key === "ArrowLeft" ? 1 : -1);
      }
    };
    el.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary || e.button !== 0 || e.target.closest("button")) return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
      el.setPointerCapture(e.pointerId);
      restart();
    });
    el.addEventListener("click", (e) => {
      if (
        matchMedia("(max-width:850px)").matches &&
        e.clientX < el.getBoundingClientRect().left + el.clientWidth * 0.1 &&
        Date.now() - lastSwipe > 500
      )
        step(1);
    });
    let lastSwipe = 0;
    function endSwipe(e) {
      if (!drag || drag.id !== e.pointerId) return;
      const x = e.clientX - drag.x,
        y = e.clientY - drag.y;
      drag = null;
      if (
        e.type === "pointerup" &&
        Math.abs(x) > 36 &&
        Math.abs(x) > 1.3 * Math.abs(y)
      ) {
        lastSwipe = Date.now();
        step(Math.sign(x));
      } else restart();
    }
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
      el.addEventListener(event, endSwipe);
    new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.35;
        restart();
      },
      { threshold: [0, 0.35] },
    ).observe(el);
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", () => {
      paused = motion.matches;
      restart();
    });
    step(0);
    v.muted = true;
    let showing = false;
    function resumeScan() {
      if (showing && !document.hidden) v.play().catch(() => {});
      else v.pause();
    }
    new IntersectionObserver(([entry]) => {
      showing = entry.isIntersecting;
      resumeScan();
    }).observe(v);
    document.addEventListener("visibilitychange", resumeScan);
    v.addEventListener("click", () => (v.paused ? resumeScan() : v.pause()));
  })();

  (() => {
    const hero = document.querySelector(".hero .pick14"),
      target = document.getElementById("bundle26"),
      mobile = matchMedia("(max-width:850px)");
    const link = hero.cloneNode(true);
    link.id = "float26";
    link.href = "#bundle26";
    link.inert = true;
    document.body.append(link);
    function update() {
      const after = false,
        visible =
          mobile.matches &&
          document.getElementById("pairTop").getBoundingClientRect().bottom <=
            0 &&
          document.getElementById("pair").getBoundingClientRect().top >=
            innerHeight;
      link.classList.toggle("back27", after);
      link.classList.toggle("on26", visible);
      if (link.inert === visible) link.inert = !visible;
    }
    let pending = false;
    function schedule() {
      if (!pending) {
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          update();
        });
      }
    }
    for (const event of ["scroll", "resize", "pageshow", "load"])
      window.addEventListener(event, schedule, { passive: true });
    new ResizeObserver(schedule).observe(document.body);
    update();
  })();

  const tabs35 = document.querySelectorAll(".topics35 button");
  tabs35.forEach(
    (t, i) =>
      (t.onclick = () =>
        tabs35.forEach((btn, j) => {
          btn.setAttribute("aria-pressed", String(i === j));
          const group = document.getElementById(
            btn.getAttribute("aria-controls"),
          );
          group.hidden = i !== j;
          if (i === j && !group.querySelector("[open]"))
            group.querySelector("details").open = true;
        })),
  );

  (() => {
    const media = matchMedia("(max-width:850px)"),
      box = document.querySelector("#mini37"),
      part = document.querySelector("#bundle26"),
      photo = document.querySelector("#pair .photo");
    function place() {
      if (media.matches) part.prepend(box);
      else photo.append(box);
    }
    place();
    media.addEventListener("change", place);
  })();

  document.querySelectorAll(".row44 video").forEach(bindLoop22);
  if (location.hash === "#heel41")
    document.getElementById("exploded").scrollIntoView();

  Object.assign(window, {
    step32,
    match32,
    applyFit34,
    compareMM,
    adjust,
    dlg,
    openFit32,
  });
  document
    .querySelector('[data-action="event0"]')
    .addEventListener("click", function () {
      this.closest("dialog").close();
    });
  document
    .querySelector('[data-action="event1"]')
    .addEventListener("click", function () {
      guide();
    });
  document
    .querySelector('[data-action="event2"]')
    .addEventListener("click", function () {
      cart();
    });
  document
    .querySelector('[data-action="event3"]')
    .addEventListener("click", function () {
      slide(-1);
    });
  document
    .querySelector('[data-action="event4"]')
    .addEventListener("click", function () {
      slide(1);
    });
  document
    .querySelector('[data-action="event5"]')
    .addEventListener("click", function () {
      choose(1);
    });
  document
    .querySelector('[data-action="event6"]')
    .addEventListener("click", function () {
      choose(2);
    });
  document
    .querySelector('[data-action="event7"]')
    .addEventListener("click", function () {
      choose(3);
    });
  document
    .querySelector('[data-action="event8"]')
    .addEventListener("click", function () {
      guide();
    });
  document
    .querySelector('[data-action="event9"]')
    .addEventListener("click", function () {
      switch11(false);
    });
  document
    .querySelector('[data-action="event10"]')
    .addEventListener("click", function () {
      switch11(true);
    });
  document
    .querySelector('[data-action="event11"]')
    .addEventListener("click", function () {
      window.story(0);
    });
  document
    .querySelector('[data-action="event12"]')
    .addEventListener("click", function () {
      window.story(1);
    });
  document
    .querySelector('[data-action="event13"]')
    .addEventListener("click", function () {
      window.story(2);
    });
  document
    .querySelector('[data-action="event14"]')
    .addEventListener("click", function () {
      point(0);
    });
  document
    .querySelector('[data-action="event15"]')
    .addEventListener("click", function () {
      point(1);
    });
  document
    .querySelector('[data-action="event16"]')
    .addEventListener("click", function () {
      point(2);
    });
  document
    .querySelector('[data-action="event17"]')
    .addEventListener("click", function () {
      openFit32();
    });
  document
    .querySelector('[data-action="event18"]')
    .addEventListener("click", function () {
      openFit32();
    });
  document
    .querySelector('[data-action="event19"]')
    .addEventListener("click", function () {
      this.closest("dialog").close();
    });
  document
    .querySelector('[data-action="event20"]')
    .addEventListener("click", function () {
      openFit32(4);
    });
  document
    .querySelector('[data-action="event21"]')
    .addEventListener("click", function () {
      choose(1);
    });
  document
    .querySelector('[data-action="event22"]')
    .addEventListener("click", function () {
      choose(2);
    });
  document
    .querySelector('[data-action="event23"]')
    .addEventListener("click", function () {
      choose(3);
    });
  document
    .querySelector('[data-action="event24"]')
    .addEventListener("click", function () {
      guide();
    });
  document
    .querySelector('[data-action="event25"]')
    .addEventListener("click", function () {
      switch11(false);
    });
  document
    .querySelector('[data-action="event26"]')
    .addEventListener("click", function () {
      switch11(true);
    });
  document
    .querySelector('[data-action="event27"]')
    .addEventListener("click", function () {
      openFit32(4);
    });
  document
    .querySelector('[data-action="event28"]')
    .addEventListener("click", function () {
      openFit32(0);
    });
  document
    .querySelector('[data-action="event29"]')
    .addEventListener("click", function () {
      openFit32();
    });
  document
    .querySelector('[data-action="event30"]')
    .addEventListener("click", function () {
      dlg.close();
    });
}
