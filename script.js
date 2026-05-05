// ── SEARCH INDEX ──
const SEARCH_INDEX = [
  {
    page: "Home — Ethical Hacking",
    href: "index.html",
    keywords: ["ethical hacking", "authorization", "penetration testing", "pentest", "permission", "legal hacking", "white hat", "cybersecurity"]
  },
  {
    page: "01 — CLI",
    href: "cli.html",
    keywords: ["cli", "command line", "terminal", "bash", "shell", "ls", "cd", "pwd", "interface", "command prompt"]
  },
  {
    page: "02 — SSH",
    href: "ssh.html",
    keywords: ["ssh", "secure shell", "remote access", "encrypted", "port 22", "telnet", "authentication", "remote login"]
  },
  {
    page: "03 — Nmap",
    href: "nmap.html",
    keywords: ["nmap", "network mapper", "port scan", "scanning", "service detection", "sV", "open ports", "network discovery", "host"]
  },
  {
    page: "04 — Wireshark",
    href: "wireshark.html",
    keywords: ["wireshark", "packet", "packet capture", "traffic", "pcap", "sniffing", "http", "network traffic", "unencrypted", "protocol"]
  },
  {
    page: "05 — Hydra",
    href: "hydra.html",
    keywords: ["hydra", "brute force", "credential", "password", "wordlist", "rockyou", "dictionary attack", "login", "authentication testing"]
  },
  {
    page: "06 — Brute Force",
    href: "bruteforce.html",
    keywords: ["brute force", "dictionary attack", "account lockout", "rate limiting", "mfa", "multi factor", "defense", "credential attack", "password spray"]
  }
];

// Snippets for each page
const SNIPPETS = {
  "index.html": "Ethical hacking defined — authorization, intent, and why organizations hire pentesters.",
  "cli.html": "The command-line interface: speed, precision, and scripting power for security professionals.",
  "ssh.html": "Secure Shell: encrypted remote access, replacing plaintext protocols like Telnet.",
  "nmap.html": "Network Mapper: discovering hosts, open ports, and running service versions.",
  "wireshark.html": "Packet analyzer: capturing and reading live network traffic — including unencrypted credentials.",
  "hydra.html": "Credential brute-force tool: automated testing of username/password combinations. Ethics required.",
  "bruteforce.html": "Brute force vs dictionary attacks — and the three defenses every org should deploy."
};

// ── SEARCH LOGIC ──
const input = document.getElementById('search-input');
const results = document.getElementById('search-results');

if (input && results) {
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    results.innerHTML = '';

    if (q.length < 2) {
      results.classList.remove('active');
      return;
    }

    const matches = SEARCH_INDEX.filter(entry =>
      entry.keywords.some(k => k.includes(q)) ||
      entry.page.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      results.innerHTML = `<div class="no-results">No results for "${q}"</div>`;
    } else {
      matches.forEach(m => {
        const a = document.createElement('a');
        a.className = 'search-result-item';
        a.href = m.href;
        const highlighted = m.page.replace(new RegExp(`(${q})`, 'gi'), '<mark>$1</mark>');
        a.innerHTML = `<span class="res-page">${highlighted}</span><span class="res-snippet">${SNIPPETS[m.href]}</span>`;
        results.appendChild(a);
      });
    }

    results.classList.add('active');
  });

  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !results.contains(e.target)) {
      results.classList.remove('active');
    }
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      results.classList.remove('active');
      input.blur();
    }
  });
}

// ── ACTIVE NAV ──
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});
