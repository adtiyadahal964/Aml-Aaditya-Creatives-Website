const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const mobileNav = window.matchMedia('(max-width: 950px)');
const siteHeader = document.querySelector('.site-header');
let headerOffsetFrame = 0;
const updateHeaderOffset = () => {
  if (headerOffsetFrame) return;
  headerOffsetFrame = requestAnimationFrame(() => {
    headerOffsetFrame = 0;
    if (!siteHeader) return;
    document.documentElement.style.setProperty('--site-header-height', `${Math.ceil(siteHeader.getBoundingClientRect().height)}px`);
  });
};
const scheduleHeaderOffset = () => {
  if (!siteHeader) return;
  updateHeaderOffset();
};
scheduleHeaderOffset();
if (siteHeader && 'ResizeObserver' in window) new ResizeObserver(scheduleHeaderOffset).observe(siteHeader);
window.addEventListener('resize', scheduleHeaderOffset, { passive: true });
const ui = {
  open: 'Open navigation', close: 'Close navigation',
  notProvided: 'Not provided',
  loading: 'Sending your message…',
  consultationLoading: 'Sending your consultation request…',
  invalid: 'Please review the highlighted fields and complete the required information.',
  ready: 'Your message is ready to copy. Nothing has been sent or booked yet.',
  consultationReady: 'Thank you! Your consultation request is ready to copy. Nothing has been submitted yet.',
  error: 'Your message could not be prepared. Please review the form and try again.',
  consultationError: 'Something went wrong. Please try again or contact me directly.',
  copied: 'Copied. Nothing has been sent or booked.',
  select: 'Select and copy the highlighted text. Nothing has been sent or booked.'
};

