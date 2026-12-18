&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8" /&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0" /&gt;
  &lt;title&gt;Vocab Studio — Noun Position Layout&lt;/title&gt;
  &lt;script src="https://cdn.tailwindcss.com"&gt;&lt;/script&gt;
&lt;/head&gt;
&lt;body class="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between font-sans antialiased"&gt;

  &lt;!-- Top Header --&gt;
  &lt;header class="w-full max-w-2xl mx-auto px-4 pt-6 pb-2 flex items-center justify-between"&gt;
    &lt;div&gt;
      &lt;span class="text-xs font-semibold uppercase tracking-wider text-indigo-600"&gt;Vocab Studio · Grammar&lt;/span&gt;
      &lt;h1 class="text-lg font-bold text-slate-900"&gt;Noun Position Layout&lt;/h1&gt;
    &lt;/div&gt;
    &lt;span class="text-xs font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm"&gt;
      1 / 12
    &lt;/span&gt;
  &lt;/header&gt;

  &lt;!-- Main Content --&gt;
  &lt;main class="w-full max-w-2xl mx-auto px-4 py-4 flex-1 flex flex-col justify-center gap-6"&gt;

    &lt;!-- 4 Color-Coded Position Badges --&gt;
    &lt;section aria-label="Noun Functional Positions" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5"&gt;
      &lt;div class="flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-800 px-3 py-2 rounded-xl shadow-xs"&gt;
        &lt;span class="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0"&gt;&lt;/span&gt;
        &lt;div class="leading-tight"&gt;
          &lt;p class="text-xs font-bold"&gt;Subject&lt;/p&gt;
          &lt;p class="text-[11px] text-blue-600"&gt;ประธาน&lt;/p&gt;
        &lt;/div&gt;
      &lt;/div&gt;

      &lt;div class="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-2 rounded-xl shadow-xs"&gt;
        &lt;span class="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0"&gt;&lt;/span&gt;
        &lt;div class="leading-tight"&gt;
          &lt;p class="text-xs font-bold"&gt;Object&lt;/p&gt;
          &lt;p class="text-[11px] text-emerald-600"&gt;กรรม&lt;/p&gt;
        &lt;/div&gt;
      &lt;/div&gt;

      &lt;div class="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 px-3 py-2 rounded-xl shadow-xs"&gt;
        &lt;span class="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0"&gt;&lt;/span&gt;
        &lt;div class="leading-tight"&gt;
          &lt;p class="text-xs font-bold"&gt;Preposition&lt;/p&gt;
          &lt;p class="text-[11px] text-amber-600"&gt;หลังบุพบท&lt;/p&gt;
        &lt;/div&gt;
      &lt;/div&gt;

      &lt;div class="flex items-center gap-2 bg-purple-50 border border-purple-200 text-purple-800 px-3 py-2 rounded-xl shadow-xs"&gt;
        &lt;span class="w-2.5 h-2.5 rounded-full bg-purple-500 shrink-0"&gt;&lt;/span&gt;
        &lt;div class="leading-tight"&gt;
          &lt;p class="text-xs font-bold"&gt;Det / Adj&lt;/p&gt;
          &lt;p class="text-[11px] text-purple-600"&gt;หลังคำนำหน้า/ขยาย&lt;/p&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/section&gt;

    &lt;!-- Example Sentence Card with Highlighted Target Words --&gt;
    &lt;section class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 relative"&gt;
      &lt;div class="flex items-center justify-between mb-4"&gt;
        &lt;span class="text-xs font-medium text-slate-400"&gt;Tap any highlighted noun to inspect&lt;/span&gt;
        &lt;button
          id="toggleAllBtn"
          type="button"
          class="text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-2"
        &gt;
          Show Hint
        &lt;/button&gt;
      &lt;/div&gt;

      &lt;!-- Sentence --&gt;
      &lt;p class="text-xl sm:text-2xl leading-relaxed font-medium text-slate-800 flex flex-wrap items-center gap-x-2 gap-y-3"&gt;
        &lt;!-- Subject --&gt;
        &lt;button
          type="button"
          data-role="Subject"
          data-word="The developer"
          data-rule="Acts as the Subject performing the verb 'deployed'."
          data-color="blue"
          class="word-chip px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border-b-2 border-blue-500 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        &gt;
          The developer
        &lt;/button&gt;

        &lt;span&gt;deployed&lt;/span&gt;

        &lt;!-- Determiner / Adjective + Noun --&gt;
        &lt;span class="inline-flex items-center gap-1.5 bg-purple-50/70 px-2 py-1 rounded-lg border border-purple-200"&gt;
          &lt;span class="text-sm font-semibold text-purple-700 px-1.5 py-0.5 rounded bg-purple-100"&gt;a new&lt;/span&gt;
          &lt;button
            type="button"
            data-role="Determiner / Adjective + Object"
            data-word="feature"
            data-rule="Follows determiner 'a' + adjective 'new' and serves as the direct Object of 'deployed'."
            data-color="purple"
            class="word-chip px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border-b-2 border-emerald-500 hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
          &gt;
            feature
          &lt;/button&gt;
        &lt;/span&gt;

        &lt;span&gt;on&lt;/span&gt;

        &lt;!-- Object of Preposition --&gt;
        &lt;button
          type="button"
          data-role="Object of Preposition"
          data-word="the server"
          data-rule="Follows the preposition 'on' to complete the prepositional phrase."
          data-color="amber"
          class="word-chip px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border-b-2 border-amber-500 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
        &gt;
          the server
        &lt;/button&gt;
        &lt;span&gt;.&lt;/span&gt;
      &lt;/p&gt;

      &lt;!-- Progressive Disclosure Popup --&gt;
      &lt;div
        id="disclosurePopup"
        role="region"
        aria-live="polite"
        class="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200"
      &gt;
        &lt;div class="flex items-start justify-between gap-3"&gt;
          &lt;div&gt;
            &lt;div class="flex items-center gap-2 mb-1"&gt;
              &lt;span id="popupBadge" class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800"&gt;
                Subject
              &lt;/span&gt;
              &lt;span id="popupWord" class="text-sm font-bold text-slate-900"&gt;The developer&lt;/span&gt;
            &lt;/div&gt;
            &lt;p id="popupRule" class="text-sm text-slate-600"&gt;
              Acts as the Subject performing the verb 'deployed'.
            &lt;/p&gt;
          &lt;/div&gt;
          &lt;button
            id="closePopupBtn"
            type="button"
            aria-label="Close explanation"
            class="text-slate-400 hover:text-slate-600 text-sm font-bold px-1.5 py-0.5 rounded"
          &gt;
            ✕
          &lt;/button&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/section&gt;

  &lt;/main&gt;

  &lt;!-- Bottom Navigation Control Dock --&gt;
  &lt;footer class="sticky bottom-0 w-full bg-white/90 backdrop-blur border-t border-slate-200 py-3 px-4"&gt;
    &lt;div class="max-w-2xl mx-auto flex items-center justify-between gap-3"&gt;
      &lt;button
        id="playBtn"
        type="button"
        class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.99] text-slate-800 font-semibold text-sm transition"
      &gt;
        &lt;svg class="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden="true"&gt;
          &lt;path d="M6.3 2.84A1.5 1.5 0 0 0 4 4.11v11.78a1.5 1.5 0 0 0 2.3 1.27l9.344-5.891a1.5 1.5 0 0 0 0-2.538L6.3 2.841Z" /&gt;
        &lt;/svg&gt;
        &lt;span id="playLabel"&gt;Play Audio&lt;/span&gt;
      &lt;/button&gt;

      &lt;button
        id="nextBtn"
        type="button"
        class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-semibold text-sm shadow-sm transition"
      &gt;
        &lt;span&gt;Next&lt;/span&gt;
        &lt;svg class="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true"&gt;
          &lt;path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /&gt;
        &lt;/svg&gt;
      &lt;/button&gt;
    &lt;/div&gt;
  &lt;/footer&gt;

  &lt;script&gt;
    const popup = document.getElementById('disclosurePopup');
    const popupBadge = document.getElementById('popupBadge');
    const popupWord = document.getElementById('popupWord');
    const popupRule = document.getElementById('popupRule');
    const closePopupBtn = document.getElementById('closePopupBtn');
    const toggleAllBtn = document.getElementById('toggleAllBtn');
    const playBtn = document.getElementById('playBtn');
    const playLabel = document.getElementById('playLabel');

    const badgeStyles = {
      blue: 'bg-blue-100 text-blue-800',
      emerald: 'bg-emerald-100 text-emerald-800',
      amber: 'bg-amber-100 text-amber-800',
      purple: 'bg-purple-100 text-purple-800',
    };

    document.querySelectorAll('.word-chip').forEach((chip) =&gt; {
      chip.addEventListener('click', () =&gt; {
        const { role, word, rule, color } = chip.dataset;
        popupBadge.textContent = role;
        popupBadge.className = 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ' + (badgeStyles[color] || badgeStyles.blue);
        popupWord.textContent = word;
        popupRule.textContent = rule;
        popup.classList.remove('hidden');
      });
    });

    closePopupBtn.addEventListener('click', () =&gt; popup.classList.add('hidden'));
    toggleAllBtn.addEventListener('click', () =&gt; popup.classList.toggle('hidden'));

    playBtn.addEventListener('click', () =&gt; {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance('The developer deployed a new feature on the server.');
        utter.lang = 'en-US';
        playLabel.textContent = 'Playing...';
        utter.onend = () =&gt; { playLabel.textContent = 'Play Audio'; };
        window.speechSynthesis.speak(utter);
      }
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;
