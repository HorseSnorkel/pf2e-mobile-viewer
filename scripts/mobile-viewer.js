Hooks.on('ready', async () => {
  // Detect tablet/mobile
  if (/Mobi|Android|iPhone|iPad|Tablet/i.test(navigator.userAgent)) {
    // Hide the canvas/map and navigation
    const canvas = document.getElementById('board');
    if (canvas) canvas.style.display = 'none';
    const nav = document.getElementById('navigation');
    if (nav) nav.style.display = 'none';

    // Show chat sidebar
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.style.display = '';

    // Auto-open character sheet for the current user
    const user = game.users.get(game.userId);
    const actor = user?.character;
    if (actor) actor.sheet.render(true, {focus: true});

    // Hide other UI elements for a cleaner look
    document.getElementById('players')?.style.setProperty('display', 'none');
    document.getElementById('hotbar')?.style.setProperty('display', 'none');
    document.getElementById('ui-top')?.style.setProperty('display', 'none');
    document.getElementById('ui-left')?.style.setProperty('display', 'none');
    document.getElementById('ui-right')?.style.setProperty('display', 'none');
    document.getElementById('ui-bottom')?.style.setProperty('display', 'none');
  }
});