// Country calling-code data derived from intl-tel-input 29.5.3 (MIT license).
const countryCallingCodes = [["af","93"],["ax","358"],["al","355"],["dz","213"],["as","1"],["ad","376"],["ao","244"],["ai","1"],["ag","1"],["ar","54"],["am","374"],["aw","297"],["ac","247"],["au","61"],["at","43"],["az","994"],["bs","1"],["bh","973"],["bd","880"],["bb","1"],["by","375"],["be","32"],["bz","501"],["bj","229"],["bm","1"],["bt","975"],["bo","591"],["ba","387"],["bw","267"],["br","55"],["io","246"],["vg","1"],["bn","673"],["bg","359"],["bf","226"],["bi","257"],["kh","855"],["cm","237"],["ca","1"],["cv","238"],["bq","599"],["ky","1"],["cf","236"],["td","235"],["cl","56"],["cn","86"],["cx","61"],["cc","61"],["co","57"],["km","269"],["cg","242"],["cd","243"],["ck","682"],["cr","506"],["ci","225"],["hr","385"],["cu","53"],["cw","599"],["cy","357"],["cz","420"],["dk","45"],["dj","253"],["dm","1"],["do","1"],["ec","593"],["eg","20"],["sv","503"],["gq","240"],["er","291"],["ee","372"],["sz","268"],["et","251"],["fk","500"],["fo","298"],["fj","679"],["fi","358"],["fr","33"],["gf","594"],["pf","689"],["ga","241"],["gm","220"],["ge","995"],["de","49"],["gh","233"],["gi","350"],["gr","30"],["gl","299"],["gd","1"],["gp","590"],["gu","1"],["gt","502"],["gg","44"],["gn","224"],["gw","245"],["gy","592"],["ht","509"],["hn","504"],["hk","852"],["hu","36"],["is","354"],["in","91"],["id","62"],["ir","98"],["iq","964"],["ie","353"],["im","44"],["il","972"],["it","39"],["jm","1"],["jp","81"],["je","44"],["jo","962"],["kz","7"],["ke","254"],["ki","686"],["xk","383"],["kw","965"],["kg","996"],["la","856"],["lv","371"],["lb","961"],["ls","266"],["lr","231"],["ly","218"],["li","423"],["lt","370"],["lu","352"],["mo","853"],["mg","261"],["mw","265"],["my","60"],["mv","960"],["ml","223"],["mt","356"],["mh","692"],["mq","596"],["mr","222"],["mu","230"],["yt","262"],["mx","52"],["fm","691"],["md","373"],["mc","377"],["mn","976"],["me","382"],["ms","1"],["ma","212"],["mz","258"],["mm","95"],["na","264"],["nr","674"],["np","977"],["nl","31"],["nc","687"],["nz","64"],["ni","505"],["ne","227"],["ng","234"],["nu","683"],["nf","672"],["kp","850"],["mk","389"],["mp","1"],["no","47"],["om","968"],["pk","92"],["pw","680"],["ps","970"],["pa","507"],["pg","675"],["py","595"],["pe","51"],["ph","63"],["pl","48"],["pt","351"],["pr","1"],["qa","974"],["re","262"],["ro","40"],["ru","7"],["rw","250"],["ws","685"],["sm","378"],["st","239"],["sa","966"],["sn","221"],["rs","381"],["sc","248"],["sl","232"],["sg","65"],["sx","1"],["sk","421"],["si","386"],["sb","677"],["so","252"],["za","27"],["kr","82"],["ss","211"],["es","34"],["lk","94"],["bl","590"],["sh","290"],["kn","1"],["lc","1"],["mf","590"],["pm","508"],["vc","1"],["sd","249"],["sr","597"],["sj","47"],["se","46"],["ch","41"],["sy","963"],["tw","886"],["tj","992"],["tz","255"],["th","66"],["tl","670"],["tg","228"],["tk","690"],["to","676"],["tt","1"],["tn","216"],["tr","90"],["tm","993"],["tc","1"],["tv","688"],["vi","1"],["ug","256"],["ua","380"],["ae","971"],["gb","44"],["us","1"],["uy","598"],["uz","998"],["vu","678"],["va","39"],["ve","58"],["vn","84"],["wf","681"],["eh","212"],["ye","967"],["zm","260"],["zw","263"]];
const initialiseCountryPicker = (picker) => {
  const trigger = picker.querySelector('[data-selected-country]')?.closest('button');
  const selectedLabel = picker.querySelector('[data-selected-country]');
  const popover = picker.querySelector('[data-country-popover]');
  const search = picker.querySelector('.country-search');
  const list = picker.querySelector('[data-country-list]');
  const status = picker.querySelector('[data-country-status]');
  const hidden = picker.querySelector('[data-country-code]');
  const phoneStep = picker.closest('[data-phone-step]');
  if (!trigger || !selectedLabel || !popover || !search || !list || !status || !hidden) return;
  const displayNames = typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;
  const countries = countryCallingCodes.map(([iso2, dialCode]) => ({
    iso2,
    dialCode,
    name: displayNames?.of(iso2.toUpperCase()) || iso2.toUpperCase()
  })).sort((a, b) => a.name.localeCompare(b.name));
  let filtered = countries;
  let selectedIso2 = 'np';
  const defaultCountry = countries.find((country) => country.iso2 === selectedIso2);
  if (defaultCountry) {
    hidden.value = defaultCountry.dialCode;
    selectedLabel.textContent = `${defaultCountry.name} (+${defaultCountry.dialCode})`;
    trigger.setAttribute('aria-label', `Country calling code: ${defaultCountry.name}, plus ${defaultCountry.dialCode} selected`);
  }
  const options = () => [...list.querySelectorAll('[role="option"]')];
  const render = (query = '') => {
    const term = query.trim().toLocaleLowerCase();
    const digits = term.replace(/\D/g, '');
    filtered = countries.filter((country) => country.name.toLocaleLowerCase().includes(term) || country.iso2.includes(term) || (digits && country.dialCode.startsWith(digits)));
    list.replaceChildren();
    const clearOption = document.createElement('li');
    clearOption.role = 'option';
    clearOption.tabIndex = -1;
    clearOption.dataset.iso2 = '';
    clearOption.setAttribute('aria-selected', String(!selectedIso2));
    clearOption.textContent = 'Select code';
    list.append(clearOption);
    filtered.forEach((country) => {
      const option = document.createElement('li');
      option.role = 'option';
      option.tabIndex = -1;
      option.dataset.iso2 = country.iso2;
      option.dataset.dialCode = country.dialCode;
      option.setAttribute('aria-selected', String(country.iso2 === selectedIso2));
      option.textContent = `${country.name} (+${country.dialCode})`;
      list.append(option);
    });
    status.textContent = filtered.length === 1 ? '1 country found.' : `${filtered.length} countries found.`;
  };
  const close = (restoreFocus = false) => {
    popover.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus();
  };
  const open = () => {
    popover.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    search.value = '';
    render();
    requestAnimationFrame(() => search.focus());
  };
  const choose = (option, userInitiated = true) => {
    selectedIso2 = option.dataset.iso2 || '';
    const country = countries.find((item) => item.iso2 === selectedIso2);
    hidden.value = country?.dialCode || '';
    selectedLabel.textContent = country ? `${country.name} (+${country.dialCode})` : 'Select code';
    trigger.setAttribute('aria-label', country ? `Country calling code: ${country.name}, plus ${country.dialCode} selected` : 'Select country calling code');
    phoneStep?.toggleAttribute('data-phone-touched', userInitiated && Boolean(country));
    status.textContent = country ? `${country.name}, plus ${country.dialCode}, selected.` : 'Country calling code cleared.';
    hidden.dispatchEvent(new Event('input', { bubbles: true }));
    render(search.value);
    close(true);
  };
  const moveFocus = (direction) => {
    const items = options();
    const current = items.indexOf(document.activeElement);
    const next = current < 0 ? (direction > 0 ? 0 : items.length - 1) : (current + direction + items.length) % items.length;
    items[next]?.focus();
  };
  trigger.addEventListener('click', () => popover.hidden ? open() : close(true));
  search.addEventListener('input', () => render(search.value));
  search.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveFocus(event.key === 'ArrowDown' ? 1 : -1);
    }
  });
  list.addEventListener('click', (event) => {
    const option = event.target.closest('[role="option"]');
    if (option) choose(option);
  });
  picker.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !popover.hidden) {
      event.preventDefault();
      close(true);
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && event.target.matches('[role="option"]')) {
      event.preventDefault();
      moveFocus(event.key === 'ArrowDown' ? 1 : -1);
    } else if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[role="option"]')) {
      event.preventDefault();
      choose(event.target);
    } else if (event.key === 'Home' && event.target.matches('[role="option"]')) {
      event.preventDefault();
      options()[0]?.focus();
    } else if (event.key === 'End' && event.target.matches('[role="option"]')) {
      event.preventDefault();
      options().at(-1)?.focus();
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (!popover.hidden && !picker.contains(event.target)) close();
  });
  picker.addEventListener('country-picker-reset', () => {
    selectedIso2 = 'np';
    const country = countries.find((item) => item.iso2 === selectedIso2);
    hidden.value = country?.dialCode || '';
    selectedLabel.textContent = country ? `${country.name} (+${country.dialCode})` : 'Select code';
    trigger.setAttribute('aria-label', country ? `Country calling code: ${country.name}, plus ${country.dialCode} selected` : 'Select country calling code');
    phoneStep?.removeAttribute('data-phone-touched');
    search.value = '';
    render();
    close();
  });
  render();
};
document.querySelectorAll('[data-country-picker]').forEach(initialiseCountryPicker);

