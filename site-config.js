// FILE PATH: /site-config.js  (put directly in the main page of repo: pond master (game repo), no folder)
// (file: site-config.js) The only file you need to edit if the API address or bot name changes.
window.PM_CONFIG = {
  API_BASE: 'https://api.pondmaster.click', // address of your server (Render) - no slash at the end
  BOT: 'Pond_master_bot',                    // bot username (without @)
  APP: 'Play',                               // mini app short name from BotFather
  ADSGRAM_BLOCK: '66537',                         // Adsgram block id from adsgram.ai (rewarded ad block). Used by the Feed shop ads + the Adsgram daily task
  ADSGRAM_POND_BLOCK: '',                        // Adsgram REWARD block for ponds 4-6 (its Reward URL ends with &type=pond). Empty = ADSGRAM_BLOCK is used
  ADSGRAM_TASK_BLOCK: 'task-66539',                    // Adsgram TASK block id (format task-123, only 1 per account). Empty = the Special Ad Task card is hidden
  GIGA_ID: '9776',                             // Giga Pub project id (dashboard of gigapub). Used by the Giga Pub daily task
  ADSGRAM_INT_BLOCK: 'int-66538',            // Adsgram INTERSTITIAL block id: one ad each time a fish is fed
  ADEXIUM_WID: 'c5508ad1-f83a-4b73-a363-c9d31286085f', // Adexium placement id (WID) for the Adexium daily task
  TURNSTILE_SITE_KEY: '0x4AAAAAAG4QvRFuI_nqu9aJ',                    // Cloudflare Turnstile SITE key (public). New players must pass this check. Empty = no check
  ADEXIUM_DEBUG: false,                      // true = Adexium shows TEST ads on every request. Use it once to check the integration, then set false
  GIGA_LINK: 'https://link.gigapub.tech/l/kdcx7j32',   // Giga Pub smart link (daily task, 2 times a day). Empty = task hidden
  PRIVACY: '',                               // optional full link of your Privacy Policy page. Empty = privacy.html next to index.html
  SUPPORT: 'https://t.me/Zero_team_Q_A',     // Support channel (Profile > Support)
  NEWS: 'https://t.me/team_zeroo',           // default link of the "Check in on our news channel" task (the admin can change it in the bot: Daily & Bonus)
  TASK_TOP: 0,                               // extra space (px) above the Tasks header if Telegram's Close bar still covers it, e.g. 56. 0 = automatic
  ADD_TASK: true,                            // Tasks page "Add Task" button: true = opens the Create Task (TON payment) page. Set false to show "coming soon" again
  LINKS: {                                   // channels shown at the bottom of the Profile page
    support: 'https://t.me/Zero_team_Q_A',
    payout: 'https://t.me/pond_master_pay',
    promo: 'https://t.me/Zero_Team_reedem',
    official: 'https://t.me/team_zeroo'
  }
};
