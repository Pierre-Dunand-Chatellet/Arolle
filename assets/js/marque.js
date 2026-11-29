document.querySelectorAll(".ph[data-photo]").forEach(ph => { ph.innerHTML = Arolle.picture(ph.dataset.photo, ph.dataset.alt); });