const animatedSelects = new Set();
const closeAnimatedSelects = (except = null) => animatedSelects.forEach((api) => {
  if (api !== except) api.close();
});
const enhanceSelect = (select) => {
  if (!(select instanceof HTMLSelectElement) || select.dataset.animatedSelect === 'true') return;
  select.dataset.animatedSelect = 'true';
  select.classList.add('animated-select-source');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');

  const wrapper = document.createElement('div');
  wrapper.className = 'animated-select';
  select.parentNode.insertBefore(wrapper, select);
  wrapper.append(select);

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'animated-select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  const menuId = `${select.id || select.name}-animated-listbox`;
  trigger.setAttribute('aria-controls', menuId);
  const valueLabel = document.createElement('span');
  valueLabel.className = 'animated-select-value';
  const chevron = document.createElement('span');
  chevron.className = 'animated-select-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  chevron.innerHTML = '<svg viewBox="0 0 12 8"><path d="m1 1 5 5 5-5"/></svg>';
  trigger.append(valueLabel, chevron);

  const menu = document.createElement('div');
  menu.className = 'animated-select-menu';
  menu.id = menuId;
  menu.role = 'listbox';
  menu.tabIndex = -1;
  menu.setAttribute('aria-hidden', 'true');
  menu.inert = true;
  wrapper.append(trigger, menu);

  const optionButtons = [];
  [...select.options].forEach((nativeOption, index) => {
    if (!nativeOption.value && nativeOption.disabled) return;
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'animated-select-option';
    option.tabIndex = -1;
    option.role = 'option';
    option.dataset.optionIndex = String(index);
    option.disabled = nativeOption.disabled;
    option.setAttribute('aria-disabled', String(nativeOption.disabled));
    option.innerHTML = `<span>${nativeOption.textContent}</span><span class="animated-select-check" aria-hidden="true">✓</span>`;
    menu.append(option);
    optionButtons.push(option);
  });

  const enabledOptions = () => optionButtons.filter((option) => !option.disabled);
  const sync = () => {
    const selected = select.selectedOptions[0];
    const hasValue = Boolean(select.value);
    valueLabel.textContent = selected?.textContent || 'Select an option';
    trigger.classList.toggle('is-placeholder', !hasValue);
    trigger.setAttribute('aria-invalid', select.getAttribute('aria-invalid') || 'false');
    optionButtons.forEach((option) => {
      const selectedOption = Number(option.dataset.optionIndex) === select.selectedIndex;
      option.setAttribute('aria-selected', String(selectedOption));
      option.classList.toggle('is-selected', selectedOption);
    });
  };
  const close = (restoreFocus = false) => {
    wrapper.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    menu.inert = true;
    if (restoreFocus) trigger.focus();
  };
  const open = () => {
    closeAnimatedSelects(api);
    wrapper.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    menu.inert = false;
    const selected = optionButtons.find((option) => option.getAttribute('aria-selected') === 'true');
    requestAnimationFrame(() => (selected || enabledOptions()[0])?.focus());
  };
  const choose = (option) => {
    if (!option || option.disabled) return;
    select.selectedIndex = Number(option.dataset.optionIndex);
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
    sync();
    close(true);
  };
  const move = (current, direction) => {
    const options = enabledOptions();
    const index = options.indexOf(current);
    options[(index + direction + options.length) % options.length]?.focus();
  };
  const api = { close };
  wrapper._animatedSelectClose = close;
  animatedSelects.add(api);
  trigger.addEventListener('click', () => wrapper.classList.contains('is-open') ? close(true) : open());
  trigger.addEventListener('keydown', (event) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      open();
    }
  });
  menu.addEventListener('click', (event) => choose(event.target.closest('.animated-select-option')));
  menu.addEventListener('keydown', (event) => {
    const option = event.target.closest('.animated-select-option');
    if (!option) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      move(option, event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const options = enabledOptions();
      options[event.key === 'Home' ? 0 : options.length - 1]?.focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(option);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'Tab') {
      close();
    }
  });
  select.addEventListener('change', sync);
  new MutationObserver(sync).observe(select, { attributes: true, attributeFilter: ['aria-invalid'] });
  select.form?.addEventListener('reset', () => requestAnimationFrame(sync));
  sync();
};
document.querySelectorAll('select').forEach(enhanceSelect);
document.addEventListener('pointerdown', (event) => {
  document.querySelectorAll('.animated-select.is-open').forEach((wrapper) => {
    if (!wrapper.contains(event.target)) wrapper._animatedSelectClose?.();
  });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeAnimatedSelects();
});
if (location.pathname === '/services/') {
  const legacyTarget = {
    '#google-ads': '/services/',
    '#digital-marketing': '/services/#ai-marketing',
    '#website-design': '/services/#websites-landing-pages'
  }[location.hash];
  if (legacyTarget) location.replace(legacyTarget);
}

