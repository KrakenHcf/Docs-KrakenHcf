import { SanctionSection } from "@shared/schema";

export const sanctionsData: SanctionSection[] = [
  {
    name: "Chat",
    id: "chat",
    categories: [
      {
        title: "FLOOD / SPAM",
        icon: "MessageSquare",
        sanctions: [
          { infraction: "Flood #1", punishment: "Mute", duration: "15m", responsible: "Helper" },
          { infraction: "Flood #2", punishment: "Mute", duration: "1h", responsible: "Helper" },
          { infraction: "Flood #3", punishment: "Mute", duration: "6h", responsible: "Helper" },
          { infraction: "Spam repetitivo o mensajes vacíos", punishment: "Mute", duration: "30m", responsible: "Helper" },
          { infraction: "Spam de comandos (/helpop, /report)", punishment: "Mute", duration: "1h", responsible: "Helper" },
        ],
      },
      {
        title: "MAYÚSCULAS (CAPS)",
        icon: "Type",
        sanctions: [
          { infraction: "Caps #1", punishment: "Advertencia verbal", duration: "-", responsible: "Trial-Helper" },
          { infraction: "Caps #2", punishment: "Mute", duration: "15m", responsible: "Helper" },
          { infraction: "Caps #3", punishment: "Mute", duration: "1h", responsible: "Helper" },
        ],
      },
      {
        title: "TOXICIDAD / INSULTOS / LENGUAJE",
        icon: "AlertTriangle",
        sanctions: [
          { infraction: "Toxicidad #1", punishment: "Mute", duration: "2h", responsible: "Helper" },
          { infraction: "Toxicidad #2", punishment: "Mute", duration: "12h", responsible: "Helper" },
          { infraction: "Toxicidad #3", punishment: "Tempban", duration: "1d", responsible: "Mod" },
          { infraction: "Insultos graves / racismo / homofobia", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
      {
        title: "PROVOCACIÓN Y TROLL",
        icon: "Theater",
        sanctions: [
          { infraction: "Provocación leve", punishment: "Advertencia", duration: "-", responsible: "Helper" },
          { infraction: "Provocación reiterada", punishment: "Mute", duration: "2h", responsible: "Helper" },
          { infraction: "Trolling o intento de conflicto", punishment: "Tempban", duration: "1d", responsible: "Mod" },
        ],
      },
      {
        title: "PUBLICIDAD / SPAM DE OTROS SERVERS",
        icon: "Megaphone",
        sanctions: [
          { infraction: "Mención leve (no intencional)", punishment: "Mute", duration: "1h", responsible: "Helper" },
          { infraction: "Publicidad intencional", punishment: "Tempban", duration: "3d", responsible: "Mod" },
          { infraction: "Publicidad masiva o invitaciones Discord", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
      {
        title: "CONTENIDO INAPROPIADO (NSFW / RELIGIÓN / POLÍTICA)",
        icon: "Ban",
        sanctions: [
          { infraction: "Contenido inapropiado leve", punishment: "Mute", duration: "6h", responsible: "Helper" },
          { infraction: "Contenido NSFW", punishment: "Tempban", duration: "3d", responsible: "Mod" },
          { infraction: "Contenido extremo / ofensivo", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
      {
        title: "FALTAS DE RESPETO A STAFF / JUGADORES",
        icon: "User",
        sanctions: [
          { infraction: "Insulto leve a staff", punishment: "Mute", duration: "6h", responsible: "Helper" },
          { infraction: "Faltas reiteradas", punishment: "Tempban", duration: "2d", responsible: "Mod" },
          { infraction: "Insulto grave / amenazas", punishment: "Ban", duration: "7d", responsible: "Mod+" },
        ],
      },
      {
        title: "SUPLANTACIÓN / NOMBRES / SKINS INADECUADAS",
        icon: "Palette",
        sanctions: [
          { infraction: "Nick inapropiado", punishment: "Kick", duration: "-", responsible: "Helper" },
          { infraction: "Skin inapropiada", punishment: "Kick", duration: "-", responsible: "Helper" },
          { infraction: "Suplantación de staff", punishment: "Tempban", duration: "7d", responsible: "Mod" },
          { infraction: "Reincidencia", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
    ],
  },
  {
    name: "PVP",
    id: "pvp",
    categories: [
      {
        title: "USO DE HACKS / CHEATS",
        icon: "Swords",
        sanctions: [
          { infraction: "KillAura / Reach / Velocity / AimAssist", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
          { infraction: "Autoclicker / macros", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
          { infraction: "AntiKB / Fly / Glide / Speed", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
          { infraction: "Vape / Rise / Ghost clients", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
          { infraction: "Desconectarse durante SS", punishment: "Ban", duration: "30d", responsible: "Mod+" },
        ],
      },
      {
        title: "SCREENSHARE / FREEZE",
        icon: "Camera",
        sanctions: [
          { infraction: "Negarse a SS", punishment: "Ban", duration: "30d", responsible: "Mod+" },
          { infraction: "Encontrado cheat", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
          { infraction: "SS manipulada", punishment: "Ban permanente", duration: "Permanente", responsible: "Admin" },
          { infraction: "Evasión durante SS (alts o VPN)", punishment: "IP Ban", duration: "Permanente", responsible: "Admin" },
        ],
      },
      {
        title: "HACKS ESPECÍFICOS DE KITMAP",
        icon: "Target",
        sanctions: [
          { infraction: "AutoPot / AutoSoup / AutoClick", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
          { infraction: "FastBow / NoSlow / Regen", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
          { infraction: "X-Ray (revisión en logs)", punishment: "Ban permanente", duration: "Permanente", responsible: "Admin" },
        ],
      },
    ],
  },
  {
    name: "Juego",
    id: "juego",
    categories: [
      {
        title: "ABUSO DE BUGS",
        icon: "Bug",
        sanctions: [
          { infraction: "Bug menor (bloques invisibles, glitch)", punishment: "Tempban", duration: "1d", responsible: "Mod" },
          { infraction: "Bug medio (bloqueo de zonas, invisibilidad intencional)", punishment: "Tempban", duration: "7d", responsible: "Mod+" },
          { infraction: "Bug grave (crash o exploit de daño)", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
      {
        title: "TRAMPAS EN EVENTOS",
        icon: "Tent",
        sanctions: [
          { infraction: "Entrar sin permiso al evento", punishment: "Kick", duration: "-", responsible: "Helper" },
          { infraction: "Golpear fuera de zona permitida", punishment: "Tempban", duration: "1d", responsible: "Mod" },
          { infraction: "Hacer team o cross-teaming", punishment: "Tempban", duration: "3d", responsible: "Mod" },
          { infraction: "Uso de macros / scripts en evento", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
      {
        title: "TP / ARENAS / BASES",
        icon: "Globe",
        sanctions: [
          { infraction: "TP trap leve", punishment: "Advertencia", duration: "-", responsible: "Helper" },
          { infraction: "TP trap intencional", punishment: "Tempban", duration: "2d", responsible: "Mod" },
          { infraction: "Glitch o bug para matar jugadores", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
      {
        title: "AFK FARMING / MACROS",
        icon: "Bot",
        sanctions: [
          { infraction: "AFK Kill / AFK Pots / macros de autoclick", punishment: "Tempban", duration: "7d", responsible: "Mod" },
          { infraction: "Reincidencia", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
      {
        title: "STREAM SNIPING / GHOSTING",
        icon: "Radio",
        sanctions: [
          { infraction: "Sniping leve", punishment: "Advertencia", duration: "-", responsible: "Helper" },
          { infraction: "Sniping confirmado", punishment: "Tempban", duration: "7d", responsible: "Mod" },
          { infraction: "Ghosting (compartir ubicación / callout)", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
      {
        title: "CROSS TEAMING / TEAMING EXCESIVO",
        icon: "Users",
        sanctions: [
          { infraction: "Teaming #1 (leve)", punishment: "Advertencia", duration: "-", responsible: "Helper" },
          { infraction: "Teaming #2 (reincidencia)", punishment: "Tempban", duration: "1d", responsible: "Mod" },
          { infraction: "Teaming abusivo / con ventaja", punishment: "Ban", duration: "7d", responsible: "Mod+" },
        ],
      },
      {
        title: "FOCUS INTENCIONAL",
        icon: "Crosshair",
        sanctions: [
          { infraction: "Focus en jugadores específicos para arruinar su experiencia", punishment: "Tempban", duration: "3d", responsible: "Mod" },
          { infraction: "Focus coordinado (staff o teams)", punishment: "Ban", duration: "14d", responsible: "Mod+" },
        ],
      },
      {
        title: "KILL BOOSTING",
        icon: "TrendingUp",
        sanctions: [
          { infraction: "Acuerdos para inflar estadísticas", punishment: "Tempban", duration: "3d", responsible: "Mod" },
          { infraction: "Uso de cuentas alternas", punishment: "Ban permanente", duration: "Permanente", responsible: "Mod+" },
        ],
      },
    ],
  },
  {
    name: "Seguridad",
    id: "seguridad",
    categories: [
      {
        title: "USO DE VPN / PROXY",
        icon: "Lock",
        sanctions: [
          { infraction: "VPN detectada", punishment: "Kick", duration: "-", responsible: "Helper" },
          { infraction: "Reincidencia o evasión", punishment: "Tempban", duration: "3d", responsible: "Mod" },
          { infraction: "VPN usada para evadir bans", punishment: "IP Ban", duration: "Permanente", responsible: "Admin" },
        ],
      },
      {
        title: "EVASIÓN DE SANCIONES",
        icon: "DoorClosed",
        sanctions: [
          { infraction: "Evasión leve", punishment: "Tempban", duration: "7d", responsible: "Mod+" },
          { infraction: "Evasión grave (alts o IPs)", punishment: "IP Ban", duration: "Permanente", responsible: "Admin" },
          { infraction: "Reincidencia", punishment: "Blacklist", duration: "Permanente", responsible: "Manager" },
        ],
      },
      {
        title: "AMENAZAS / ATAQUES",
        icon: "Bomb",
        sanctions: [
          { infraction: "Amenaza leve", punishment: "Tempban", duration: "3d", responsible: "Mod" },
          { infraction: "Amenaza DDoS o IRL", punishment: "Blacklist", duration: "Permanente", responsible: "Manager" },
          { infraction: "Ataque confirmado", punishment: "IP Ban + Blacklist", duration: "Permanente", responsible: "Co-Owner / Owner" },
        ],
      },
    ],
  },
  {
    name: "Externo",
    id: "externo",
    categories: [
      {
        title: "CONDUCTA FUERA DEL SERVIDOR",
        icon: "Earth",
        sanctions: [
          { infraction: "Toxicidad en Discord (relacionada con KrakenHCF)", punishment: "Mute / Kick", duration: "Variable", responsible: "Helper" },
          { infraction: "Compartir IPs / Doxxing", punishment: "Blacklist", duration: "Permanente", responsible: "Manager" },
          { infraction: "Filtrar proyectos, plugins o datos", punishment: "Expulsión del staff + Blacklist", duration: "Permanente", responsible: "Owner" },
          { infraction: "Abusar del nombre del servidor en otros chats", punishment: "Advertencia", duration: "-", responsible: "Admin" },
        ],
      },
    ],
  },
  {
    name: "Staff",
    id: "staff",
    categories: [
      {
        title: "ABUSO DE PERMISOS",
        icon: "Shield",
        sanctions: [
          { infraction: "Usar /ban o /mute sin pruebas", punishment: "Advertencia", duration: "-", responsible: "Admin" },
          { infraction: "Teleportarse sin razón válida", punishment: "Suspensión", duration: "3d", responsible: "Manager" },
          { infraction: "Abuso reiterado", punishment: "Demote", duration: "-", responsible: "Manager / Co-Owner" },
        ],
      },
      {
        title: "INACTIVIDAD",
        icon: "Timer",
        sanctions: [
          { infraction: "Inactividad sin aviso (7d)", punishment: "Advertencia", duration: "-", responsible: "Admin" },
          { infraction: "Inactividad prolongada (14d)", punishment: "Demote", duration: "-", responsible: "Manager" },
        ],
      },
      {
        title: "FALTA DE RESPETO ENTRE STAFF",
        icon: "UserX",
        sanctions: [
          { infraction: "Insulto leve", punishment: "Advertencia", duration: "-", responsible: "Admin" },
          { infraction: "Conflictos internos", punishment: "Suspensión", duration: "-", responsible: "Manager" },
          { infraction: "Amenaza o falta grave", punishment: "Expulsión", duration: "-", responsible: "Co-Owner" },
        ],
      },
      {
        title: "FILTRACIÓN DE INFORMACIÓN",
        icon: "Folder",
        sanctions: [
          { infraction: "Filtración leve (captura sin intención)", punishment: "Advertencia", duration: "-", responsible: "Admin" },
          { infraction: "Filtración grave (datos internos)", punishment: "Expulsión + Blacklist", duration: "Permanente", responsible: "Owner" },
        ],
      },
      {
        title: "CONDUCTA EN REUNIONES",
        icon: "ClipboardList",
        sanctions: [
          { infraction: "No asistir sin justificar", punishment: "Advertencia", duration: "-", responsible: "Admin" },
          { infraction: "Interrumpir / actitud negativa", punishment: "Advertencia", duration: "-", responsible: "Manager" },
        ],
      },
    ],
  },
  {
    name: "Permisos",
    id: "permisos",
    categories: [
      {
        title: "PERMISOS RESUMIDOS POR RANGO",
        icon: "BarChart3",
        sanctions: [
          { infraction: "Trial-Helper", punishment: "Advertencias verbales y avisos leves", duration: "-", responsible: "-" },
          { infraction: "Helper", punishment: "Mutes, warns, kicks", duration: "-", responsible: "-" },
          { infraction: "Mod", punishment: "Tempbans (hasta 7 días)", duration: "-", responsible: "-" },
          { infraction: "Mod+", punishment: "Bans permanentes y SS", duration: "-", responsible: "-" },
          { infraction: "Admin", punishment: "IP bans y apelaciones", duration: "-", responsible: "-" },
          { infraction: "Platform Admin", punishment: "Manejo técnico y evasiones", duration: "-", responsible: "-" },
          { infraction: "Manager", punishment: "Blacklists y sanciones internas", duration: "-", responsible: "-" },
          { infraction: "Co-Owner", punishment: "Expulsiones de staff y control general", duration: "-", responsible: "-" },
          { infraction: "Owner", punishment: "Decisiones finales y revisiones globales", duration: "-", responsible: "-" },
        ],
      },
    ],
  },
];
