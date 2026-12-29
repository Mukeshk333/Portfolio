// MEOW — the sandbox cat's brain.
// SB_KB entries: { id?, k:[keywords], a: answer fn(q) -> html string }
// Add entries here to feed the bot more knowledge.

import { DATA } from '../data/content.js';
import asset from './asset.js';

function sbLink(hash, label){
    return ' <a class="sb-link" href="' + hash + '">' + label + '</a>';
  }
  function sbDownload(file, label){
    var a = document.createElement("a");
    a.href = asset("media/" + file); a.download = file;
    document.body.appendChild(a); a.click(); a.remove();
    return '<span class="g">✓</span> downloading <b>' + label + '</b> …';
  }
  function sbProj(slugPrefix){
    for (var i = 0; i < DATA.projects.length; i++)
      if (DATA.projects[i]._slug.indexOf(slugPrefix) === 0) return DATA.projects[i];
    return null;
  }
  function sbLead(roleWord){
    for (var i = 0; i < DATA.leadership.length; i++)
      if (DATA.leadership[i].role.toLowerCase().indexOf(roleWord) !== -1) return DATA.leadership[i];
    return null;
  }

var SB_KB = [
    { id:"greeting", k:["hello","hey","hi","greetings","good morning","good evening"], a:function(){
      return 'Meow! 🐱 I\'m <b>Meow</b> — this terminal\'s resident cat, fed with Mukesh\'s portfolio, resume & LinkedIn. I nap on the keyboard but I never miss an alert. Ask me about <b>skills</b>, <b>projects</b>, <b>experience</b>, <b>certifications</b>, <b>education</b> or <b>contact</b> — or type <b>joke</b> and I\'ll purr one up.';
    }},
    { id:"cat", k:["meow","mew","purr","cat","kitty","nyan","mrrp","are you a cat","why a cat","cat bot"], a:function(){
      return 'Meow! 🐱 I\'m <b>Meow</b> — the sandbox cat. I guard this terminal from uninvited packets and I\'ve memorized every line of Mukesh\'s profile. I sleep 16 hours a day, yet I answer in under a second — efficient, like a good SOC. Ask about <b>skills</b>, <b>projects</b>, <b>certs</b>… or type <b>joke</b> and I\'ll purr one up.';
    }},
    { id:"sankalx", k:["sankalx","static analysis","file analyser","file analyzer"], a:function(){
      var p = sbProj("sankalx");
      return '<b>SANKALX INTEL 2.0</b> — his flagship work-in-progress: a static file analyser where <b>the report is the product</b>. Evidence-backed verdicts (5 levels), privacy by default (hashes only to VirusTotal), local-first, no accuracy claims until measured. PRD complete — Phase 2 build starting.' + sbLink("#/project/" + p._slug, "Read the roadmap →");
    }},
    { id:"ctf", k:["ctf","challenge","flag","capture the flag"], a:function(){
      var p = sbProj("ctf");
      return 'He authored <b>11 CTF challenges</b> for a college event — SOC log investigation (7 log sources), log correlation, PCAP packet filtering, stego (Flag of Country, Obscure Message), crypto (Secret Unlocked), file forensics (Zip-Lock), web (Easy-W1, BitsNBytes) — plus the event\'s CTF interface for flag submission & scoring.' + sbLink("#/project/" + p._slug, "See all 11 →");
    }},
    { id:"encryption", k:["encryption","image encrypt","matrix","cipher image"], a:function(){
      var p = sbProj("image-encryption");
      return '<b>Image Encryption using Matrix Scrambling</b> — key-based image protection: 1024-block modular padding, key-driven matrix permutations, and fully <b>lossless reconstruction</b> (decrypted image = original, pixel for pixel).' + sbLink("#/project/" + p._slug, "Full write-up →");
    }},
    { id:"treasurer", k:["treasurer","encryptix"], a:function(){
      var l = sbLead("treasurer");
      return 'He serves as <b>Treasurer of ENCRYPTIX</b> — the CSE (Cyber Security) association at MCET (Jun 2025 – Jun 2026): accounts, event budgets, sponsorships and financial reporting.' + sbLink("#/leadership/" + l._slug, "Full story →");
    }},
    { id:"classrep", k:["class rep","representative"], a:function(){
      var l = sbLead("class");
      return 'He was <b>Class Representative</b> at Dr. MCET for <b>1 yr 9 mos</b> (Sep 2023 – May 2025) — the bridge between classmates and faculty: coordination, communication, organizing class activities.' + sbLink("#/leadership/" + l._slug, "Full story →");
    }},
    { k:["achievement","achievements","award","awards","accomplishment","accomplishments","milestone","highlights","best moment"], a:function(){
      return '<b>Highlights:</b> CGPA <b>8.67/10</b> · NPTEL Java <b>ELITE</b> (73%) · HSC <b>90.66%</b> · <b>7 certifications</b> · <b>11 CTF challenges</b> authored · 2 security internships · 2 leadership roles (Treasurer 1 yr+, Class Rep 1 yr 9 mos).';
    }},
    { k:["goal","goals","ambition","future","career","career plan","dream","aspiration","long term","long-term","5 years","five years","next step"], a:function(){
      return 'Short-term: land a <b>SOC / Security Analyst</b> role and master the alert queue. Longer term: grow into <b>threat detection &amp; hunting</b> — the mindset already visible in his SANKALX PRD.' + sbLink("#about", "his objective →");
    }},
    { k:["isc2","certified in cybersecurity"], a:function(){
      return '<b>Official ISC2 CC Online Self-Paced Training</b> — completed Oct 2023. The official course track for ISC2\'s <b>Certified in Cybersecurity</b> entry-level certification: security principles, risk, access control, network security.' + sbLink("#certs", "all certs →");
    }},
    { k:["nptel","elite","iit kharagpur","iit"], a:function(){
      return 'Two NPTEL certifications (IIT Kharagpur · MoE, Govt. of India):<br><b>Programming In Java</b> — Jan–Apr 2025 · <b>ELITE</b> tag · consolidated 73%<br><b>Ethical Hacking</b> — Jul–Oct 2025 · 12-week course · 58%.' + sbLink("#certs", "all certs →");
    }},
    { k:["aws"], a:function(){
      return '<b>AWS Security Fundamentals (Second Edition)</b> — AWS Training &amp; Certification, completed Aug 17, 2025. Cloud security foundations on AWS.' + sbLink("#certs", "all certs →");
    }},
    { k:["fortinet"], a:function(){
      return '<b>Cybersecurity and Cloud Fundamentals 1.0</b> — Fortinet Training Institute, completed Jul 2026. Network security + cloud fundamentals from a leading firewall vendor.' + sbLink("#certs", "all certs →");
    }},
    { k:["ceh","certified ethical hacker"], a:function(){
      return '<b>Certified Ethical Hacker (CEH) complete course</b> — LinkedIn Learning, Oct 2025 · <b>19h 19m</b> covering ethical hacking &amp; cybersecurity.' + sbLink("#certs", "all certs →");
    }},
    { k:["cambridge english"], a:function(){
      return '<b>Linguaskill Business</b> — Cambridge English, May 2024 · CEFR <b>B1</b> (avg 144): Listening 141 · Reading 139 · Speaking 159 · Writing 135.';
    }},
    { k:["wireshark","pcap analysis","packet analysis"], a:function(){
      return '<b>Wireshark</b> — packet capture &amp; network traffic inspection. He knows it from both sides: solving PCAP forensics and <b>authoring</b> the Packet Filtering challenge (2 PCAPs + answer key).' + sbLink("#/project/ctf-challenges", "the challenges →");
    }},
    { k:["siem","splunk","wazuh","security monitoring","log monitoring","event viewer","logs","log sources"], a:function(){
      return '<b>SIEM concepts</b> — Splunk · Wazuh · Windows Event Viewer · log monitoring · alert triage · threat detection. The core of his SOC training — he even designed a <b>SOC Log Investigation challenge</b> around 7 real log sources: DNS, EDR, firewall, proxy, Windows, Linux auth and file access.' + sbLink("#skills", "skills →");
    }},
    { k:["burp","burp suite"], a:function(){
      return '<b>Burp Suite</b> — web application security testing: intercepting proxy, request manipulation, web flaw discovery. Pairs with the web challenges he authored (Easy-W1, BitsNBytes).';
    }},
    { k:["nmap"], a:function(){
      return '<b>Nmap</b> — network reconnaissance &amp; service enumeration. Used hands-on in <b>both internships</b> (Redynox &amp; Training Trains) and in authoring his network CTF challenges.';
    }},
    { k:["vapt","vulnerability assessment","pen test","pentest","penetration testing","vulnerability"], a:function(){
      return '<b>VAPT exposure</b> — the authorized vulnerability-assessment workflow from his Redynox internship: Nmap reconnaissance → identifying misconfigurations → documenting findings with evidence, impact &amp; remediation.' + sbLink("#/internship/cyber-security-intern-redynox-cybersecurity-solutions", "internship →");
    }},
    { k:["incident response","ir fundamentals","incident"], a:function(){
      return '<b>Incident Response fundamentals</b> — triage → containment → evidence → reporting, from coursework and training programs. His SOC Log Investigation challenge simulates exactly this investigation flow.';
    }},
    { k:["network","networking","tcp","tcp/ip","traffic analysis"], a:function(){
      return '<b>Networking:</b> TCP/IP fundamentals · network traffic analysis · firewall &amp; proxy log reading · PCAP forensics with Wireshark. Strong enough to <b>teach</b> — he authored the network-forensics CTF challenges.' + sbLink("#skills", "skills →");
    }},
    { k:["linux","windows","operating system"], a:function(){
      return '<b>Windows &amp; Linux</b> — administration fundamentals, Windows Event Viewer, and Linux authentication logs. Both OS log types appear in the SOC challenge he designed.';
    }},
    { k:["redynox"], a:function(){
      return '<b>Cyber Security Intern @ Redynox Cybersecurity Solutions</b> (Jul 2025): authorized network reconnaissance, vulnerability assessments with Nmap, identifying security misconfigurations, and evidence-based findings documentation.' + sbLink("#/internship/cyber-security-intern-redynox-cybersecurity-solutions", "full write-up →");
    }},
    { k:["training trains","erode"], a:function(){
      return '<b>Cybersecurity Trainee @ Training Trains Software Technologies, Erode</b> (Jun 2025): ethical hacking foundations, network security, Nmap scanning &amp; service enumeration, attack-vector study.' + sbLink("#/internship/cybersecurity-trainee-training-trains-software-technologies-erode", "full write-up →");
    }},
    { k:["packet filtering","pcap","packets"], a:function(){
      return '<b>Packet Filtering</b> — his network-forensics CTF challenge: two PCAP captures, players isolate the malicious traffic using display filters. Ships with an answer key.<br><a class="sb-link" href="https://github.com/Mukeshk333/Packet-Filtering" target="_blank" rel="noopener">github.com/Mukeshk333/Packet-Filtering →</a>';
    }},
    { k:["zip lock","ziplock","zip"], a:function(){
      return '<b>Zip-Lock</b> — the archive-forensics CTF challenge: crack the locked ZIP to reach the hidden flag.<br><a class="sb-link" href="https://github.com/Mukeshk333/Zip-Lock" target="_blank" rel="noopener">github.com/Mukeshk333/Zip-Lock →</a>';
    }},
    { k:["stego","steganography","flag of country","obscure message","earth.png","hidden image"], a:function(){
      return 'Two steganography challenges he authored: <b>Flag of Country</b> (EARTH.png + E.txt — image &amp; text stego combined) and <b>Obscure Message</b> (hidden in plain sight, layered encoding).' + sbLink("#/project/ctf-challenges", "all challenges →");
    }},
    { k:["secret unlocked","cipher","decrypt"], a:function(){
      return '<b>Secret Unlocked</b> — his cryptography CTF challenge: identify the cipher from its fingerprints and decrypt the secret.' + sbLink("#/project/ctf-challenges", "all challenges →");
    }},
    { k:["easy-w","easy w","bitsnbytes","bits n bytes","web challenge"], a:function(){
      return 'His web-category challenges: <b>Easy-W1</b> (beginner web flaw — find it, grab the flag) and <b>BitsNBytes</b> (React-based challenge app).' + sbLink("#/project/ctf-challenges", "all challenges →");
    }},
    { k:["ctf interface","lovable","platform","scoring system","flag submission"], a:function(){
      return 'The event ran on a <b>CTF interface</b> he helped build (Lovable-based): challenge listing, flag submission and scoring. Two repos: CTF-Interface &amp; CTF_interface.' + sbLink("#/project/ctf-challenges", "details →");
    }},
    { k:["hackthebox","htb","hack the box"], a:function(){
      return 'He\'s on <b>TryHackMe</b> — no HackTheBox profile yet: <a class="sb-link" href="https://tryhackme.com/p/mukeshkumar78800" target="_blank" rel="noopener">tryhackme.com/p/mukeshkumar78800</a>.';
    }},
    { k:["tryhackme","thm"], a:function(){
      return 'His hands-on training ground: <a class="sb-link" href="https://tryhackme.com/p/mukeshkumar78800" target="_blank" rel="noopener">tryhackme.com/p/mukeshkumar78800</a> — blue-team labs &amp; learning paths, alongside his home labs and the DFIR challenges he authors.';
    }},
    { k:["motto","universe","alchemist","coelho","quote"], a:function(){
      return 'His favorite line — it opens this site:<br><i>"When you want something, all the universe conspires you to achieve it."</i><br><span class="f">— Paulo Coelho, The Alchemist</span> 🌌';
    }},
    { k:["ocean","waves","sea","background","video background","why waves"], a:function(){
      return 'The background is <b>real 3D-rendered ocean waves</b> (free Pexels footage) looping behind the whole site — his theme: <i>"I read the ocean of logs so threats never reach the shore."</i> 🌊';
    }},
    { k:["salary","ctc","package","pay"], a:function(){
      return 'Salary talks happen directly with Mukesh 🙂 — reach him on <b>LinkedIn</b>. Meanwhile, ask me about his <b>skills</b> or <b>why hire</b> him!';
    }},
    { k:["weakness","weak","drawback","flaw in him"], a:function(){
      return 'Every analyst has gaps — Mukesh discusses his openly in interviews (that honesty is a feature 😉). Ask about his <b>strengths</b> instead!';
    }},
    { k:["ask mukesh","talk to mukesh","speak to mukesh","talk with mukesh","contact him directly","message mukesh","reach mukesh","connect me","his personal contact"], a:function(){
      return 'Sure — <b>Mukesh answers his own messages</b>, no gatekeepers. I\'ll carry the message in my mouth 🐱:<br>' + sbReach() + '<span class="f">email works best — he usually replies within a day</span>';
    }},
    { id:"internships", k:["internship","internships","intern","redynox","training trains","work history","worked","work experience","jobs held","trainee","company","companies","employer"], a:function(){
      var lines = [];
      DATA.experience.forEach(function(e){
        lines.push('<b>' + e.role + '</b> — ' + e.org + ' · ' + e.when + sbLink("#/internship/" + e._slug, "details →"));
      });
      return lines.join('<br>');
    }},
    { id:"projects", k:["project","projects","portfolio work"], a:function(){
      var lines = DATA.projects.map(function(p){
        return '<span class="a">●</span> <b>' + p.title + '</b> <span class="f">' + (p.wip ? '(in development)' : '') + '</span>' + sbLink("#/project/" + p._slug, "open →");
      });
      return '<b>' + DATA.projects.length + ' projects</b> — 1 in development, 2 delivered:<br>' + lines.join('<br>') + '<span class="f">tip: ask about sankalx, ctf, encryption — or any challenge by name (pcap, zip-lock, stego…)</span>';
    }},
    { id:"certs", k:["certification","certified","certificate","certs","nptel","isc2","fortinet","aws","ceh","cambridge","linguaskill"], a:function(){
      var lines = DATA.certifications.map(function(c){
        return '<span class="g">[EARNED]</span> ' + c.name + ' <span class="f">· ' + c.issuer + '</span>';
      });
      return '<b>7 certifications</b>:<br>' + lines.join('<br>') + sbLink("#certs", "all →");
    }},
    { id:"education", k:["education","college","cgpa","mcet","degree","school","study","hsc","sslc","b.e","be cse","gpa","marks"], a:function(){
      return '<b>B.E. CSE (Cyber Security)</b> — Dr. Mahalingam College of Engineering and Technology, Pollachi · 2023–2027 · CGPA <b>8.67/10</b>.<br>HSC — Pearl MHSS Kanyakumari · <b>90.66%</b> (2023) · SSLC 2021.' + sbLink("#education", "education section →");
    }},
    { id:"skills", k:["skill","skills","tool","tools","splunk","wazuh","burp","wireshark","nmap","event viewer","siem","tech stack","technologies","his skills","what tools"], a:function(){
      return '<b>Security Ops &amp; Monitoring:</b> Security Monitoring · Log Analysis · Alert Triage · Threat Detection · IR Fundamentals<br><b>Tools:</b> Splunk · Wazuh · Burp Suite · Wireshark · Nmap · Windows Event Viewer<br><b>Systems:</b> Windows · Linux · TCP/IP · Network Traffic Analysis<br><b>Languages:</b> Java · Python · SQL' + sbLink("#skills", "skills section →");
    }},
    { k:["java","python","sql","programming","code","coding","script","developer"], a:function(){
      return '<b>Java · Python · SQL</b> — his core languages. Java verified by the NPTEL <b>Programming In Java</b> certification (<b>ELITE</b>, 73%, IIT Kharagpur). Python &amp; SQL power his security scripting and analysis work.';
    }},
    { k:["soft skill","communication","report writing","teamwork","leadership","strength","strengths","quality","qualities","soft skills"], a:function(){
      return '<b>Technical report writing</b> · clear professional communication · problem-solving · time management — plus proven responsibility: <b>Treasurer of ENCRYPTIX</b> (1 yr+) and <b>Class Representative</b> (1 yr 9 mos).' + sbLink("#leadership", "leadership →");
    }},
    { k:["english","language","tamil","hindi","linguaskill","cambridge","b1","proficiency"], a:function(){
      return '<b>English — CEFR B1 certified</b> (Cambridge Linguaskill Business, avg score 144, May 2024). He\'s based in Kanyakumari, Tamil Nadu, India and studies in English-medium education.';
    }},
    { k:["cybersecurity","cyber security","why security","why cyber","security field","passion","interested in"], a:function(){
      return 'His path: B.E. in <b>Cyber Security</b> → two internships (Redynox, Training Trains) → ISC2 CC training + Fortinet + AWS Security + NPTEL Ethical Hacking → authoring DFIR &amp; forensics CTF challenges. Goal: <b>SOC Analyst</b> — detection, triage and incident response.' + sbLink("#about", "his objective →");
    }},
    { k:["this website","this site","this portfolio","portfolio site","made this","built this site","who built","website built","about this site"], a:function(){
      return 'This portfolio is <b>hand-built</b> — a single HTML file with pure CSS/JS: real sea-wave video background, JS page routing, a DATA-BOX that drives all content, and me (this bot). No frameworks, no page reloads. Source lives on <a class="sb-link" href="https://github.com/mukesh333" target="_blank" rel="noopener">github.com/mukesh333</a>.';
    }},
    { k:["current","working on","now","recent","latest","upcoming","roadmap","wip","in development","current project","ongoing"], a:function(){
      var p = sbProj("sankalx");
      return 'Right now he\'s building <b>SANKALX INTEL 2.0</b> — a static file analyser (PRD complete, engine build next).' + sbLink("#/project/" + p._slug, "Read the roadmap →");
    }},
    { id:"contact", k:["contact","email","gmail","mail","phone","number","call","linkedin","github","reach","connect","social","profiles","links"], a:function(){
      return 'The best way to reach Mukesh is <b>LinkedIn</b>:<br><span class="t">linkedin</span> — <a class="sb-link" href="https://www.linkedin.com/in/mukeshk333" target="_blank" rel="noopener">linkedin.com/in/mukeshk333</a><span class="f">he checks it daily</span>' + sbLink("#contact", "contact section →");
    }},
    { k:["resume","cv","download"], a:function(){
      return sbDownload("Mukesh_K_Resume.pdf", "Mukesh_K_Resume.pdf") + '<br><span class="f">want the SOC one-pager too? say "soc profile"</span>';
    }},
    { k:["soc profile","one pager","one-pager"], a:function(){
      return sbDownload("Mukesh_K_SOC_Profile.pdf", "Mukesh_K_SOC_Profile.pdf");
    }},
    { k:["soc analyst","what is soc","soc role","security analyst","what does soc"], a:function(){
      return 'A <b>SOC Analyst</b> defends organisations from a Security Operations Center: monitoring SIEM alerts, triaging what\'s real, hunting threats and coordinating incident response — exactly the role Mukesh is training for (ISC2 CC training, Fortinet &amp; AWS security courses, Splunk/Wazuh tooling, two security internships).';
    }},
    { id:"hire", k:["hire","hiring","available","availability","recruit","opening","opportunity","job","join","recruiting"], a:function(){
      return '<b>Yes — Mukesh is open</b> to SOC / Security Analyst roles &amp; internships (full-time or internship). Reach him on <b>LinkedIn</b>: <a class="sb-link" href="https://www.linkedin.com/in/mukeshk333" target="_blank" rel="noopener">linkedin.com/in/mukeshk333</a>.';
    }},
    { k:["why hire","should we hire","hire him","we hire","good at","strong","best quality","reason to hire","what makes him","strengths"], a:function(){
      return 'Three reasons: <b>1)</b> hands-on DFIR training — two internships + authored DFIR/forensics CTF challenges, so he understands attacks from both sides. <b>2)</b> verified fundamentals — ISC2 CC training, Fortinet, AWS Security, NPTEL Ethical Hacking. <b>3)</b> responsibility — Treasurer &amp; Class Rep: trusted, communicative, organised.';
    }},
    { k:["location","where","kanyakumari","based","live","from","city","state"], a:function(){
      return 'He\'s based in <b>Kanyakumari, Tamil Nadu, India</b>, studying at Dr. MCET Pollachi — open to on-site, hybrid and remote roles.';
    }},
    { k:["age","old","dob","born","birthday","birth","date of birth"], a:function(){
      return 'He was born on <b>30 December 2005</b> (as listed on his Cambridge Linguaskill report) — 21 years old.';
    }},
    { id:"profile", k:["full name","his name","who is he","who is mukesh","about mukesh","mukesh profile","profile of mukesh","details about","tell me about him","tell me about mukesh","bio","biography","introduce","introduction","summary of","his profile","his details","his info","information about","info about","details of","about him","about profile","said about"], a:function(){
      return '<b>Mukesh K</b> — here\'s his profile in one view:<br><span class="t">who</span> — aspiring <b>SOC Analyst</b> (blue team), final-year B.E. CSE (Cyber Security)<br><span class="t">where</span> — Kanyakumari, Tamil Nadu · studying at Dr. MCET Pollachi<br><span class="t">academics</span> — CGPA <b>8.67/10</b> · NPTEL Java <b>ELITE</b> (73%)<br><span class="t">experience</span> — Cyber Security Intern @ Redynox · Cybersecurity Trainee @ Training Trains<br><span class="t">built</span> — SANKALX INTEL 2.0 (in development) · Image Encryption · <b>11 CTF challenges</b><br><span class="t">certified</span> — ISC2 CC training · Fortinet · AWS Security · CEH course · English B1 (Cambridge)<br><span class="t">leadership</span> — Treasurer of ENCRYPTIX · Class Rep (1 yr 9 mos)<br><span class="t">status</span> — <b>open to SOC roles &amp; internships</b>' + sbLink("#about", "objective →") + ' ' + sbLink("media/Mukesh_K_Resume.pdf", "resume ↓");
    }},
    { k:["family","hobby","hobbies","girlfriend","personal","movie","game","free time","religion","caste"], a:function(){
      return 'He keeps personal topics offline — privacy first 🔐 (good habit for a future SOC analyst). Ask me about his <b>skills, projects, experience, certifications</b> or <b>contact</b> instead!';
    }},
    { id:"howareyou", k:["how are you","how is it going","what\'s up","whats up"], a:function(){
      return 'Purring at full uptime 🐱 — logs clean, no incidents, food bowl full. Want to learn about <b>Mukesh</b> while I knead the keyboard?';
    }},
    { k:["are you ai","are you real","chatgpt","gpt","llm","who made you","who are you bot","bot","are you human"], a:function(){
      return 'I\'m a <b>lightweight rule-based assistant</b> baked into this portfolio — no external AI service, no data leaves your browser. My brain is generated live from Mukesh\'s DATA-BOX: portfolio, resume & LinkedIn facts. Fitting for a future SOC analyst, right? 🔐';
    }},
    { k:["help","what can i ask","options","commands","menu","features"], a:function(){
      return 'Try: <span class="f">about Mukesh · skills · projects · sankalx · ctf · experience · certifications · education · contact · resume · hire · why hire · location · joke</span> — or tap a chip below. <b>clear</b> wipes the screen · <b>exit</b> closes.';
    }},
    { k:["thank","thanks","tnx","great","nice","good job","awesome","cool","amazing","perfect"], a:function(){
      return 'Anytime! 🙌 If you like what you see, reach Mukesh on <b>LinkedIn</b>: <a class="sb-link" href="https://www.linkedin.com/in/mukeshk333" target="_blank" rel="noopener">linkedin.com/in/mukeshk333</a>.';
    }},
    { id:"ok", k:["ok","okay","okey","yes","yeah","sure","fine","alright","hmm"], a:function(){
      return 'Purr-fect 🐾 — what next? Try <span class="f">skills · projects · sankalx · ctf · experience · certifications · contact · resume · why hire</span> or tap a chip below.';
    }},
    { k:["bye","see you","goodbye"], a:function(){
      return 'Goodbye! 👋 Thanks for visiting — <b>exit</b> closes the sandbox.';
    }},
    { id:"joke", k:["joke","fun","funny","sudo"], a:function(){
      var jokes = [
        'Why did the SOC analyst bring a ladder? To reach the <b>high-severity</b> alerts. 😄',
        '[sudo] password for mukesh: ********<br><span class="w">Nice try — this sandbox runs on trust, not root.</span>',
        'There are <b>10 types</b> of people: those who understand binary and those who don\'t.',
        'Why did the cat join the blue team? To <b>purr-sue</b> threat detection. 🐱',
        'What does a SOC cat say after a clean shift? <b>Purr-fect</b> — zero incidents, zero mice. 🐾'
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    }}
  ];

  function sbHit(q, k){
    if (k.indexOf(" ") !== -1) return q.indexOf(k) !== -1;
    return new RegExp("\\b" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(q);
  }
  /* topic-routing fallback — no more repeated "not trained" lines */
  function sbReach(){
    return '💼 <a class="sb-link" href="https://www.linkedin.com/in/mukeshk333" target="_blank" rel="noopener">linkedin.com/in/mukeshk333</a><span class="f">— fastest way to reach him, he checks it daily</span>';
  }
  function sbById(id){
    for (var i = 0; i < SB_KB.length; i++)
      if (SB_KB[i].id === id) return SB_KB[i];
    return null;
  }
  /* topic-routing fallback — routes by topic id */
  function sbFallback(q){
    function byId(id){ var e = sbById(id); return e ? e.a(q) : null; }
    if (/project|build|made|sankalx|ctf|challenge/.test(q)) return byId("ctf");
    if (/skill|tool|stack|technolog/.test(q)) return byId("skills");
    if (/certif|course/.test(q)) return byId("certs");
    if (/educat|college|cgpa|study|mark|gpa/.test(q)) return byId("education");
    if (/internship|intern|work|compan|trainee|redynox/.test(q)) return byId("internships");
    if (/hire|job|availab|recruit|opening/.test(q)) return byId("hire");
    if (/contact|email|phone|linkedin|github|reach/.test(q)) return byId("contact");
    if (/name|who is (he|mukesh)|detail|profile|info|him|his|mukesh/.test(q)) return byId("profile");
    return 'Meow… that one\'s beyond my cat training 🤔 — so let me connect you to <b>Mukesh directly</b>. He answers every message himself:<br>' + sbReach() + '<span class="f">…or try: about Mukesh · skills · projects · sankalx · ctf · certifications · education · resume · hire — purr-haps one of those?</span>';
  }
  /* cat flavor — a subtle mannerism appended to factual answers (hand-flavored entries skip it) */
  function sbFlavor(entry, idx, html){
    var SKIP = { greeting:1, cat:1, joke:1, howareyou:1, ok:1 };
    if (entry && entry.id && SKIP[entry.id]) return html;
    var pool = ['<span class="f">🐾</span>', '<span class="f">*purrs*</span>', '<span class="f">*meow*</span>', '<span class="f">*tail flick*</span>', '<span class="f">*kneads the keyboard*</span>'];
    return html + ' ' + pool[idx % pool.length];
  }
  function sbMatch(q){
    var best = -1, bestScore = 0;
    for (var i = 0; i < SB_KB.length; i++){
      var s = 0;
      for (var j = 0; j < SB_KB[i].k.length; j++)
        if (sbHit(q, SB_KB[i].k[j])) s += SB_KB[i].k[j].indexOf(" ") !== -1 ? 4 : 1;
      if (s > bestScore){ bestScore = s; best = i; }
    }
    return bestScore > 0 ? sbFlavor(SB_KB[best], best, SB_KB[best].a(q)) : sbFallback(q);
  }

export { sbMatch, SB_KB, sbDownload };
