//=============================================================================
//
//   ███████╗  █████╗  ██╗  ██╗  █████╗  ███╗   ██╗         ███╗   ███╗ ██████╗ 
//   ██╔════╝ ██╔══██╗ ██║  ██║ ██╔══██╗ ████╗  ██║         ████╗ ████║ ██╔══██╗
//   ███████╗ ███████║ ███████║ ███████║ ██╔██╗ ██║         ██╔████╔██║ ██║  ██║
//   ╚════██║ ██╔══██║ ██╔══██║ ██╔══██║ ██║╚██╗██║         ██║╚██╔╝██║ ██║  ██║
//   ███████║ ██║  ██║ ██║  ██║ ██║  ██║ ██║ ╚████║         ██║ ╚═╝ ██║ ██████╔╝
//   ╚══════╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝ ╚═╝  ╚═══╝         ╚═╝     ╚═╝ ╚═════╝ 
//                      ──
//   © SAHAN-MD OFC 2026 | MADE BY SAHAN DISSANAYAKA ❤️‍🔥 | ALL RIGHTS RESERVED!
//
//=============================================================================



/* ═══════════════════════════════════════════════════════════════════
   SAHAN-MD V3 — setting.js 🔐
   ─────────────────────────────────────────────────────────────────────────
   පහල තියෙන **value 2ක් විතරයි** මාරු කරන්න ඕන.

     SESSION_ID  → pair site එකෙන් number එක pair කරාම ඔයාගේ WhatsApp
                   inbox එකට message එකක් එනවා: `SAHANSID1:...` (mega හෝ base64).
                   ඒක මෙතන paste කරන්න.
     BOT_NUMBER  → මේ deploy එක කාගේ number එකද (94774527220 වගේ).
   ═══════════════════════════════════════════════════════════════════ */
const config = require('./lib/config');

module.exports = config.buildProxy({
  SESSION_ID: process.env.SESSION_ID || 'SAHANSID1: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', // මේ පොඩි ඉරි කෑලි දෙක ඇතුලේ Value දාන්න
  BOT_NUMBER: '94755476584', // මේ පොඩි ඉරි කෑලි දෙක ඇතුලේ Value දාන්න
});