const dropdowns = [...document.querySelectorAll('[data-nav-dropdown]')];
document.querySelectorAll('.nav-dropdown-menu a').forEach((link) => {
  const destination = new URL(link.href, location.href);
  if (destination.pathname === location.pathname && destination.hash && destination.hash === location.hash) {
    link.setAttribute('aria-current', 'page');
  }
});
const closeDropdown = (dropdown, restoreFocus = false) => {
  const trigger = dropdown?.querySelector('.nav-dropdown-trigger');
  const menu = dropdown?.querySelector('.nav-dropdown-menu');
  if (!dropdown || !trigger) return;
  dropdown.classList.remove('is-open');
  delete dropdown.dataset.clickOpen;
  trigger.setAttribute('aria-expanded', 'false');
  if (menu) {
    menu.inert = true;
    menu.setAttribute('aria-hidden', 'true');
  }
  if (restoreFocus) {
    dropdown.dataset.suppressFocusOpen = 'true';
    trigger.focus();
    setTimeout(() => delete dropdown.dataset.suppressFocusOpen, 0);
  }
};
const closeAllDropdowns = (except = null) => dropdowns.forEach((dropdown) => {
  if (dropdown !== except) closeDropdown(dropdown);
});
const openDropdown = (dropdown) => {
  const trigger = dropdown?.querySelector('.nav-dropdown-trigger');
  const menu = dropdown?.querySelector('.nav-dropdown-menu');
  if (!dropdown || !trigger) return;
  closeAllDropdowns(dropdown);
  dropdown.classList.add('is-open');
  trigger.setAttribute('aria-expanded', 'true');
  if (menu) {
    menu.inert = false;
    menu.setAttribute('aria-hidden', 'false');
  }
};

