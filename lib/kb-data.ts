import { KBArticle } from "./types";

export const KB_ARTICLES: KBArticle[] = [
  {
    id: "wifi-not-connecting",
    title: "Wi-Fi won't connect or keeps dropping",
    category: "Network & Wi-Fi",
    summary:
      "Fix devices that can't join campus Wi-Fi, or that connect and then disconnect repeatedly.",
    keywords: [
      "wifi", "wi-fi", "wireless", "network", "internet", "connect", "disconnect",
      "drop", "signal", "router", "no internet", "can't connect", "cannot connect",
    ],
    steps: [
      "Turn Wi-Fi off and on again on your device, then forget the campus network and rejoin it.",
      "Confirm you're using the correct network name (SSID) for your building — not a neighbouring hotspot.",
      "Check the date and time on your device are correct; a wrong clock can block secure Wi-Fi logins.",
      "Move closer to an access point — thick walls and lift shafts weaken the signal fastest.",
      "Restart your device fully (not just sleep) if it still won't authenticate.",
      "Still stuck? Note your device type, building, and room number — this speeds up the fix.",
    ],
    icon: "wifi",
    videoQuery: "how to fix wifi that keeps disconnecting",
  },
  {
    id: "password-reset",
    title: "Forgot password or account locked out",
    category: "Software & Accounts",
    summary: "Reset a forgotten password or unlock an account after too many failed attempts.",
    keywords: [
      "password", "reset", "locked", "lockout", "login", "log in", "sign in",
      "account", "forgot", "credentials", "access denied",
    ],
    steps: [
      "Wait 15 minutes if you were locked out by repeated failed attempts — lockouts clear automatically.",
      "Use the self-service password reset link on the login page with your registered personal email or phone.",
      "Choose a new password with at least 8 characters, mixing letters, numbers and a symbol.",
      "Update the saved password on your phone and any other device once it's changed.",
      "If self-service reset isn't available for your account type, a ticket lets an ICT staff member verify your identity and reset it manually.",
    ],
    icon: "lock",
    videoQuery: "how to do a self service password reset",
  },
  {
    id: "printer-not-printing",
    title: "Printer not printing or shows offline",
    category: "Printing",
    summary: "Get a shared or desk printer printing again when jobs stall or the printer shows offline.",
    keywords: [
      "printer", "print", "printing", "offline", "paper jam", "toner", "queue",
      "not printing", "won't print",
    ],
    steps: [
      "Check the printer's screen for an error (paper jam, low toner, out of paper) and clear it.",
      "Confirm the printer is powered on and connected to the network, not just idle.",
      "On your computer, open the print queue and cancel any stuck jobs, then resend the document.",
      "Remove and re-add the printer if it still shows offline after a queue clear.",
      "For jams: gently pull paper in the direction it normally feeds, never backwards — this avoids damaging the rollers.",
    ],
    icon: "printer",
    videoQuery: "how to fix a printer stuck offline",
  },
  {
    id: "slow-computer",
    title: "Computer is very slow or freezing",
    category: "Hardware",
    summary: "Speed up a sluggish desktop or laptop before assuming it needs a technician.",
    keywords: [
      "slow", "freeze", "freezing", "hang", "lag", "crash", "not responding",
      "computer slow", "laptop slow", "restart",
    ],
    steps: [
      "Restart the computer fully — this alone fixes the majority of slowdowns caused by memory build-up.",
      "Close browser tabs and programs you aren't using; each open tab uses memory.",
      "Check available storage space — a nearly-full disk slows the whole system down.",
      "Run the built-in disk cleanup or storage manager to clear temporary files.",
      "If a specific program always causes the freeze, note its name — that detail helps ICT diagnose faster.",
    ],
    icon: "cpu",
    videoQuery: "how to speed up a slow computer",
  },
  {
    id: "projector-no-signal",
    title: "Classroom projector or screen shows no signal",
    category: "Classroom AV",
    summary: "Get a lecture room projector, screen or HDMI connection working before class starts.",
    keywords: [
      "projector", "hdmi", "screen", "display", "no signal", "classroom",
      "lecture hall", "cable", "vga", "presentation",
    ],
    steps: [
      "Check the HDMI or VGA cable is firmly plugged into both the laptop and the wall or podium port.",
      "Switch the projector's input source to match the port you're using (HDMI 1, HDMI 2, VGA).",
      "On your laptop, press the display/duplicate-screen shortcut (often Fn + a function key) to force output.",
      "Let the projector fully warm up for 30 seconds after power-on before expecting an image.",
      "If the room uses a control panel, confirm the correct source is selected there, not just on the laptop.",
    ],
    icon: "projector",
    videoQuery: "how to connect a laptop to a classroom projector",
  },
  {
    id: "email-not-sending",
    title: "Email not sending, receiving, or syncing",
    category: "Email",
    summary: "Troubleshoot email that won't send, isn't receiving new messages, or won't sync on your phone.",
    keywords: [
      "email", "mail", "outlook", "gmail", "not sending", "not receiving",
      "sync", "attachment", "mailbox full", "bounce",
    ],
    steps: [
      "Check your inbox isn't full — a full mailbox silently blocks new mail from arriving.",
      "Confirm you have an active internet connection on the device.",
      "Remove and re-add the email account on your phone's mail app if syncing has stopped.",
      "Check attachments are under the size limit (typically 20–25MB); large files should be shared via a link instead.",
      "Search your junk/spam folder before assuming a message never arrived.",
    ],
    icon: "mail",
    videoQuery: "how to fix email not syncing on phone",
  },
  {
    id: "software-install",
    title: "Need software installed or it won't open",
    category: "Software & Accounts",
    summary: "Install approved software or fix a program that won't launch or keeps crashing.",
    keywords: [
      "install", "software", "app", "application", "won't open", "not opening",
      "crash", "update", "license", "activation",
    ],
    steps: [
      "Restart the computer, then try opening the program again — many launch failures clear after a reboot.",
      "Check for a pending software update; an interrupted update can leave a program unusable.",
      "Confirm you're using your correct institutional login for licensed software (not a personal account).",
      "Only install software from the approved software centre or catalogue on shared computers.",
      "For new installs on shared or lab computers, ICT approval keeps licensing and security in order — raise a ticket with the exact software name and version needed.",
    ],
    icon: "monitor",
    videoQuery: "how to fix a program that won't open on windows",
  },
];

export const CATEGORIES = Array.from(
  new Set(KB_ARTICLES.map((a) => a.category))
);
