import packageJson from "../../package.json";

export const asciiLogo = [
  "     __  __     _       _        _                                 ",
  "    / / / /__  (_)___  (_)___   (_)___ ___  ___  ___   __ _  ___  ",
  "   / /_/ / _ / / __ / / __  / / __ `__ / _ / _  / _` |/ _  ",
  "  / __  /  __/ / /_/ / / /_/ // / / / / / /  __/  __/ (_| |  __/ ",
  " /_/ /_/___/_/ .___/_/ .___//_/_/ /_/ /_/___/___/ __, |___/  ",
  "             /_/     /_/                         |___/            ",
];

export const bootMessages = [
  `BIOS Version ${packageJson.version}`,
  "Initializing system...",
  "Checking memory... OK",
  "Loading kernel modules...",
  "Detecting hardware...",
  "Mounting file system...",
  "Starting services...",
  "System ready. Welcome!",
];
