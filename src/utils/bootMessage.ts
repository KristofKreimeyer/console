/* eslint-disable no-useless-escape */
export const asciiLogo = [
  "  ██╗  ██╗███████╗██╗████████╗ ██████╗  ██████╗ ███████╗",
  "  ██║ ██╔╝██╔════╝██║╚══██╔══╝██╔═══██╗██╔══██╗██╔════╝",
  "  █████╔╝ █████╗  ██║   ██║   ██║   ██║██████╔╝█████╗  ",
  "  ██╔═██╗ ██╔══╝  ██║   ██║   ██║   ██║██╔═══╝ ██╔══╝  ",
  "  ██║  ██╗███████╗██║   ██║   ╚██████╔╝██║     ███████╗",
  "  ╚═╝  ╚═╝╚══════╝╚═╝   ╚═╝    ╚═════╝ ╚═╝     ╚══════╝",
  "                                                      ",
  "Kristof Kreimeyer - Custom Terminal Environment",
  "--------------------------------------------------------",
];

export const bootMessages = [
  "Initializing system... [                    ] 0% (Please wait)",
  "Checking memory... OK [█                   ] 10% (Fast scan mode)",
  "Loading kernel modules... [███                 ] 20% (Verifying signatures)",
  "Detecting hardware... [█████             ] 30% (Enumerating devices)",
  "Mounting file system... [███████           ] 40% (Applying permissions)",
  "Starting services... [█████████         ] 50% (Launching background processes)",
  "Applying system configurations... [██████████        ] 60% (Tuning performance)",
  "Verifying network settings... Connected [███████████       ] 70% (IP: 192.168.1.42)",
  "Loading user preferences... [████████████      ] 80% (Restoring session)",
  "Checking disk integrity... No errors found [█████████████     ] 90% (Disk utilization: 35%)",
  "Updating security policies... Up to date [██████████████    ] 95% (Checking patches)",
  "Scanning for external devices... None detected [███████████████   ] 98% (No USB found)",
  "Boot process finalized... [████████████████] 100% (System ready)",
  "System ready. Welcome!",
];

export const getBootDelay = () => Math.floor(Math.random() * 500) + 300;
