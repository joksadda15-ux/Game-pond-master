// FILE PATH: /site-config.js  (put directly in the main page of repo: pond master (game repo), no folder)
// (file: site-config.js) The only file you need to edit if the API address or bot name changes.
window.PM_CONFIG = {
  API_BASE: 'https://api.pondmaster.click', // address of your server (Render) - no slash at the end
  BOT: 'Pond_master_bot',                    // bot username (without @)
  APP: 'Play',                               // mini app short name from BotFather
  SUPPORT: 'https://t.me/Zero_team_Q_A',     // Support channel (Profile > Support)
  NEWS: 'https://t.me/team_zeroo',           // default link of the "Check in on our news channel" task (the admin can change it in the bot: Daily & Bonus)
  TASK_TOP: 0,                               // extra space (px) above the Tasks header if Telegram's Close bar still covers it, e.g. 56. 0 = automatic
  ADD_TASK: true,                            // Tasks page "Add Task" button: true = opens the Create Task (TON payment) page. Set false to show "coming soon" again
  LINKS: {                                   // channels shown at the bottom of the Profile page
    support: 'https://t.me/Zero_team_Q_A',
    payout: 'https://t.me/pond_master_payout',
    promo: 'https://t.me/Zero_Team_reedem',
    official: 'https://t.me/team_zeroo'
  }
};