dropdowns.forEach((dropdown) => {
  const trigger = dropdown.querySelector('.nav-dropdown-trigger');
  closeDropdown(dropdown);
  trigger?.addEventListener('click', () => {
    const shouldOpen = dropdown.dataset.clickOpen !== 'true';
    if (shouldOpen) {
      openDropdown(dropdown);
      dropdown.dataset.clickOpen = 'true';
    } else {
      closeDropdown(dropdown);
    }
  });
  dropdown.addEventListener('pointerenter', (event) => {
    if (!mobileNav.matches && event.pointerType !== 'touch') openDropdown(dropdown);
  });
  dropdown.addEventListener('pointerleave', (event) => {
    if (!mobileNav.matches && event.pointerType !== 'touch') closeDropdown(dropdown);
  });
  dropdown.addEventListener('focusin', () => {
    if (!mobileNav.matches && dropdown.dataset.suppressFocusOpen !== 'true') openDropdown(dropdown);
  });
  dropdown.addEventListener('focusout', () => {
    queueMicrotask(() => {
      if (!mobileNav.matches && !dropdown.contains(document.activeElement)) closeDropdown(dropdown);
    });
  });
});

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? ui.open : ui.close);
    nav.classList.toggle('is-open', !open);
    document.body.classList.toggle('menu-open', !open);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
      closeAllDropdowns();
      if (mobileNav.matches) closeMenu();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openDropdownElement = document.querySelector('[data-nav-dropdown].is-open');
    if (openDropdownElement) closeDropdown(openDropdownElement, true);
    else if (mobileNav.matches) closeMenu(true);
  });
  function closeMenu(restoreFocus = false) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', ui.open);
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    closeAllDropdowns();
    if (restoreFocus) menuButton.focus();
  }
}

mobileNav.addEventListener('change', () => closeAllDropdowns());

const themeToggle = document.querySelector('[data-theme-toggle]');
if (themeToggle) {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (root.dataset.theme === 'mixed') root.dataset.theme = 'light';
  const isDark = () => root.dataset.theme === 'dark';
  const syncThemeControl = () => {
    const dark = isDark();
    themeToggle.querySelector('.theme-moon path')?.setAttribute('d', 'M20.2 15.4A8.4 8.4 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z');
    const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.querySelector('.sr-only')?.replaceChildren(document.createTextNode(label));
    if (meta) meta.content = dark ? '#101211' : '#F2E8DA';
  };
  syncThemeControl();
  themeToggle.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('aaditya-theme-v2', root.dataset.theme); } catch {}
    syncThemeControl();
  });
}

