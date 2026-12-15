// Shared interface icons, drawn to match the original WheelSafe phone screens.
function wheelSafeIcon(name) {
  const shapes = {
    calendar: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.2 5h17.6A1.7 1.7 0 0 1 22.5 6.7v14.6a1.7 1.7 0 0 1-1.7 1.7H3.2a1.7 1.7 0 0 1-1.7-1.7V6.7A1.7 1.7 0 0 1 3.2 5Zm.3 5v11h17V10Z"/><rect x="6" y="2" width="3" height="6" rx="1" fill="white" stroke-width="1.7"/><rect x="15" y="2" width="3" height="6" rx="1" fill="white" stroke-width="1.7"/>',
    history: '<circle cx="12" cy="12" r="9.35" stroke-width="1.9"/><path d="M15.9 15.4A5.35 5.35 0 1 1 9.1 8.5M9.1 8.5v3.35M9.1 8.5h3.35" stroke-width="2.1"/>',
    team: '<ellipse cx="7.55" cy="7.45" rx="2.65" ry="3.25"/><ellipse cx="16.35" cy="7" rx="3.2" ry="3.7"/><path d="M2.1 20c.35-3.8 2.55-6.25 5.65-6.25 1.85 0 3.4.7 4.5 2.05M9.65 20.35c.35-4.45 2.95-7.3 6.7-7.3s6.35 2.85 6.7 7.3Z" stroke-width="1.8"/>',
    warning: '<path d="M10.4 3.6a1.8 1.8 0 0 1 3.2 0l8 14.7a1.8 1.8 0 0 1-1.6 2.6H4a1.8 1.8 0 0 1-1.6-2.6Z"/><path d="M12 8v5.7"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/>',
    document: '<path d="M13.5 2.5H6A2 2 0 0 0 4 4.5v15A2 2 0 0 0 6 21.5h12a2 2 0 0 0 2-2v-10Z"/><path d="M13.5 2.5V9.5H20M8 14h8M8 17.5h8"/>',
    book: '<path d="M12 5.2C8.6 2.3 5.1 2.8 2 4.1v16.2c3.5-1.5 6.7-1.4 10 1 3.3-2.4 6.5-2.5 10-1V4.1c-3.1-1.3-6.6-1.8-10 1.1ZM12 5.2v16.1"/>',
    palette: '<path d="M12 2.8c-5.4 0-9.8 3.8-9.8 8.7s4.1 9.1 9.4 9.1h1.3c1.7 0 2.4-1.7 1.5-3-.9-1.3-.6-2.6 1.3-2.6h1.7c3.4 0 4.4-2.7 4.4-5.1 0-4.2-4.5-7.1-9.8-7.1Z"/><circle cx="7" cy="9.5" r="1"/><circle cx="11" cy="6.7" r="1"/><circle cx="16" cy="7.4" r="1"/><circle cx="6.5" cy="14.2" r="1"/>',
    message: '<path d="M6.8 21v-5H4.5A2.5 2.5 0 0 1 2 13.5v-9A2.5 2.5 0 0 1 4.5 2h15A2.5 2.5 0 0 1 22 4.5v9a2.5 2.5 0 0 1-2.5 2.5h-7.1Z"/>',
    microphone: '<rect x="8.4" y="1.6" width="7.2" height="13.2" rx="3.6" fill="currentColor" stroke="none"/><path d="M5.3 10.7v1.2a6.7 6.7 0 0 0 13.4 0v-1.2M12 18.6v3.5M8.5 22.1h7"/>',
    bulb: '<path d="M8.3 16.8v-1.2c0-1.7-2.4-3.5-2.4-6.9a6.1 6.1 0 0 1 12.2 0c0 3.4-2.4 5.2-2.4 6.9v1.2ZM8.5 19.5h7M10 22h4"/>',
    camera: '<path d="m8 5 1.5-2h5L16 5h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><circle cx="12" cy="12.8" r="4"/>',
    left: '<path d="m15.5 3.5-8.5 8.5 8.5 8.5" stroke-width="2.4"/>',
    right: '<path d="m8.5 3.5 8.5 8.5-8.5 8.5" stroke-width="2.4"/>',
    down: '<path d="m5 8.5 7 7 7-7" stroke-width="2.5"/>',
    check: '<path d="m5.2 12.2 4.5 4.7 9.1-10" stroke-width="2.5"/>',
    external: '<path d="M7 5h12v12M19 5 5 19"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
    signal: '<g fill="currentColor" stroke="none"><rect x="2" y="15" width="4" height="7" rx="1"/><rect x="7.5" y="11" width="4" height="11" rx="1"/><rect x="13" y="6" width="4" height="16" rx="1"/><rect x="18.5" y="2" width="4" height="20" rx="1"/></g>',
    wifi: '<path d="M2 8.5a16 16 0 0 1 20 0M5.7 12.5a10.5 10.5 0 0 1 12.6 0M9.2 16.3a4.7 4.7 0 0 1 5.6 0" stroke-width="2.8"/><circle cx="12" cy="20" r="1.3" fill="currentColor" stroke="none"/>',
    battery: '<rect x="1" y="6" width="19" height="12" rx="3" stroke-width="1.4"/><path d="M22 10v4" stroke-width="2"/><rect x="3" y="8" width="15" height="8" rx="1.5" fill="currentColor" stroke="none"/>'
  };
  return `<svg class="ws-icon ws-icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${shapes[name] || shapes.document}</svg>`;
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-ws-icon]').forEach(element => {
    element.innerHTML = wheelSafeIcon(element.dataset.wsIcon);
  });
  const viewSwitch = document.querySelector('.web-mobile-switch');
  if (viewSwitch) viewSwitch.innerHTML = `Mobile app view ${wheelSafeIcon('external')}`;
});