document.querySelectorAll('[data-submit-form]').forEach((form) => {
  const isConsultation = form.dataset.submitForm === 'consultation';
  const formContent = form.querySelector('[data-form-content]');
  const successSection = form.querySelector('[data-form-success]');
  const successMessage = form.querySelector('[data-success-message]');
  const resetButton = form.querySelector('[data-form-reset]');
  const formStatus = form.querySelector('[data-form-status]');
  const formFallback = form.querySelector('[data-form-fallback]');
  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton?.querySelector('.consultation-action-label, .button-label') || submitButton;
  const defaultSubmitLabel = submitLabel?.textContent || '';
  const resetSubmission = (message = '') => {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.removeAttribute('aria-busy');
    }
    if (submitLabel) submitLabel.textContent = defaultSubmitLabel;
    if (formStatus && message) formStatus.textContent = message;
  };
  window.addEventListener('pageshow', () => resetSubmission());
  const value = (data, key) => String(data.get(key) || '').trim() || ui.notProvided;
  const selected = (name) => {
    const option = form.elements[name]?.selectedOptions?.[0];
    return option?.value ? option.textContent.trim() : ui.notProvided;
  };
  const errorElement = (field) => {
    const errorId = field?.getAttribute('aria-describedby')?.split(/\s+/).find((id) => id.endsWith('-error'));
    return errorId ? document.getElementById(errorId) : null;
  };
  const setFieldError = (field, message = '') => {
    const target = errorElement(field);
    if (target) target.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    if (field?.name === 'phone_number') {
      const countryTrigger = form.querySelector('.country-code-trigger');
      if (message) countryTrigger?.setAttribute('aria-invalid', 'true');
      else countryTrigger?.removeAttribute('aria-invalid');
    }
  };
  const progressContainer = isConsultation ? form.querySelector('[data-consultation-fields]') : null;
  const progressStatus = isConsultation ? form.querySelector('[data-progress-status]') : null;
  const phoneField = isConsultation ? form.elements.phone_number : null;
  const phoneIsValid = () => {
    const number = phoneField?.value.trim() || '';
    if (!number || !/^[+\d\s()[\].-]+$/.test(number)) return false;
    const digits = number.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  };
  const progressFieldIsValid = (field) => {
    const text = field.value.trim();
    if (field.name === 'phone_number') return phoneIsValid();
    if (!text) return !field.required;
    if (field.name === 'email' || field.name === 'website_social') return !field.validity.typeMismatch;
    if (field.name === 'full_name' || field.name === 'business_name') return text.length >= 2;
    return field.checkValidity();
  };
  const updateProgress = () => {
    if (!progressContainer) return;
    const steps = [...progressContainer.querySelectorAll('.form-field')].filter((step) => !step.hidden);
    let requiredTotal = 0;
    let requiredComplete = 0;
    steps.forEach((step) => {
      const field = step.querySelector('[data-progress-field]') || step.querySelector('input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled])');
      if (!field) return;
      const hasValue = Boolean(field.value.trim());
      const valid = progressFieldIsValid(field);
      if (field.required) {
        requiredTotal += 1;
        if (valid && hasValue) requiredComplete += 1;
      }
      let state = 'incomplete';
      if (field.getAttribute('aria-invalid') === 'true') state = 'error';
      else if (step.contains(document.activeElement)) state = 'active';
      else if (hasValue && valid) state = 'complete';
      step.dataset.progressState = state;
    });
    const ratio = requiredTotal ? requiredComplete / requiredTotal : 0;
    progressContainer.style.setProperty('--progress-fill', String(ratio));
    if (progressStatus) {
      const suffix = ratio === 1 ? ' Form essentials are complete.' : '';
      progressStatus.textContent = `${requiredComplete} of ${requiredTotal} required fields complete.${suffix}`;
    }
  };
  updateProgress();
  if (isConsultation) {
    form.addEventListener('focusin', updateProgress);
    form.addEventListener('focusout', () => requestAnimationFrame(updateProgress));
  }

  const validateForm = () => {
    const fields = [...form.querySelectorAll('input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled])')].filter((field) => field.form === form);
    let firstInvalid = null;
    fields.forEach((field) => {
      const text = field.value.trim();
      let message = '';
      if (field.required && !text) {
        message = {
          full_name: 'Enter your full name.',
          business_name: 'Enter your business name.',
          email: 'Enter your email address.',
          phone_number: 'Enter your phone or WhatsApp number.',
          enquiry_type: 'Select an enquiry type.',
          message: 'Enter your message.'
        }[field.name] || 'Complete this required field.';
      } else if (field.name === 'email' && field.validity.typeMismatch) {
        message = 'Enter a valid email address.';
      } else if (field.name === 'website_social' && text && field.validity.typeMismatch) {
        message = 'Enter a complete link beginning with https://';
      } else if (field.name === 'phone_number' && !phoneIsValid()) {
        message = 'Enter a valid phone or WhatsApp number with country code.';
      } else if (field.name === 'full_name' && text.length < 2) {
        message = 'Enter your full name.';
      } else if (field.name === 'business_name' && text && text.length < 2) {
        message = 'Enter your business or company name.';
      } else if (field.name === 'business_description' && text && text.length < 10) {
        message = 'Please share a little more about what your business does.';
      } else if (field.name === 'message' && text && text.length < 10) {
        message = 'Please share a little more detail in your message.';
      } else if (field.name === 'preferred_date' && text && text < localDate()) {
        message = 'Choose today or a future date.';
      }
      setFieldError(field, message);
      if (message && !firstInvalid) firstInvalid = field;
    });
    updateProgress();
    if (firstInvalid) {
      const enhancedTrigger = firstInvalid.closest('.animated-select')?.querySelector('.animated-select-trigger');
      (enhancedTrigger || firstInvalid).focus();
      return false;
    }
    return true;
  };

  form.addEventListener('input', (event) => {
    if (formStatus) formStatus.textContent = '';
    if (formFallback) formFallback.hidden = true;
    if (form.dataset.submissionFailed === 'true' && event.target.matches('input, select, textarea')) {
      const submissionIdField = form.elements.submission_id;
      if (submissionIdField) submissionIdField.value = '';
      delete form.dataset.submissionFailed;
    }
    if (event.target.matches('input, select, textarea')) {
      setFieldError(event.target);
      if (isConsultation) updateProgress();
    }
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton?.getAttribute('aria-busy') === 'true') {
      return;
    }
    const valid = validateForm();
    if (!valid) {
      if (formStatus) formStatus.textContent = ui.invalid;
      return;
    }
    if (!navigator.onLine) {
      resetSubmission('Your request could not be submitted. Please check your connection and try again.');
      return;
    }
    const submissionTimeField = form.querySelector('[data-submission-time]');
    if (submissionTimeField) submissionTimeField.value = new Date().toISOString();
    const submissionIdField = form.elements.submission_id;
    if (submissionIdField && !submissionIdField.value) {
      submissionIdField.value = globalThis.crypto?.randomUUID?.()
        || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }
    const sourceUrlField = form.querySelector('[data-source-url]');
    const sourcePageField = form.elements.source_page;
    if (sourceUrlField) sourceUrlField.value = location.href;
    if (sourcePageField) sourcePageField.value = location.href;
    if (formStatus) formStatus.textContent = isConsultation ? ui.consultationLoading : ui.loading;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
    }
    if (submitLabel) submitLabel.textContent = isConsultation ? 'Sending Request…' : 'Sending Message…';
    try {
      if (formFallback) formFallback.hidden = true;
      const formData = new FormData(form);
      const submission = {};
      formData.forEach((entryValue, key) => {
        if (typeof entryValue !== 'string') return;
        if (Object.prototype.hasOwnProperty.call(submission, key)) {
          submission[key] = `${submission[key]}, ${entryValue}`;
        } else {
          submission[key] = entryValue;
        }
      });
      const endpoint = form.dataset.ajaxAction || form.action;
      const submitRequest = async () => {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 20000);
        try {
          return await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(submission),
            signal: controller.signal
          });
        } finally {
          window.clearTimeout(timeout);
        }
      };
      let response = await submitRequest();
      if (response.status >= 500) {
        await new Promise((resolve) => window.setTimeout(resolve, 1000));
        response = await submitRequest();
      }
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.success !== true) {
        const error = new Error('The form API rejected the request.');
        error.status = response.status;
        error.code = typeof payload.code === 'string' ? payload.code : '';
        error.providerMessage = typeof payload.message === 'string' ? payload.message : '';
        throw error;
      }
      const submissionType = isConsultation ? 'consultation' : 'contact';
      try {
        sessionStorage.setItem('aaditya-submission-name', form.elements.full_name.value.trim());
        sessionStorage.setItem('aaditya-submission-type', submissionType);
      } catch {}
      location.assign(`/thank-you/?type=${submissionType}`);
      return;
    } catch (error) {
      const serviceUnavailable = error?.name === 'AbortError' || error?.status === 429 || error?.status >= 500;
      const configurationMissing = error?.code === 'configuration_error';
      const message = configurationMissing
        ? 'Email delivery is not configured yet. Your information is still here—please email Aaditya directly.'
        : serviceUnavailable
          ? 'The form service is temporarily unavailable. Your information is still here—please try again shortly or email Aaditya directly.'
          : error?.providerMessage || 'Your request could not be submitted. Your information is still here—please try again or email Aaditya directly.';
      if (formFallback) formFallback.hidden = false;
      form.dataset.submissionFailed = 'true';
      resetSubmission(message);
    }
  });

  resetButton?.addEventListener('click', () => {
    form.reset();
    form.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
    form.querySelectorAll('.field-error').forEach((error) => error.replaceChildren());
    form.querySelectorAll('[data-country-picker]').forEach((picker) => picker.dispatchEvent(new Event('country-picker-reset')));
    if (formStatus) formStatus.replaceChildren();
    if (formFallback) formFallback.hidden = true;
    delete form.dataset.submissionFailed;
    if (successSection) successSection.hidden = true;
    if (formContent) formContent.hidden = false;
    updateProgress();
    resetSubmission();
    form.querySelector('input:not([type="hidden"]), select, textarea')?.focus();
  });
});

const thankYouHeading = document.querySelector('[data-thank-you-heading]');
const thankYouMessage = document.querySelector('[data-thank-you-message]');
if (thankYouHeading) {
  const submissionType = new URLSearchParams(location.search).get('type') === 'contact' ? 'contact' : 'consultation';
  let visitorName = '';
  try {
    const storedType = sessionStorage.getItem('aaditya-submission-type');
    if (!storedType || storedType === submissionType) {
      visitorName = sessionStorage.getItem('aaditya-submission-name')?.trim() || '';
    }
    sessionStorage.removeItem('aaditya-submission-name');
    sessionStorage.removeItem('aaditya-submission-type');
  } catch {}
  const confirmation = submissionType === 'contact'
    ? 'Your message has been received successfully.'
    : 'Your consultation request has been received successfully.';
  if (visitorName) {
    thankYouHeading.replaceChildren(
      document.createTextNode(`Thank you, ${visitorName}! `),
      Object.assign(document.createElement('em'), { textContent: confirmation })
    );
  } else {
    thankYouHeading.replaceChildren(
      document.createTextNode('Thank you! '),
      Object.assign(document.createElement('em'), { textContent: confirmation })
    );
  }
  if (thankYouMessage) {
    thankYouMessage.textContent = submissionType === 'contact'
      ? 'I’ll review your message and contact you using the email address you provided.'
      : 'I’ll review the business information you shared and contact you using the details provided to discuss your goals and a customized digital marketing direction.';
  }
}

const consultationCard = document.querySelector('.consultation-card');
if (consultationCard) {
  if ('IntersectionObserver' in window) {
    const shimmerObserver = new IntersectionObserver(([entry]) => {
      consultationCard.classList.toggle('is-shimmering', entry.isIntersecting);
    }, { threshold: 0.12 });
    shimmerObserver.observe(consultationCard);
  } else {
    consultationCard.classList.add('is-shimmering');
  }
}

const revealMedia = [...document.querySelectorAll('[data-reveal-media]')];
if (revealMedia.length) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealMedia.forEach((media) => media.classList.add('is-visible'));
  } else {
    revealMedia.forEach((media) => media.classList.add('media-reveal-pending'));
    const mediaObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealMedia.forEach((media) => mediaObserver.observe(media));
  }
}

const revealCards = [...document.querySelectorAll('[data-reveal-card]')];
if (revealCards.length) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealCards.forEach((card) => card.classList.add('is-visible'));
  } else {
    revealCards.forEach((card) => card.classList.add('card-reveal-pending'));
    const cardObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    revealCards.forEach((card) => cardObserver.observe(card));
  }
}

const blogFilterButtons = [...document.querySelectorAll('[data-blog-filter]')];
if (blogFilterButtons.length) {
  const articleCards = [...document.querySelectorAll('[data-blog-article]')];
  const emptyState = document.querySelector('[data-blog-empty]');
  const filterStatus = document.querySelector('[data-blog-filter-status]');
  blogFilterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.blogFilter;
      let visibleCount = 0;
      blogFilterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      articleCards.forEach((card) => {
        const visible = filter === 'all' || card.dataset.category === filter;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      if (emptyState) emptyState.hidden = visibleCount !== 0;
      if (filterStatus) filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'article' : 'articles'}.`;
    });
  });
}

const articleRoot = document.querySelector('[data-article-root]');
const articleContent = document.querySelector('[data-article-content]');
const readingProgress = document.querySelector('[data-reading-progress] span');
if (articleRoot && articleContent) {
  const words = (articleContent.textContent.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;
  const readingMinutes = Math.max(1, Math.ceil(words / 220));
  document.querySelectorAll('[data-current-reading-time]').forEach((item) => {
    item.textContent = `${readingMinutes} min read`;
  });

  const tocList = document.querySelector('[data-article-toc]');
  const headings = [...articleContent.querySelectorAll('h2')].filter((heading) => !heading.closest('.article-cta, .article-sources'));
  const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
  const usedIds = new Set();
  headings.forEach((heading, index) => {
    let id = heading.id || slugify(heading.textContent) || `section-${index + 1}`;
    const baseId = id;
    let suffix = 2;
    while (usedIds.has(id)) id = `${baseId}-${suffix++}`;
    heading.id = id;
    usedIds.add(id);
    if (tocList) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${id}`;
      link.textContent = heading.textContent;
      item.append(link);
      tocList.append(item);
    }
  });

  const tocLinks = [...document.querySelectorAll('[data-article-toc] a')];
  if ('IntersectionObserver' in window && headings.length) {
    const activeObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!visible) return;
      tocLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${visible.target.id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });
    headings.forEach((heading) => activeObserver.observe(heading));
  }

  const tocDisclosure = document.querySelector('[data-article-toc-disclosure]');
  if (tocDisclosure) {
    const mobileToc = window.matchMedia('(max-width: 900px)');
    const setTocState = () => { tocDisclosure.open = !mobileToc.matches; };
    setTocState();
    mobileToc.addEventListener?.('change', setTocState);
  }

  let progressFrame = 0;
  const updateReadingProgress = () => {
    const articleTop = articleContent.getBoundingClientRect().top + window.scrollY;
    const readableDistance = Math.max(1, articleContent.offsetHeight - window.innerHeight * 0.35);
    const progress = Math.min(1, Math.max(0, (window.scrollY - articleTop + window.innerHeight * 0.2) / readableDistance));
    if (readingProgress) readingProgress.style.transform = `scaleX(${progress})`;
    const percent = document.querySelector('[data-reading-percent]');
    if (percent) percent.textContent = `${Math.round(progress * 100)}% read`;
    const backToTop = document.querySelector('[data-back-to-top]');
    if (backToTop) backToTop.classList.toggle('is-visible', progress > 0.16);
    progressFrame = 0;
  };
  const requestProgressUpdate = () => {
    if (!progressFrame) progressFrame = requestAnimationFrame(updateReadingProgress);
  };
  updateReadingProgress();
  window.addEventListener('scroll', requestProgressUpdate, { passive: true });
  window.addEventListener('resize', requestProgressUpdate);

  document.querySelector('[data-back-to-top]')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

document.querySelectorAll('.service-accordion-trigger').forEach((trigger) => {
  const panelId = trigger.getAttribute('aria-controls');
  const panel = panelId ? document.getElementById(panelId) : null;
  const item = trigger.closest('.service-accordion-item');
  if (!panel || !item) return;

  trigger.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!open));
    panel.setAttribute('aria-hidden', String(open));
    item.classList.toggle('is-open', !open);
  });
});
