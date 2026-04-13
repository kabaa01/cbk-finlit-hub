import { useState, useEffect, useRef } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";
import {
  Home, TrendingUp, BookOpen, User,
  Eye, EyeOff, Search, ChevronLeft, ChevronRight,
  Check, X, Shield, Bell, LogOut, RefreshCw,
  ChevronDown, ChevronUp, AlertCircle, Phone,
  Newspaper, Info
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --n:   #0D2137; --n2: #1A3558; --n3: #2A5A8C;
  --g:   #056B3C; --gl: #E6F4EE;
  --go:  #C9A84C; --gol: #FBF6E6;
  --r:   #C1282D; --rl: #FDECEA;
  --bg:  #F7F4EF; --sf: #FFFFFF;
  --tx:  #1A1A2E; --mt: #6B7280; --br: #E8E3DB;
  --rd:  14px;   --rs: 8px;
}
html,body,#root{height:100%;background:var(--bg);font-family:'DM Sans',sans-serif;color:var(--tx);-webkit-font-smoothing:antialiased;}
.app{max-width:430px;margin:0 auto;min-height:100vh;position:relative;overflow-x:hidden;background:var(--bg);}

@keyframes up   {from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin {to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
@keyframes fadein{from{opacity:0}to{opacity:1}}

.a1{animation:up .3s ease both;}
.a2{animation:up .3s .07s ease both;}
.a3{animation:up .3s .14s ease both;}
.a4{animation:up .3s .21s ease both;}
.a5{animation:up .3s .28s ease both;}
.a6{animation:up .3s .35s ease both;}
.spin{animation:spin .8s linear infinite;}

input[type="text"],input[type="email"],input[type="password"],input[type="number"],input[type="tel"]{
  width:100%;padding:13px 16px;border:1.5px solid var(--br);border-radius:var(--rs);
  font-family:'DM Sans',sans-serif;font-size:15px;color:var(--tx);background:var(--sf);
  outline:none;transition:border-color .15s;-webkit-appearance:none;appearance:none;
}
input:focus{border-color:var(--n);box-shadow:0 0 0 3px rgba(13,33,55,.1);}
input.err{border-color:var(--r);}

label{font-size:12px;font-weight:500;color:var(--mt);text-transform:uppercase;letter-spacing:.7px;display:block;margin-bottom:5px;}

.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:14px;border:none;border-radius:var(--rs);font-family:'DM Sans',sans-serif;font-size:15px;font-weight:500;cursor:pointer;transition:all .15s;}
.btn-p{background:var(--n);color:#fff;}
.btn-p:hover{background:var(--n2);transform:translateY(-1px);}
.btn-p:disabled{opacity:.55;cursor:not-allowed;transform:none;}
.btn-g{background:var(--go);color:var(--n);}
.btn-g:hover{filter:brightness(1.04);}
.btn-o{background:none;border:1.5px solid var(--br);color:var(--tx);}
.btn-o:hover{border-color:var(--n);color:var(--n);}

.card{background:var(--sf);border-radius:var(--rd);padding:18px;border:1px solid rgba(232,227,219,.65);}
.card-d{background:var(--n);color:#fff;border-radius:var(--rd);padding:18px;}

.chip{padding:7px 14px;border-radius:20px;border:1.5px solid var(--br);font-size:13px;font-weight:500;cursor:pointer;background:var(--sf);color:var(--mt);transition:all .15s;font-family:'DM Sans',sans-serif;}
.chip.on{border-color:var(--n);background:var(--n);color:#fff;}
.chip-row{display:flex;gap:8px;flex-wrap:wrap;}

.tgl{width:44px;height:24px;border-radius:12px;border:none;cursor:pointer;position:relative;transition:background .2s;flex-shrink:0;}
.tgl.on{background:var(--g);}
.tgl.off{background:var(--br);}
.tgl::after{content:'';position:absolute;top:2px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.2);}
.tgl.on::after{left:22px;}
.tgl.off::after{left:2px;}

.bdg{display:inline-flex;align-items:center;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:500;letter-spacing:.2px;}
.bdg-g{background:var(--gl);color:var(--g);}
.bdg-go{background:var(--gol);color:#7D5E0A;}
.bdg-n{background:rgba(13,33,55,.08);color:var(--n);}
.bdg-r{background:var(--rl);color:var(--r);}
.bdg-live{background:rgba(5,107,60,.15);color:var(--g);animation:pulse 2s ease-in-out infinite;}

.bnav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:var(--sf);border-top:1px solid var(--br);display:flex;z-index:100;padding:6px 0 12px;}
.bni{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;border:none;background:none;padding:5px 0;font-family:'DM Sans',sans-serif;}
.bni span{font-size:10px;font-weight:500;letter-spacing:.2px;}
.bni.on span,.bni.on svg{color:var(--n);}
.bni.off span,.bni.off svg{color:var(--mt);}

.otp-wrap{display:flex;gap:10px;justify-content:center;}
.otp{width:46px;height:56px;text-align:center;font-size:22px;font-weight:700;border:2px solid var(--br);border-radius:var(--rs);background:var(--sf);color:var(--n);outline:none;transition:border-color .15s;font-family:'DM Sans',sans-serif;}
.otp:focus{border-color:var(--n);box-shadow:0 0 0 3px rgba(13,33,55,.1);}
.otp.f{border-color:var(--n);background:rgba(13,33,55,.04);}

.prog{height:4px;background:var(--br);border-radius:2px;overflow:hidden;}
.prog-f{height:100%;background:var(--go);border-radius:2px;transition:width .4s ease;}

.hdr{background:var(--n);padding:16px 20px 22px;position:relative;overflow:hidden;}
.hdr::before{content:'';position:absolute;top:-50px;right:-50px;width:180px;height:180px;border-radius:50%;border:45px solid rgba(201,168,76,.1);pointer-events:none;}
.st{font-family:'Playfair Display',serif;font-size:21px;font-weight:700;color:var(--n);letter-spacing:-.2px;}
.divider{height:1px;background:var(--br);margin:14px 0;}

.step-num{width:28px;height:28px;border-radius:50%;background:var(--n);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;}
.step-line{width:2px;background:var(--br);margin:4px 0 4px 13px;flex:1;min-height:16px;}

.toast-bar{position:fixed;top:16px;left:50%;transform:translateX(-50%);background:var(--n);color:#fff;border-radius:10px;padding:10px 20px;font-size:13px;font-weight:500;z-index:9999;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,.18);animation:fadein .2s ease;}
`;

/* ═══════════════════════════════════════════════════════════
   LIVE DATA  (sourced from CBK April 2026)
═══════════════════════════════════════════════════════════ */
const LIVE = {
  cbr:        8.75,
  cpi_mar26:  4.4,
  cpi_target: 5.0,
  gdp_2025:   5.0,
  tbill_91:   13.20,
  tbill_182:  13.85,
  tbill_364:  14.40,
  accounts:   '96,000+',
  indiv_pct:  79,
  last_updated: 'Apr 13 2026',
};

const TBILL = { 91: LIVE.tbill_91, 182: LIVE.tbill_182, 364: LIVE.tbill_364 };
const TBONDS = [
  {y:2,  r:14.20, l:'2-yr'},
  {y:5,  r:14.80, l:'5-yr'},
  {y:10, r:15.50, l:'10-yr'},
  {y:15, r:15.90, l:'15-yr'},
  {y:20, r:16.10, l:'20-yr'},
];

/* MPC rate history */
const MPC_HISTORY = [
  {d:'Aug 24',r:13.00},{d:'Oct 24',r:12.00},{d:'Dec 24',r:11.25},
  {d:'Feb 25',r:10.75},{d:'Apr 25',r:10.00},{d:'Jun 25',r:9.75},
  {d:'Aug 25',r:9.50}, {d:'Oct 25',r:9.25}, {d:'Dec 25',r:9.00},
  {d:'Feb 26',r:8.75}, {d:'Apr 26',r:8.75},
];

/* CPI (KNBS, Jan–Mar 2026) */
const CPI_DATA = [
  {m:'Apr',cpi:6.3},{m:'May',cpi:5.1},{m:'Jun',cpi:4.6},
  {m:'Jul',cpi:4.3},{m:'Aug',cpi:4.4},{m:'Sep',cpi:3.6},
  {m:'Oct',cpi:2.7},{m:'Nov',cpi:2.8},{m:'Dec',cpi:3.0},
  {m:'Jan',cpi:4.4},{m:'Feb',cpi:4.3},{m:'Mar',cpi:4.4},
];

const TOM_DATA=[{y:'2015',p:100},{y:'2016',p:107},{y:'2018',p:120},{y:'2020',p:134},{y:'2024',p:150}];

/* ═══════════════════════════════════════════════════════════
   NEWS & UPDATES DATA
═══════════════════════════════════════════════════════════ */
const NEWS = [
  {
    id:'n1', icon:'⚙️', tag:'MPC Decision', date:'Apr 8 2026',
    title:'CBR held at 8.75% — 10th cut paused',
    body:'The MPC retained the Central Bank Rate at 8.75% at its April 8, 2026 meeting. The CBR has been cut 425 basis points across 10 consecutive moves since August 2024. The Committee cited Middle East conflict risks and higher oil prices as reasons to pause.',
    url:'https://www.centralbank.go.ke/rates/central-bank-rate/',
    hot:true,
  },
  {
    id:'n2', icon:'📱', tag:'DhowCSD Update', date:'Nov 2025',
    title:'M-Pesa payments live on DhowCSD — up to KSh 250,000',
    body:'CBK launched M-Pesa integration on DhowCSD in November 2025. Investors can now pay for successful bids on government securities directly via M-Pesa on the Transactions tab. Limit: KSh 250,000 per transaction. More mobile payment options coming.',
    url:'https://dhowcsd.centralbank.go.ke',
    hot:true,
  },
  {
    id:'n3', icon:'🏦', tag:'New Product', date:'Nov 4 2025',
    title:'Standard Chartered: borrow against your DhowCSD bonds',
    body:"Standard Chartered Kenya launched a lending facility allowing DhowCSD bond holders to borrow against their bond portfolios — without selling them. Investors keep receiving semi-annual coupon payments while accessing liquidity. Minimum loan: KSh 50,000.",
    url:'https://www.the-star.co.ke/business/markets/2025-11-04-standard-chartered-unveils-loan-facility-backed-by-government-bonds',
    hot:false,
  },
  {
    id:'n4', icon:'📊', tag:'Platform Stats', date:'Aug 2024',
    title:'DhowCSD surpasses 96,000 accounts — 112% growth',
    body:'Active accounts on DhowCSD grew 112% from ~45,000 at launch in July 2023 to over 96,000 by August 2024. Individuals now account for 79% of all account holders. Their share of securities held rose from 7% to 13% — a signal of deepening retail participation.',
    url:'https://dhowcsd.centralbank.go.ke',
    hot:false,
  },
  {
    id:'n5', icon:'📈', tag:'New Rate', date:'Sep 2025',
    title:'KESONIA: Kenya\'s new overnight benchmark rate',
    body:"CBK launched KESONIA (Kenya Shilling Overnight Interbank Average) on September 1, 2025 — Kenya's new risk-free benchmark rate. It replaces KIBOR as the base for variable-rate loans. All new variable-rate loans must reference KESONIA from September 2025.",
    url:'https://www.centralbank.go.ke/kesonia/',
    hot:false,
  },
  {
    id:'n6', icon:'🌍', tag:'Economy', date:'Q3 2025',
    title:'Kenya GDP growth: 4.9% in Q3 2025 — projected 5.0% for 2025',
    body:"Kenya's GDP grew 4.9% in Q3 2025. Full-year 2025 growth is projected at 5.0%, easing slightly from earlier 5.2% forecast due to slower agricultural output. Growth is expected to accelerate to 5.5% in 2026 and 5.6% in 2027, driven by services and industry.",
    url:'https://www.centralbank.go.ke/',
    hot:false,
  },
];

/* ═══════════════════════════════════════════════════════════
   DHOWCSD GUIDE DATA (incl. Angela Kariuki CPA-K tips)
═══════════════════════════════════════════════════════════ */
const CSD_STEPS = [
  {
    n:1, title:'Download the app or visit the portal',
    icon:'📲',
    detail:'Get the DhowCSD app on Google Play or Apple App Store, or visit dhowcsd.centralbank.go.ke on any browser. The platform works on mobile and desktop.',
    link:'https://dhowcsd.centralbank.go.ke',
  },
  {
    n:2, title:'Prepare your documents',
    icon:'📋',
    detail:'You will need: (1) Valid email address, (2) Active Kenyan mobile number (MNO-registered), (3) National ID, passport, or alien card, (4) KRA PIN certificate, (5) Passport-size photo, (6) Settlement bank account details (CBK-licensed bank).',
    link:null,
  },
  {
    n:3, title:'Create your account',
    icon:'🧑‍💻',
    detail:"Click 'Create Account'. Enter your email, username, and password. Then provide: full name (EXACTLY as on your ID), date of birth, gender, ID number, nationality, residency status, occupation, economic sector, and KRA PIN.",
    link:'https://dhowcsd.centralbank.go.ke',
  },
  {
    n:4, title:'Verify your email',
    icon:'📧',
    detail:"Check your inbox immediately for the email verification token. If not received within 5 minutes, check your spam/promotions folder. You MUST verify within 7 days — the system auto-deletes unverified profiles.",
    link:null,
  },
  {
    n:5, title:'Upload your documents',
    icon:'📤',
    detail:'Upload clear, legible digital photos or scans of your ID/passport and KRA PIN certificate. Your passport photo must be recent (taken within 6 months) and in colour. Blurry or cropped uploads will cause rejection.',
    link:null,
  },
  {
    n:6, title:'Add settlement bank details',
    icon:'🏦',
    detail:'Enter your Kenyan commercial bank account details. All coupon payments, T-Bill proceeds, and bond redemptions will be remitted here. The bank must be CBK-licensed.',
    link:null,
  },
  {
    n:7, title:'Add NSE broker (optional)',
    icon:'📈',
    detail:'If you wish to trade on the secondary market (NSE), link your stockbroker here. This step is optional — you can always add a broker later. Skip it if you only want to participate in primary auctions.',
    link:null,
  },
  {
    n:8, title:'Await approval — your account in 48 hours',
    icon:'✅',
    detail:"CBK typically approves new DhowCSD accounts within 48 hours. You will receive an email with your assigned username and CSD account number. The old process took 14 working days and required physical visits to CBK offices.",
    link:null,
  },
];

const CSD_MISTAKES = [
  {icon:'⚠️', title:'Name mismatch is the #1 rejection reason',
   tip:"Your name on DhowCSD MUST match your national ID or passport exactly — including middle names and their order. 'John Brian Kamau' ≠ 'John Kamau Brian'. This is the most common reason for account rejections."},
  {icon:'🕐', title:'7-day window — don\'t lose your progress',
   tip:"CBK auto-deletes incomplete registrations after 7 days. If you start the process, complete it in one session or within the week. You will have to start from scratch if your profile expires."},
  {icon:'📸', title:'Photo requirements are strict',
   tip:"Your passport photo must be: recent (within 6 months), in colour, clear (not blurry), not cropped too tight, and must show your full face against a plain background. Many applications are rejected at this step."},
  {icon:'📧', title:'Check spam for the verification email',
   tip:"CBK's verification emails from no-reply@dhowcsd go straight to spam/promotions on Gmail and Outlook. Check those folders immediately after registering. If expired, you may need to re-register."},
  {icon:'🏦', title:'Your bank MUST be CBK-licensed',
   tip:"Only accounts at CBK-licensed commercial banks qualify as settlement accounts. Savings and credit cooperatives (SACCOs) and mobile money wallets are NOT accepted as settlement accounts."},
  {icon:'📄', title:'KRA PIN must be active and accessible',
   tip:"An inactive or suspended KRA PIN will block your DhowCSD registration. Log into iTax (itax.kra.go.ke) first to confirm your PIN is active and that your tax obligations are up to date."},
  {icon:'💸', title:'Minimum investment: KSh 50,000',
   tip:"The minimum face value for non-competitive bids is KSh 50,000. There is no maximum for non-competitive bids for individuals, but the cap is KSh 50M per CSD account per tenor for bonds. Competitive bids start at KSh 2M."},
  {icon:'⏰', title:'Payment deadline is 2 PM on settlement day',
   tip:"Once your bid is successful, payment must be made by 2 PM on the settlement date (Monday after the auction, or next business day if that's a public holiday). Missing this deadline can get you barred from future auctions."},
];

const PAYMENT_SYSTEMS = [
  {id:'kepss', name:'KEPSS', full:'Kenya Electronic Payment & Settlement System',
   icon:'⚡', col:'#0D2137',
   desc:'Real-time gross settlement (RTGS) for large-value, time-critical interbank transfers.',
   feats:['Real-time settlement','Large-value transfers','Bank-to-bank','CBK operated'],
   how:'Operates via SWIFT messaging. Originating bank initiates → CBK validates, moves funds in central bank money instantly → Receiving bank credited. Settlement is final and irrevocable.'},
  {id:'pesa', name:'PesaLink', full:'Interbank Mobile Transfer Platform',
   icon:'📱', col:'#056B3C',
   desc:'Retail interbank platform enabling mobile transfers between licensed banks at any time.',
   feats:['Up to KSh 999,999/day','Mobile-first','24/7 availability','Instant credit'],
   how:'User initiates via mobile banking → IPSL switch routes to receiving bank → Funds credited in seconds. Settled in KEPSS batches throughout the day.'},
  {id:'mpesa', name:'M-Pesa on DhowCSD', full:'CBK Direct M-Pesa Investment Payments',
   icon:'🟢', col:'#056B3C',
   desc:'Since Nov 2025, investors pay DhowCSD bids directly via M-Pesa — up to KSh 250,000.',
   feats:['Up to KSh 250,000/txn','DhowCSD Transactions tab','Instant mobile payment','More providers coming'],
   how:"Go to DhowCSD app → Transactions tab → Select your successful bid → Choose M-Pesa payment → Enter M-Pesa PIN. The payment is confirmed instantly and your securities are allocated. CBK announced this feature on November 21, 2025."},
  {id:'eft', name:'EFT / ACH', full:'Electronic Funds Transfer / Automated Clearing House',
   icon:'🏦', col:'#7D5E0A',
   desc:'Batch processing system for bulk low-value transfers: payroll, dividends, supplier payments.',
   feats:['Batch settlement','Payroll & bulk','T+1 settlement','Cost-effective'],
   how:'Originating bank submits batch file → Cleared via CBK ACH → Next-business-day KEPSS settlement. Widely used by corporates for payroll and pension disbursements.'},
  {id:'kesonia', name:'KESONIA', full:'Kenya Shilling Overnight Interbank Average',
   icon:'📊', col:'#2A5A8C',
   desc:"Kenya's new risk-free benchmark rate, launched Sept 2025. Replaces KIBOR for all new variable-rate loans.",
   feats:['Live since Sep 1 2025','Transaction-based','CBK administered','LIBOR-replacement'],
   how:"KESONIA is the average overnight unsecured interbank lending rate. CBK publishes it daily on its website. From September 2025, all new variable-rate loans must reference KESONIA instead of KIBOR. It lays the foundation for a domestic derivatives market."},
  {id:'mob', name:'Mobile money', full:'CBK-Regulated Mobile Money Systems',
   icon:'📲', col:'#C1282D',
   desc:'Non-bank e-money providers licensed and supervised under the National Payment System (NPS) Act 2011.',
   feats:['Up to KSh 300k wallet','Agent cash-out','NPS Act licensed','CBK supervised'],
   how:"Safaricom and others hold pooled trust accounts at licensed commercial banks. All e-float is backed 1:1 by KSh deposits. CBK supervises under the NPS framework and publishes monthly data on transactions."},
];

const NOTE_FEATURES = [
  {icon:'💧', t:'Watermark', d:'Hold to light: Mzee Kenyatta portrait and "CBK" text appear embedded in the paper — not printed on the surface.'},
  {icon:'🔒', t:'Security thread', d:'A windowed metallic thread on KSh 1,000 notes appears as a broken line with "CBK" in microtext.'},
  {icon:'✨', t:'Colour-shifting ink', d:'The face value numeral on KSh 500 & 1,000 notes shifts from gold to green when tilted — impossible to replicate with standard printing.'},
  {icon:'👆', t:'Raised print', d:"Run a finger over the portrait and 'CENTRAL BANK OF KENYA'. Genuine notes have a distinct tactile raised feel from intaglio printing."},
  {icon:'🔬', t:'Microtext', d:'"CENTRALBANK" appears as a solid line to the naked eye but is legible under magnification.'},
  {icon:'🌈', t:'Latent image', d:'Tilt to a shallow angle in bright light: a latent image of "CBK" becomes visible through fine-line printing.'},
];

const BANKS = [
  {n:'KCB Bank Kenya Ltd',            t:'Commercial',   tier:'Tier 1', lic:'CBK/COM/001'},
  {n:'Equity Bank (Kenya) Ltd',       t:'Commercial',   tier:'Tier 1', lic:'CBK/COM/006'},
  {n:'Co-operative Bank of Kenya',    t:'Commercial',   tier:'Tier 1', lic:'CBK/COM/003'},
  {n:'Absa Bank Kenya PLC',           t:'Commercial',   tier:'Tier 1', lic:'CBK/COM/002'},
  {n:'Standard Chartered Bank Kenya', t:'Commercial',   tier:'Tier 1', lic:'CBK/COM/005'},
  {n:'NCBA Bank Kenya PLC',           t:'Commercial',   tier:'Tier 1', lic:'CBK/COM/007'},
  {n:'I&M Bank Ltd',                  t:'Commercial',   tier:'Tier 2', lic:'CBK/COM/009'},
  {n:'Diamond Trust Bank Kenya',      t:'Commercial',   tier:'Tier 2', lic:'CBK/COM/010'},
  {n:'Family Bank Ltd',               t:'Commercial',   tier:'Tier 2', lic:'CBK/COM/012'},
  {n:'National Bank of Kenya',        t:'Commercial',   tier:'Tier 2', lic:'CBK/COM/008'},
  {n:'Prime Bank Ltd',                t:'Commercial',   tier:'Tier 3', lic:'CBK/COM/018'},
  {n:'Gulf African Bank',             t:'Commercial',   tier:'Tier 3', lic:'CBK/COM/022'},
  {n:'Faulu Microfinance Bank',       t:'Microfinance', tier:'MFB',   lic:'CBK/MFB/001'},
  {n:'Kenya Women MFB (KWFT)',         t:'Microfinance', tier:'MFB',   lic:'CBK/MFB/002'},
  {n:'SMEP Microfinance Bank',        t:'Microfinance', tier:'MFB',   lic:'CBK/MFB/003'},
  {n:'Sumac Microfinance Bank',       t:'Microfinance', tier:'MFB',   lic:'CBK/MFB/005'},
];

/* Eligibility tree */
const TREE = {
  start:    {q:'Are you a Kenyan citizen?',                             icon:'🇰🇪', y:'has_acct', n:'resident'},
  has_acct: {q:'Do you have a KSh account with a licensed Kenyan bank?',icon:'🏦', y:'in_kenya', n:'no_acct'},
  in_kenya: {q:'Do you currently live in Kenya?',                       icon:'📍', y:'r_direct', n:'r_abroad'},
  resident: {q:'Are you a resident in Kenya?',                          icon:'🌍', y:'res_acct', n:'r_nominee'},
  res_acct: {q:'Do you have a KSh account with a licensed Kenyan bank?',icon:'🏦', y:'r_direct', n:'r_open'},
  no_acct:  {result:'open_account'},
  r_direct: {result:'direct'},
  r_abroad: {result:'abroad'},
  r_nominee:{result:'nominee'},
  r_open:   {result:'open_then'},
};
const RMAP = {
  direct:      {title:'You can invest directly!',        text:"You qualify to invest directly via DhowCSD or through a client account at your commercial bank. Open your free CDS account at dhowcsd.centralbank.go.ke — takes 48 hours.",                                       cta:'Open DhowCSD account ↗', col:'g'},
  abroad:      {title:'Diaspora investor — eligible!',   text:"As a Kenyan citizen abroad with a local bank account, you can invest directly through CBK's DhowCSD platform. Download the app or use the web portal.",                                                         cta:'Open DhowCSD account ↗', col:'g'},
  nominee:     {title:'Invest via a nominee bank',       text:"As a non-resident non-citizen, you can invest in Government Securities as a nominee of a Kenyan commercial bank or investment bank.",                                                                           cta:'Find a nominee bank ↗',  col:'n'},
  open_account:{title:'Open a bank account first',       text:"You need a KSh account at a CBK-licensed bank before you can invest directly. Open an account at any of the 16 licensed institutions in our Banks directory, then return here.",                             cta:'See licensed banks',     col:'go'},
  open_then:   {title:'Open an account, then invest',   text:"Open a KSh bank account at a CBK-licensed commercial bank first. Once active, register on DhowCSD and link your bank account as your settlement account.",                                                     cta:'See licensed banks',     col:'go'},
};

/* ═══════════════════════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════════════════════ */
const ksh = n => isNaN(n) ? 'KSh —' : 'KSh ' + Math.round(n).toLocaleString('en-KE');
function openExt(url){ try{ window.open(url,'_blank','noopener,noreferrer'); }catch(e){} }

function calcBill(fv, days, rate){
  const price = fv/(1+(rate/100)*(days/365));
  const disc=fv-price, wht=disc*0.15, net=disc-wht, yld=(net/price)*(365/days)*100;
  return{price,disc,wht,net,yld};
}
function calcBond(fv, rate, years, applyWht){
  const coupon=fv*(rate/100)/2;
  const wht=applyWht?coupon*(years>=10?0.10:0.15):0;
  const netC=coupon-wht, income=netC*years*2, total=income+fv;
  return{coupon,wht,netC,income,total};
}

/* ═══════════════════════════════════════════════════════════
   SHARED COMPONENTS
═══════════════════════════════════════════════════════════ */
function Toast({msg}){
  if(!msg) return null;
  return <div role="alert" aria-live="assertive" className="toast-bar">{msg}</div>;
}
function useToast(){
  const [msg,setMsg]=useState('');
  function show(m){ setMsg(m); setTimeout(()=>setMsg(''),3500); }
  return [msg,show];
}

function PageHeader({title,sub,onBack}){
  return(
    <div className="hdr">
      {onBack&&(
        <button onClick={onBack} aria-label="Go back"
          style={{background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,.7)',display:'flex',alignItems:'center',gap:5,marginBottom:10,fontFamily:"'DM Sans',sans-serif",fontSize:13,padding:0}}>
          <ChevronLeft size={14}/> Back
        </button>
      )}
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:'#fff',letterSpacing:-.2}}>{title}</div>
      {sub&&<div style={{fontSize:12,color:'rgba(255,255,255,.6)',marginTop:4}}>{sub}</div>}
    </div>
  );
}

function ResultRow({label,val,hi,warn}){
  return(
    <div>
      <div style={{fontSize:10,color:'rgba(255,255,255,.5)',textTransform:'uppercase',letterSpacing:.7,marginBottom:2}}>{label}</div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:hi?'var(--go)':warn?'#FF8A80':'#fff'}}>{val}</div>
    </div>
  );
}

function Spinner(){
  return <div style={{width:18,height:18,border:'2px solid rgba(255,255,255,.3)',borderTop:'2px solid #fff',borderRadius:'50%'}} className="spin"/>;
}

function RateBadge(){
  return(
    <span className="bdg bdg-live" style={{gap:4,display:'inline-flex',alignItems:'center'}}>
      <span style={{width:6,height:6,borderRadius:'50%',background:'var(--g)',display:'inline-block'}}/>
      Live Apr 2026
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   SPLASH
═══════════════════════════════════════════════════════════ */
function Splash(){
  return(
    <div style={{minHeight:'100vh',background:'linear-gradient(155deg,#0D2137 0%,#1A3558 55%,#056B3C 100%)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:24,position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:-80,right:-80,width:280,height:280,borderRadius:'50%',border:'55px solid rgba(201,168,76,.12)',pointerEvents:'none'}}/>
      <div style={{position:'absolute',bottom:-50,left:-50,width:200,height:200,borderRadius:'50%',border:'40px solid rgba(255,255,255,.05)',pointerEvents:'none'}}/>
      <div className="a1" style={{textAlign:'center'}}>
        <div style={{width:78,height:78,background:'rgba(255,255,255,.1)',borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px',border:'1px solid rgba(201,168,76,.3)',fontSize:34}}>🏛️</div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:30,fontWeight:700,color:'#fff',letterSpacing:-.4,lineHeight:1.1}}>CBK FinLit Hub</div>
        <div style={{color:'var(--go)',fontSize:11,letterSpacing:3,fontWeight:500,marginTop:6,textTransform:'uppercase'}}>Central Bank of Kenya</div>
      </div>
      <div className="a3" style={{color:'rgba(255,255,255,.45)',fontSize:13}}>Financial Literacy Platform · v2.0</div>
      <div className="a4" style={{display:'flex',gap:8}}>
        {[0,1,2].map(i=>(
          <div key={i} style={{width:7,height:7,borderRadius:'50%',background:'var(--go)',animation:`pulse 1.3s ${i*.25}s ease-in-out infinite`}}/>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LOGIN
═══════════════════════════════════════════════════════════ */
const DEMO_CODE='123456';
function Login({onDone}){
  const [step,setStep]=useState('creds');
  const [email,setEmail]=useState('');
  const [pw,setPw]=useState('');
  const [showPw,setShowPw]=useState(false);
  const [err,setErr]=useState('');
  const [loading,setLoading]=useState(false);
  const [otp,setOtp]=useState(['','','','','','']);
  const [countdown,setCountdown]=useState(45);
  const [canResend,setCanResend]=useState(false);
  const [toastMsg,showToast]=useToast();
  const refs=useRef([]);
  const timerRef=useRef(null);

  const pwStr=pw.length===0?0:pw.length<6?1:pw.length<10?2:/[A-Z]/.test(pw)&&/[0-9]/.test(pw)?4:3;
  const strCol=['','var(--r)','orange','var(--go)','var(--g)'][pwStr];
  const strLabel=['','Weak','Fair','Good','Strong'][pwStr];

  useEffect(()=>{
    if(step!=='otp') return;
    setCountdown(45); setCanResend(false);
    timerRef.current=setInterval(()=>{ setCountdown(c=>{ if(c<=1){clearInterval(timerRef.current);setCanResend(true);return 0;} return c-1; }); },1000);
    const fill=setTimeout(()=>{ setOtp(DEMO_CODE.split('')); setTimeout(()=>onDone(),600); },2500);
    return()=>{ clearInterval(timerRef.current); clearTimeout(fill); };
  },[step]);

  function submitCreds(){
    if(!email.trim()){setErr('Please enter your email or phone number.');return;}
    if(pw.length<6){setErr('Password must be at least 6 characters.');return;}
    setErr(''); setLoading(true);
    setTimeout(()=>{ setLoading(false); setStep('otp'); },1300);
  }
  function handleOtp(i,v){
    const c=v.replace(/\D/g,'').slice(-1);
    const next=[...otp]; next[i]=c; setOtp(next);
    if(c&&i<5) refs.current[i+1]?.focus();
    if(next.every(x=>x)) setTimeout(()=>onDone(),500);
  }
  function handleOtpKey(i,e){
    if(e.key==='Backspace'&&!otp[i]&&i>0) refs.current[i-1]?.focus();
  }
  function handleResend(){
    if(!canResend) return;
    setOtp(['','','','','','']); setCanResend(false); setCountdown(45);
    clearInterval(timerRef.current);
    timerRef.current=setInterval(()=>{ setCountdown(c=>{ if(c<=1){clearInterval(timerRef.current);setCanResend(true);return 0;} return c-1; }); },1000);
    showToast('Demo code re-sent: '+DEMO_CODE);
    setTimeout(()=>{ setOtp(DEMO_CODE.split('')); setTimeout(()=>onDone(),600); },2500);
  }

  if(step==='otp') return(
    <div style={{minHeight:'100vh',display:'flex',flexDirection:'column'}}>
      <Toast msg={toastMsg}/>
      <div className="hdr" style={{padding:'40px 24px 30px',textAlign:'center'}}>
        <div style={{fontSize:34,marginBottom:12}}>🔐</div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,color:'#fff',fontWeight:700}}>Verify your identity</div>
        <div style={{color:'rgba(255,255,255,.6)',fontSize:13,marginTop:8}}>Code sent to {email.replace(/(.{3}).*(@.*|$)/,'$1···$2')}</div>
        <div style={{display:'inline-flex',alignItems:'center',gap:6,background:'rgba(201,168,76,.15)',borderRadius:20,padding:'4px 12px',marginTop:12,color:'var(--go)',fontSize:11}}>
          <Shield size={12}/> ISO 27001 secured session
        </div>
      </div>
      <div style={{flex:1,padding:'24px',background:'var(--bg)'}}>
        <div className="a1" style={{background:'linear-gradient(135deg,#056B3C,#0A8A4E)',borderRadius:12,padding:'13px 16px',marginBottom:22,display:'flex',alignItems:'center',gap:12}}>
          <div style={{fontSize:22,flexShrink:0}}>🧪</div>
          <div>
            <div style={{color:'#fff',fontWeight:700,fontSize:13,marginBottom:2}}>Demo mode — auto-filling code</div>
            <div style={{color:'rgba(255,255,255,.8)',fontSize:12}}>Your demo code is{' '}
              <span style={{fontFamily:'monospace',fontSize:16,fontWeight:700,letterSpacing:4,color:'var(--go)'}}>{DEMO_CODE}</span>
              {' '}· filling in 2 s…</div>
          </div>
        </div>
        <div className="a2" style={{textAlign:'center',marginBottom:24}}>
          <div style={{fontSize:13,color:'var(--mt)',marginBottom:18}}>Enter the 6-digit verification code</div>
          <div className="otp-wrap">
            {otp.map((v,i)=>(
              <input key={i} ref={el=>refs.current[i]=el} className={`otp ${v?'f':''}`} value={v}
                onChange={e=>handleOtp(i,e.target.value)} onKeyDown={e=>handleOtpKey(i,e)}
                maxLength={1} inputMode="numeric" aria-label={`OTP digit ${i+1} of 6`} autoFocus={i===0}/>
            ))}
          </div>
        </div>
        <div className="a3" style={{textAlign:'center'}}>
          <div style={{fontSize:12,color:'var(--mt)',marginBottom:16}}>
            Didn't receive it?{' '}
            <button onClick={handleResend} disabled={!canResend}
              style={{background:'none',border:'none',fontFamily:"'DM Sans',sans-serif",fontSize:12,cursor:canResend?'pointer':'default',color:canResend?'var(--n)':'var(--mt)',fontWeight:500}}>
              {canResend?'Resend code':`Resend in ${countdown} s`}
            </button>
          </div>
          <button className="btn btn-o" style={{width:'auto',padding:'10px 22px'}} onClick={()=>setStep('creds')}>
            <ChevronLeft size={14}/> Change email
          </button>
        </div>
      </div>
    </div>
  );

  return(
    <div style={{minHeight:'100vh',display:'flex',flexDirection:'column'}}>
      <Toast msg={toastMsg}/>
      <div className="hdr" style={{padding:'48px 24px 36px'}}>
        <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:20}}>
          <div style={{fontSize:26}}>🏛️</div>
          <div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:'#fff',fontWeight:700}}>CBK FinLit Hub</div>
            <div style={{color:'rgba(255,255,255,.5)',fontSize:10,letterSpacing:1.5,textTransform:'uppercase'}}>Central Bank of Kenya</div>
          </div>
        </div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:26,color:'#fff',fontWeight:700}}>Welcome back</div>
        <div style={{color:'rgba(255,255,255,.6)',fontSize:13,marginTop:4}}>Sign in to your account</div>
      </div>
      <div style={{flex:1,padding:'28px 24px',background:'var(--bg)'}}>
        {err&&(
          <div className="a1" role="alert" aria-live="assertive" style={{background:'var(--rl)',border:'1px solid rgba(193,40,45,.2)',borderRadius:8,padding:'11px 14px',marginBottom:18,fontSize:13,color:'var(--r)',display:'flex',gap:8,alignItems:'flex-start'}}>
            <AlertCircle size={14} style={{marginTop:1,flexShrink:0}}/>{err}
          </div>
        )}
        <div style={{display:'flex',flexDirection:'column',gap:18}}>
          <div className="a1">
            <label htmlFor="l-email">Email or phone number</label>
            <input id="l-email" type="text" value={email} onChange={e=>{setEmail(e.target.value);setErr('');}}
              placeholder="john@email.com or 07XX XXX XXX" autoComplete="username" aria-required="true"
              className={err&&!email.trim()?'err':''}/>
          </div>
          <div className="a2">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:5}}>
              <label style={{marginBottom:0}} htmlFor="l-pw">Password</label>
              <button onClick={()=>showToast('Password reset link sent to your email.')}
                style={{background:'none',border:'none',color:'var(--n)',fontSize:12,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>
                Forgot password?
              </button>
            </div>
            <div style={{position:'relative'}}>
              <input id="l-pw" type={showPw?'text':'password'} value={pw}
                onChange={e=>{setPw(e.target.value);setErr('');}}
                onKeyDown={e=>e.key==='Enter'&&submitCreds()}
                placeholder="Enter your password" autoComplete="current-password" aria-required="true"
                style={{paddingRight:46}}/>
              <button onClick={()=>setShowPw(!showPw)} aria-label={showPw?'Hide password':'Show password'}
                style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'var(--mt)',display:'flex',alignItems:'center'}}>
                {showPw?<EyeOff size={16}/>:<Eye size={16}/>}
              </button>
            </div>
            {pw&&(
              <div style={{display:'flex',gap:8,alignItems:'center',marginTop:6}}>
                <div style={{flex:1,display:'flex',gap:3}}>
                  {[1,2,3,4].map(s=>(
                    <div key={s} style={{flex:1,height:3,borderRadius:2,background:s<=pwStr?strCol:'var(--br)',transition:'background .2s'}}/>
                  ))}
                </div>
                <span style={{fontSize:11,color:strCol,fontWeight:500}}>{strLabel}</span>
              </div>
            )}
          </div>
          <div className="a3">
            <label style={{display:'flex',alignItems:'center',gap:10,cursor:'pointer',textTransform:'none',letterSpacing:0,fontSize:13,color:'var(--mt)',fontWeight:400,marginBottom:0}}>
              <input type="checkbox" style={{accentColor:'var(--n)',width:16,height:16}} aria-label="Keep me signed in"/>
              Keep me signed in
            </label>
          </div>
          <div className="a4">
            <button className="btn btn-p" onClick={submitCreds} disabled={loading} aria-label="Continue to verification">
              {loading?<><Spinner/> Verifying…</>:'Continue →'}
            </button>
          </div>
          <div className="a5" style={{textAlign:'center',color:'var(--mt)',fontSize:13}}>
            New user?{' '}
            <button onClick={()=>openExt('https://dhowcsd.centralbank.go.ke')}
              style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:13}}>
              Create account on DhowCSD ↗
            </button>
          </div>
        </div>
        <div className="a6" style={{marginTop:28,padding:14,background:'var(--sf)',borderRadius:12,textAlign:'center',fontSize:11,color:'var(--mt)',lineHeight:1.7}}>
          <Shield size={11} style={{display:'inline',verticalAlign:'middle',marginRight:4}}/>
          TLS 1.3 · ISO/IEC 27001:2022 · WCAG 2.1 AA<br/>
          By signing in you agree to CBK's{' '}
          <button onClick={()=>openExt('https://www.centralbank.go.ke/terms-of-use/')} style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:11}}>Terms of Use ↗</button>
          {' '}and{' '}
          <button onClick={()=>openExt('https://www.centralbank.go.ke/privacy-policy/')} style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:11}}>Privacy Policy ↗</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   DASHBOARD
═══════════════════════════════════════════════════════════ */
function Dashboard({nav}){
  const modules=[
    {id:'calc',  icon:'📊', bg:'rgba(13,33,55,.08)',   title:'Yield calculator',      desc:'T-Bills & Treasury Bonds',     badge:'Updated'},
    {id:'guide', icon:'🧭', bg:'rgba(5,107,60,.08)',   title:'DhowCSD guide',         desc:'Step-by-step + common mistakes',badge:'New'},
    {id:'elig',  icon:'✅', bg:'rgba(5,107,60,.08)',   title:'Am I eligible?',        desc:'CDS account qualification',    badge:null},
    {id:'infl',  icon:'📈', bg:'rgba(193,40,45,.08)',  title:'Inflation tracker',     desc:'CPI, CBR & purchasing power',  badge:null},
    {id:'news',  icon:'📰', bg:'rgba(201,168,76,.12)', title:'CBK News',              desc:'Latest updates Apr 2026',      badge:'Live'},
    {id:'bnks',  icon:'🏦', bg:'rgba(13,33,55,.08)',   title:'Licensed institutions', desc:'CBK-regulated banks & MFBs',  badge:null},
    {id:'pay',   icon:'💸', bg:'rgba(5,107,60,.08)',   title:'Payment systems',       desc:'KEPSS, M-Pesa, KESONIA',       badge:null},
    {id:'ccf',   icon:'🔍', bg:'rgba(201,168,76,.12)', title:'Currency security',     desc:'Counterfeit detection guide',  badge:null},
  ];

  return(
    <div style={{paddingBottom:80}}>
      <div className="hdr" style={{padding:'20px 20px 26px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
          <div>
            <div style={{color:'rgba(255,255,255,.55)',fontSize:12,marginBottom:3}}>Good morning,</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:'#fff',fontWeight:700}}>John K. 👋</div>
          </div>
          <div style={{width:40,height:40,borderRadius:'50%',background:'var(--go)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,fontWeight:700,color:'var(--n)'}}>JK</div>
        </div>

        {/* Live rates */}
        <div style={{display:'flex',gap:8,marginTop:16}}>
          {[
            [`${LIVE.cbr}%`,'CBR Apr 2026','var(--go)'],
            [`${LIVE.cpi_mar26}%`,'CPI Mar 2026','#fff'],
            [`${LIVE.tbill_364}%`,'364-day T-Bill','#fff'],
          ].map(([v,l,c],i)=>(
            <div key={i} style={{flex:1,background:'rgba(255,255,255,.1)',borderRadius:12,padding:'10px 8px',border:'1px solid rgba(255,255,255,.1)'}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,color:c,fontWeight:700}}>{v}</div>
              <div style={{fontSize:9,color:'rgba(255,255,255,.5)',marginTop:2,letterSpacing:.5,textTransform:'uppercase'}}>{l}</div>
            </div>
          ))}
        </div>

        {/* Auction alert */}
        <div style={{marginTop:12,background:'rgba(201,168,76,.18)',borderRadius:10,padding:'9px 13px',display:'flex',alignItems:'center',gap:8,border:'1px solid rgba(201,168,76,.28)'}}>
          <Bell size={13} style={{color:'var(--go)',flexShrink:0}}/>
          <div>
            <div style={{color:'var(--go)',fontSize:9,fontWeight:500,letterSpacing:.5,textTransform:'uppercase'}}>Next CBK Auction</div>
            <div style={{color:'#fff',fontSize:12}}>Wednesday, 16 Apr 2026 · 2:00 PM</div>
          </div>
          <RateBadge/>
        </div>
      </div>

      <div style={{padding:'14px 18px 0'}}>
        {/* DhowCSD banner */}
        <div style={{background:'linear-gradient(135deg,#056B3C,#0A8A4E)',borderRadius:13,padding:'15px 17px',display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18}}>
          <div>
            <div style={{color:'#fff',fontWeight:700,fontSize:14}}>DhowCSD · 96,000+ accounts</div>
            <div style={{color:'rgba(255,255,255,.7)',fontSize:12,marginTop:2}}>Now with M-Pesa payments · Open yours free</div>
          </div>
          <button onClick={()=>openExt('https://dhowcsd.centralbank.go.ke')}
            style={{background:'#fff',color:'var(--g)',border:'none',borderRadius:8,padding:'8px 15px',fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",flexShrink:0}}>
            Open ↗
          </button>
        </div>

        {/* Stats row */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8,marginBottom:18}}>
          {[
            ['96K+','DhowCSD accounts','var(--g)'],
            ['79%','Individual investors','var(--n)'],
            ['425 bps','CBR cut since Aug 24','var(--go)'],
          ].map(([v,l,c],i)=>(
            <div key={i} style={{background:'var(--sf)',borderRadius:12,padding:'11px 9px',border:'1px solid rgba(232,227,219,.65)',textAlign:'center'}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:c,fontWeight:700}}>{v}</div>
              <div style={{fontSize:9,color:'var(--mt)',marginTop:2,lineHeight:1.3}}>{l}</div>
            </div>
          ))}
        </div>

        <div className="st" style={{marginBottom:12}}>Tools & resources</div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:11}}>
          {modules.map((m,i)=>(
            <div key={m.id} className={`card a${(i%6)+1}`} onClick={()=>nav(m.id)}
              role="button" tabIndex={0} onKeyDown={e=>e.key==='Enter'&&nav(m.id)} aria-label={`Open ${m.title}`}
              style={{cursor:'pointer',transition:'transform .15s'}}
              onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
              onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                <div style={{width:42,height:42,borderRadius:11,background:m.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>{m.icon}</div>
                {m.badge&&<span className={`bdg ${m.badge==='New'||m.badge==='Live'?'bdg-g':m.badge==='Updated'?'bdg-go':'bdg-n'}`}>{m.badge}</span>}
              </div>
              <div style={{fontWeight:500,fontSize:13,color:'var(--tx)',lineHeight:1.2,marginBottom:3}}>{m.title}</div>
              <div style={{fontSize:11,color:'var(--mt)',lineHeight:1.4}}>{m.desc}</div>
            </div>
          ))}
        </div>

        <div style={{margin:'16px 0',padding:'12px 14px',background:'var(--sf)',borderRadius:11,borderLeft:'3px solid var(--go)'}}>
          <div style={{fontSize:11,color:'var(--mt)',lineHeight:1.7}}>
            <AlertCircle size={11} style={{display:'inline',verticalAlign:'middle',marginRight:4,color:'var(--go)'}}/>
            <strong style={{color:'var(--tx)'}}>Disclaimer:</strong> Rates are indicative. For live auctions visit{' '}
            <button onClick={()=>openExt('https://dhowcsd.centralbank.go.ke')} style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:11,textDecoration:'underline'}}>dhowcsd.centralbank.go.ke ↗</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   NEWS SCREEN
═══════════════════════════════════════════════════════════ */
function NewsScreen({back}){
  const [open,setOpen]=useState(null);
  return(
    <div style={{paddingBottom:80}}>
      <PageHeader title="CBK News & Updates" sub="Latest from centralbank.go.ke · Apr 2026" onBack={back}/>
      <div style={{padding:'16px 18px 0'}}>
        <div className="a1" style={{display:'flex',alignItems:'center',gap:8,marginBottom:14}}>
          <RateBadge/>
          <span style={{fontSize:12,color:'var(--mt)'}}>Data sourced from CBK official website</span>
        </div>
        {NEWS.map((n,i)=>(
          <div key={n.id} className={`card a${(i%4)+1}`}
            style={{marginBottom:10,cursor:'pointer',border:`1.5px solid ${open===n.id?'var(--n)':'transparent'}`,transition:'border-color .15s'}}
            onClick={()=>setOpen(open===n.id?null:n.id)}
            role="button" tabIndex={0} aria-expanded={open===n.id}
            onKeyDown={e=>e.key==='Enter'&&setOpen(open===n.id?null:n.id)}>
            <div style={{display:'flex',alignItems:'flex-start',gap:12}}>
              <div style={{width:42,height:42,borderRadius:11,background:'rgba(13,33,55,.06)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0}}>{n.icon}</div>
              <div style={{flex:1}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:3}}>
                  <div style={{display:'flex',gap:6,alignItems:'center'}}>
                    <span className={`bdg ${n.hot?'bdg-r':'bdg-n'}`}>{n.tag}</span>
                  </div>
                  <div style={{display:'flex',alignItems:'center',gap:6}}>
                    <span style={{fontSize:10,color:'var(--mt)'}}>{n.date}</span>
                    {open===n.id?<ChevronUp size={13} style={{color:'var(--mt)'}}/>:<ChevronDown size={13} style={{color:'var(--mt)'}}/>}
                  </div>
                </div>
                <div style={{fontWeight:500,fontSize:14,color:'var(--tx)',lineHeight:1.4}}>{n.title}</div>
              </div>
            </div>
            {open===n.id&&(
              <div style={{marginTop:14,paddingTop:14,borderTop:'1px solid var(--br)'}}>
                <div style={{fontSize:13,color:'var(--mt)',lineHeight:1.7,marginBottom:14}}>{n.body}</div>
                <button onClick={e=>{e.stopPropagation();openExt(n.url);}}
                  className="btn btn-p" style={{width:'auto',padding:'9px 18px',fontSize:13}}>
                  Read more ↗
                </button>
              </div>
            )}
          </div>
        ))}
        <div style={{padding:'12px 14px',background:'var(--sf)',borderRadius:11,fontSize:11,color:'var(--mt)',lineHeight:1.7,marginTop:4}}>
          Full monetary policy statements:{' '}
          <button onClick={()=>openExt('https://www.centralbank.go.ke/monetary-policy/')} style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:11,textDecoration:'underline'}}>
            centralbank.go.ke/monetary-policy ↗
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   DHOWCSD GUIDE SCREEN
═══════════════════════════════════════════════════════════ */
function GuideScreen({back}){
  const [tab,setTab]=useState('steps');
  const [openTip,setOpenTip]=useState(null);

  return(
    <div style={{paddingBottom:80}}>
      <PageHeader title="DhowCSD Guide" sub="How to open your account · Common mistakes" onBack={back}/>
      <div style={{padding:'16px 18px 0'}}>

        <div className="chip-row a1" style={{marginBottom:16}}>
          {[['steps','8-step guide'],['mistakes','Common mistakes (Angela Kariuki CPA-K)'],['docs','Documents needed']].map(([v,l])=>(
            <button key={v} className={`chip ${tab===v?'on':''}`} onClick={()=>setTab(v)}>{l}</button>
          ))}
        </div>

        {tab==='steps'&&(
          <div key="steps">
            <div className="card-d a1" style={{marginBottom:16}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,marginBottom:8}}>Open in 48 hours</div>
              <div style={{fontSize:13,opacity:.8,lineHeight:1.7}}>
                DhowCSD account opening is now fully digital. The old process took 14 working days and required a physical CBK visit. Now, accounts are ready in 48 hours — with over{' '}
                <strong style={{color:'var(--go)'}}>96,000 accounts</strong> already opened since July 2023.
              </div>
              <div style={{display:'flex',gap:8,marginTop:12,flexWrap:'wrap'}}>
                <button onClick={()=>openExt('https://play.google.com/store/apps/details?id=csd.investor.portal.dhow&hl=en')}
                  style={{background:'rgba(255,255,255,.12)',border:'none',color:'#fff',borderRadius:8,padding:'7px 14px',fontSize:12,cursor:'pointer',fontFamily:"'DM Sans',sans-serif"}}>
                  📱 Google Play ↗
                </button>
                <button onClick={()=>openExt('https://dhowcsd.centralbank.go.ke')}
                  style={{background:'rgba(255,255,255,.12)',border:'none',color:'#fff',borderRadius:8,padding:'7px 14px',fontSize:12,cursor:'pointer',fontFamily:"'DM Sans',sans-serif"}}>
                  🌐 Web portal ↗
                </button>
              </div>
            </div>

            {CSD_STEPS.map((s,i)=>(
              <div key={s.n} className={`a${(i%5)+1}`} style={{display:'flex',gap:14,marginBottom:16}}>
                <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
                  <div className="step-num">{s.n}</div>
                  {i<CSD_STEPS.length-1&&<div className="step-line"/>}
                </div>
                <div className="card" style={{flex:1,marginBottom:0}}>
                  <div style={{display:'flex',gap:10,alignItems:'flex-start',marginBottom:6}}>
                    <span style={{fontSize:18}}>{s.icon}</span>
                    <div style={{fontWeight:500,fontSize:14,color:'var(--n)'}}>{s.title}</div>
                  </div>
                  <div style={{fontSize:13,color:'var(--mt)',lineHeight:1.7}}>{s.detail}</div>
                  {s.link&&(
                    <button onClick={()=>openExt(s.link)}
                      style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:12,marginTop:8,padding:0,textDecoration:'underline',display:'flex',alignItems:'center',gap:4}}>
                      Open ↗
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==='mistakes'&&(
          <div key="mistakes">
            <div style={{background:'rgba(193,40,45,.07)',borderRadius:13,padding:'14px 16px',marginBottom:16,borderLeft:'4px solid var(--r)'}}>
              <div style={{fontWeight:700,fontSize:13,color:'var(--r)',marginBottom:4}}>⚠️ Common DhowCSD account opening pitfalls</div>
              <div style={{fontSize:12,color:'var(--mt)',lineHeight:1.7}}>
                These are the most frequently reported reasons for DhowCSD registration rejection or delay. Sourced from Angela Kariuki (CPA-K) and community insights.{' '}
                <button onClick={()=>openExt('https://www.linkedin.com/in/angela-kariuki-cpa-k/')}
                  style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:12,textDecoration:'underline'}}>
                  Follow Angela on LinkedIn ↗
                </button>
              </div>
            </div>

            {CSD_MISTAKES.map((m,i)=>(
              <div key={i} className={`card a${(i%4)+1}`}
                style={{marginBottom:10,cursor:'pointer',border:`1.5px solid ${openTip===i?'var(--r)':'transparent'}`,transition:'border-color .15s'}}
                onClick={()=>setOpenTip(openTip===i?null:i)}
                role="button" tabIndex={0} aria-expanded={openTip===i}
                onKeyDown={e=>e.key==='Enter'&&setOpenTip(openTip===i?null:i)}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div style={{display:'flex',gap:10,alignItems:'center'}}>
                    <span style={{fontSize:20}}>{m.icon}</span>
                    <div style={{fontWeight:500,fontSize:14,color:'var(--tx)',lineHeight:1.3}}>{m.title}</div>
                  </div>
                  {openTip===i?<ChevronUp size={14} style={{color:'var(--mt)',flexShrink:0}}/>:<ChevronDown size={14} style={{color:'var(--mt)',flexShrink:0}}/>}
                </div>
                {openTip===i&&(
                  <div style={{marginTop:12,paddingTop:12,borderTop:'1px solid var(--br)',fontSize:13,color:'var(--mt)',lineHeight:1.7}}>
                    {m.tip}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab==='docs'&&(
          <div key="docs">
            <div className="card-d a1" style={{marginBottom:16}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,marginBottom:10}}>Documents checklist</div>
              <div style={{fontSize:12,opacity:.7,lineHeight:1.7}}>Prepare these before you start. Upload must be completed within 7 days of creating your profile.</div>
            </div>
            {[
              {icon:'📧',title:'Valid email address',req:'Required',note:'Must be accessible — verification token and account notifications go here. Check spam folder.'},
              {icon:'📱',title:'Active Kenyan mobile number',req:'Required',note:"Registered with a Kenyan MNO (Safaricom, Airtel, Telkom). Used for SMS notifications."},
              {icon:'🪪',title:'National ID / Passport / Alien card',req:'Required',note:'Clear, legible scan or photo. Names on DhowCSD MUST match this document exactly.'},
              {icon:'📑',title:'KRA PIN certificate',req:'Required',note:"Download from itax.kra.go.ke. Your PIN must be active. Individual PINs start with 'A0…'"},
              {icon:'📸',title:'Recent passport-size photo',req:'Required',note:'Colour photo, taken within 6 months, plain background, full face visible, not blurry.'},
              {icon:'🏦',title:'CBK-licensed bank account details',req:'Required',note:'Account name, number, and bank name. This is your settlement account for all payments.'},
              {icon:'📜',title:'Tax exemption certificate',req:'Optional',note:'Only needed if you qualify for a tax exemption (e.g., Infrastructure Bonds have 0% WHT).'},
              {icon:'📈',title:'NSE stockbroker details',req:'Optional',note:'Only needed if you want to trade on the secondary market. You can add this later.'},
            ].map((d,i)=>(
              <div key={i} className={`card a${(i%5)+1}`} style={{marginBottom:9,display:'flex',gap:12,alignItems:'flex-start'}}>
                <div style={{width:38,height:38,borderRadius:10,background:'rgba(13,33,55,.06)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0}}>{d.icon}</div>
                <div style={{flex:1}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:3}}>
                    <div style={{fontWeight:500,fontSize:14,color:'var(--tx)'}}>{d.title}</div>
                    <span className={`bdg ${d.req==='Required'?'bdg-r':'bdg-go'}`}>{d.req}</span>
                  </div>
                  <div style={{fontSize:12,color:'var(--mt)',lineHeight:1.6}}>{d.note}</div>
                </div>
              </div>
            ))}
            <button onClick={()=>openExt('https://dhowcsd.centralbank.go.ke')} className="btn btn-p" style={{marginTop:8}}>
              Start registration on DhowCSD ↗
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   YIELD CALCULATOR
═══════════════════════════════════════════════════════════ */
function Calc({back}){
  const [type,setType]=useState('bill');
  const [fv,setFv]=useState('100000');
  const [days,setDays]=useState('364');
  const [byear,setByear]=useState(10);
  const [override,setOverride]=useState('');
  const [wht,setWht]=useState(true);

  const fvNum=parseFloat(fv)||0;
  const baseR=type==='bill'?TBILL[parseInt(days)]:TBONDS.find(b=>b.y===byear)?.r||15;
  const rate=parseFloat(override)||baseR;
  const valid=fvNum>=50000;

  const br=valid&&type==='bill'?calcBill(fvNum,parseInt(days),rate):valid?calcBond(fvNum,rate,byear,wht):null;
  const grossYld=valid&&type==='bill'&&br?((br.disc/br.price)*(365/parseInt(days))*100).toFixed(2):null;

  return(
    <div style={{paddingBottom:80}}>
      <PageHeader title="Yield calculator" sub="Treasury Bills & Bonds" onBack={back}/>
      <div style={{padding:20}}>
        {/* Data freshness */}
        <div className="a1" style={{display:'flex',alignItems:'center',gap:6,marginBottom:14,padding:'8px 12px',background:'var(--gl)',borderRadius:8}}>
          <RateBadge/>
          <span style={{fontSize:12,color:'var(--g)'}}>Rates sourced from CBK auction data — {LIVE.last_updated}</span>
        </div>

        <div className="chip-row" style={{marginBottom:18}}>
          {[['bill','Treasury Bills'],['bond','Treasury Bonds']].map(([id,l])=>(
            <button key={id} className={`chip ${type===id?'on':''}`} onClick={()=>{setType(id);setOverride('');}}>{l}</button>
          ))}
        </div>

        <div className="card a2" style={{marginBottom:14}}>
          <div style={{fontWeight:500,color:'var(--n)',marginBottom:16,fontSize:15}}>Investment parameters</div>
          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            <div>
              <label htmlFor="c-fv">Face value (KSh)</label>
              <input id="c-fv" type="number" value={fv} onChange={e=>setFv(e.target.value)} min="50000" step="10000" aria-label="Face value in Kenya Shillings"/>
              {fvNum>0&&fvNum<50000&&(
                <div style={{fontSize:11,color:'var(--r)',marginTop:4,display:'flex',gap:4,alignItems:'center'}}>
                  <AlertCircle size={11}/> Minimum face value is KSh 50,000
                </div>
              )}
            </div>
            {type==='bill'?(
              <div>
                <label>Tenor</label>
                <div className="chip-row">
                  {[['91','91 days'],['182','182 days'],['364','364 days']].map(([d,l])=>(
                    <button key={d} className={`chip ${days===d?'on':''}`} onClick={()=>{setDays(d);setOverride('');}}>{l}</button>
                  ))}
                </div>
                <div style={{fontSize:12,color:'var(--mt)',marginTop:6}}>Indicative rate: <strong style={{color:'var(--n)'}}>{TBILL[parseInt(days)]}%</strong> <span style={{color:'var(--mt)'}}>(Apr 2026)</span></div>
              </div>
            ):(
              <div>
                <label>Bond tenor</label>
                <div className="chip-row" style={{flexWrap:'wrap'}}>
                  {TBONDS.map(b=>(
                    <button key={b.y} className={`chip ${byear===b.y?'on':''}`} onClick={()=>{setByear(b.y);setOverride('');}}>{b.l}</button>
                  ))}
                </div>
                <div style={{fontSize:12,color:'var(--mt)',marginTop:6}}>
                  Indicative coupon: <strong style={{color:'var(--n)'}}>{TBONDS.find(b=>b.y===byear)?.r}% p.a.</strong>
                  {byear>=10&&<span style={{color:'var(--go)',marginLeft:8}}>10% WHT</span>}
                  {byear<10&&<span style={{color:'var(--r)',marginLeft:8}}>15% WHT</span>}
                </div>
              </div>
            )}
            <div>
              <label htmlFor="c-rate">Override rate (%) — optional</label>
              <input id="c-rate" type="number" value={override} onChange={e=>setOverride(e.target.value)} placeholder={`Indicative: ${baseR}%`} step="0.01" min="0" max="100"/>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <div style={{fontSize:14,fontWeight:500}}>Apply withholding tax</div>
                <div style={{fontSize:11,color:'var(--mt)'}}>{type==='bond'&&byear>=10?'10%':'15%'} on investment income</div>
              </div>
              <button className={`tgl ${wht?'on':'off'}`} onClick={()=>setWht(!wht)} role="switch" aria-checked={wht} aria-label="Toggle withholding tax"/>
            </div>
          </div>
        </div>

        {valid&&br&&(
          <div className="card-d a3">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700}}>Returns summary</div>
              <span className="bdg bdg-go">Estimated</span>
            </div>
            {type==='bill'&&(
              <>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
                  <ResultRow label="You pay today"        val={ksh(br.price)} hi/>
                  <ResultRow label="Face value at maturity" val={ksh(fvNum)}/>
                  <ResultRow label="Gross discount income" val={ksh(br.disc)}/>
                  <ResultRow label="WHT (15%)"            val={wht?`–${ksh(br.wht)}`:'Not applied'} warn={wht}/>
                  <ResultRow label="Net income"           val={ksh(wht?br.net:br.disc)} hi/>
                  <ResultRow label="Net yield p.a."       val={`${(wht?br.yld:parseFloat(grossYld)).toFixed(2)}%`} hi/>
                </div>
                <div style={{background:'rgba(255,255,255,.08)',borderRadius:10,padding:13,fontSize:12,lineHeight:1.8}}>
                  💡 Invest <strong>{ksh(br.price)}</strong> today. After <strong>{days} days</strong>, receive <strong>{ksh(fvNum)}</strong>. Net gain after WHT: <strong style={{color:'var(--go)'}}>{ksh(wht?br.net:br.disc)}</strong>
                </div>
              </>
            )}
            {type==='bond'&&(
              <>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
                  <ResultRow label="Coupon rate p.a."     val={`${rate}%`} hi/>
                  <ResultRow label="Semi-annual coupon"   val={ksh(br.coupon)}/>
                  <ResultRow label="WHT per coupon"       val={wht?`–${ksh(br.wht)}`:'Not applied'} warn={wht}/>
                  <ResultRow label="Net per payment"      val={ksh(br.netC)} hi/>
                  <ResultRow label="Total coupon income"  val={ksh(br.income)}/>
                  <ResultRow label="Total incl. principal" val={ksh(br.total)} hi/>
                </div>
                <div style={{background:'rgba(255,255,255,.08)',borderRadius:10,padding:13,fontSize:12,lineHeight:1.8}}>
                  💡 Invest <strong>{ksh(fvNum)}</strong>. Every 6 months receive <strong>{ksh(br.netC)}</strong> net. Over <strong>{byear} years</strong>, total: <strong style={{color:'var(--go)'}}>{ksh(br.total)}</strong>
                </div>
              </>
            )}
          </div>
        )}

        <div style={{marginTop:14,fontSize:11,color:'var(--mt)',lineHeight:1.7,padding:'12px 14px',background:'var(--sf)',borderRadius:10}}>
          Rates are indicative from CBK auction data (Apr 2026). Actual rates set competitively at auction. Visit{' '}
          <button onClick={()=>openExt('https://dhowcsd.centralbank.go.ke')} style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:11,textDecoration:'underline'}}>dhowcsd.centralbank.go.ke ↗</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ELIGIBILITY
═══════════════════════════════════════════════════════════ */
function Elig({back,navBanks}){
  const [node,setNode]=useState('start');
  const [hist,setHist]=useState([]);

  function answer(dir){
    const cur=TREE[node];
    if(!cur||cur.result) return;
    setHist(h=>[...h,node]);
    setNode(cur[dir]);
  }
  function goBack(){ if(!hist.length) return; setNode(hist[hist.length-1]); setHist(h=>h.slice(0,-1)); }
  function reset(){ setNode('start'); setHist([]); }

  const cur=TREE[node];
  const res=cur?.result?RMAP[cur.result]:null;
  const pct=Math.min(100,(hist.length/4)*100);
  const resBg=res?{g:'linear-gradient(135deg,#056B3C,#0A8A4E)',n:'linear-gradient(135deg,#0D2137,#1A3558)',go:'linear-gradient(135deg,#9B6E0E,#C9A84C)'}[res.col]:'';

  return(
    <div style={{paddingBottom:80}}>
      <PageHeader title="Am I eligible?" sub="CDS account qualification check" onBack={back}/>
      <div style={{padding:20}}>
        <div className="a1" style={{marginBottom:20}}>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'var(--mt)',marginBottom:5}}>
            <span>Step {hist.length+(res?0:1)} of 4</span><span>{Math.round(pct)}% complete</span>
          </div>
          <div className="prog"><div className="prog-f" style={{width:`${pct}%`}}/></div>
        </div>

        {res?(
          <div key={node} className="a1" style={{background:resBg,borderRadius:14,padding:24,textAlign:'center',color:'#fff'}}>
            <div style={{fontSize:38,marginBottom:12}}>{res.col==='g'?'🎉':res.col==='go'?'🔑':'🏦'}</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,marginBottom:12}}>{res.title}</div>
            <div style={{fontSize:14,opacity:.85,lineHeight:1.7,marginBottom:22}}>{res.text}</div>
            <button onClick={()=>{
              if(res.cta.includes('DhowCSD')) openExt('https://dhowcsd.centralbank.go.ke');
              else if(res.cta.includes('mandate')) openExt('https://www.centralbank.go.ke/government-securities/');
              else if(res.cta.includes('bank')) navBanks();
            }}
              style={{background:'rgba(255,255,255,.92)',color:res.col==='g'?'var(--g)':res.col==='n'?'var(--n)':'#7D5E0A',border:'none',borderRadius:8,padding:'12px 24px',fontWeight:700,fontSize:14,cursor:'pointer',width:'100%',fontFamily:"'DM Sans',sans-serif",marginBottom:10}}>
              {res.cta}
            </button>
            <button onClick={reset} style={{background:'rgba(255,255,255,.15)',color:'#fff',border:'none',borderRadius:8,padding:'10px 24px',fontWeight:500,fontSize:13,cursor:'pointer',width:'100%',fontFamily:"'DM Sans',sans-serif",display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
              <RefreshCw size={13}/> Start over
            </button>
          </div>
        ):cur?(
          <div key={node} className="a1 card" style={{textAlign:'center',padding:28}}>
            <div style={{fontSize:36,marginBottom:16}}>{cur.icon}</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:'var(--n)',marginBottom:22,lineHeight:1.4}}>{cur.q}</div>
            <div style={{display:'flex',gap:12,justifyContent:'center'}}>
              <button onClick={()=>answer('y')} style={{background:'var(--g)',color:'#fff',border:'none',borderRadius:8,padding:'12px 28px',fontSize:15,fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",display:'flex',alignItems:'center',gap:6}}>
                <Check size={14}/> Yes
              </button>
              <button onClick={()=>answer('n')} style={{background:'var(--rl)',color:'var(--r)',border:'1.5px solid var(--r)',borderRadius:8,padding:'12px 28px',fontSize:15,fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",display:'flex',alignItems:'center',gap:6}}>
                <X size={14}/> No
              </button>
            </div>
            {hist.length>0&&(
              <button onClick={goBack} style={{background:'none',border:'none',color:'var(--mt)',fontSize:12,cursor:'pointer',marginTop:18,fontFamily:"'DM Sans',sans-serif",textDecoration:'underline',display:'flex',alignItems:'center',gap:4,margin:'18px auto 0'}}>
                <ChevronLeft size={12}/> Go back
              </button>
            )}
          </div>
        ):null}

        <div style={{marginTop:18,background:'var(--sf)',borderRadius:12,padding:15}}>
          <div style={{fontSize:12,fontWeight:500,color:'var(--n)',marginBottom:7,display:'flex',alignItems:'center',gap:5}}>
            <Info size={12}/> About DhowCSD
          </div>
          <div style={{fontSize:12,color:'var(--mt)',lineHeight:1.7}}>
            Launched July 31, 2023. Over <strong>96,000 accounts</strong> by Aug 2024 (+112%). Minimum face value: <strong>KSh 50,000</strong>. Accounts ready in <strong>48 hours</strong>. M-Pesa payments up to <strong>KSh 250,000</strong> now live.
          </div>
          <button onClick={()=>openExt('https://dhowcsd.centralbank.go.ke')} style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:12,marginTop:6,textDecoration:'underline',display:'flex',alignItems:'center',gap:4}}>
            Go to DhowCSD ↗
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   INFLATION TRACKER
═══════════════════════════════════════════════════════════ */
function Infl({back}){
  const [tab,setTab]=useState('cbr');
  const [amt,setAmt]=useState('100000');

  const a=Math.max(0,parseFloat(amt)||0);
  const avg=CPI_DATA.reduce((s,d)=>s+d.cpi,0)/CPI_DATA.length;
  const yr=a/(1+avg/100);
  const ero=a-yr;
  const tbillNet=a*LIVE.tbill_364*0.01*0.85;

  const TT=({active,payload,label})=>!active||!payload?.length?null:(
    <div style={{background:'var(--sf)',border:'1px solid var(--br)',borderRadius:8,padding:'9px 13px',fontSize:12}}>
      <div style={{fontWeight:500,color:'var(--n)',marginBottom:3}}>{label}</div>
      {payload.map(p=><div key={p.dataKey} style={{color:p.color}}>{p.name}: {typeof p.value==='number'?p.value.toFixed(2)+'%':p.value}</div>)}
    </div>
  );

  return(
    <div style={{paddingBottom:80}}>
      <PageHeader title="Inflation & CBR tracker" sub="KNBS CPI · CBK monetary policy · Apr 2026" onBack={back}/>
      <div style={{padding:20}}>

        <div className="chip-row a1" style={{marginBottom:18}}>
          {[['cbr','CBR history'],['cpi','CPI chart'],['power','Buying power'],['tomato','Tomato test']].map(([v,l])=>(
            <button key={v} className={`chip ${tab===v?'on':''}`} onClick={()=>setTab(v)}>{l}</button>
          ))}
        </div>

        <div className="a2" style={{display:'flex',gap:8,marginBottom:18}}>
          {[[`${LIVE.cbr}%`,'CBR Apr 2026','var(--g)'],[`${LIVE.cpi_mar26}%`,'CPI Mar 2026','var(--n)'],[`${avg.toFixed(1)}%`,'12m avg CPI','var(--go)']].map(([v,l,c],i)=>(
            <div key={i} style={{flex:1,background:'var(--sf)',borderRadius:12,padding:'13px 10px',border:'1px solid rgba(232,227,219,.65)'}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,color:c,fontWeight:700}}>{v}</div>
              <div style={{fontSize:10,color:'var(--mt)',marginTop:3,letterSpacing:.3}}>{l}</div>
            </div>
          ))}
        </div>

        {tab==='cbr'&&(
          <div key="cbr" className="card a3">
            <div style={{fontWeight:500,color:'var(--n)',marginBottom:4}}>Central Bank Rate — 10 consecutive cuts</div>
            <div style={{fontSize:11,color:'var(--mt)',marginBottom:14}}>Aug 2024 to Apr 2026 · total 425 bps cut</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MPC_HISTORY} margin={{top:5,right:5,bottom:5,left:-20}}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--br)"/>
                <XAxis dataKey="d" tick={{fontSize:9}}/>
                <YAxis tick={{fontSize:10}} domain={[8,14]}/>
                <Tooltip content={<TT/>}/>
                <ReferenceLine y={LIVE.cbr} stroke="var(--go)" strokeDasharray="5 3" label={{value:`${LIVE.cbr}%`,fill:'var(--go)',fontSize:10}}/>
                <Line type="monotone" dataKey="r" name="CBR %" stroke="var(--n)" strokeWidth={2.5} dot={{fill:'var(--n)',r:3}}/>
              </LineChart>
            </ResponsiveContainer>
            <div style={{marginTop:12,background:'rgba(5,107,60,.07)',borderRadius:10,padding:12,fontSize:12,color:'var(--g)',lineHeight:1.7}}>
              ✅ The MPC held the CBR at {LIVE.cbr}% on April 8, 2026 — pausing after 10 consecutive cuts totalling 425 bps since August 2024. Inflation stands at {LIVE.cpi_mar26}%, below the 5% midpoint target.
            </div>
          </div>
        )}

        {tab==='cpi'&&(
          <div key="cpi" className="card a3">
            <div style={{fontWeight:500,color:'var(--n)',marginBottom:4}}>Kenya CPI — Apr 2025 to Mar 2026</div>
            <div style={{fontSize:11,color:'var(--mt)',marginBottom:14}}>Target band: 2.5%–7.5% · Midpoint: 5.0%</div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={CPI_DATA} margin={{top:5,right:5,bottom:5,left:-20}}>
                <defs><linearGradient id="cpiGr" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#C1282D" stopOpacity={0.2}/><stop offset="95%" stopColor="#C1282D" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--br)"/>
                <XAxis dataKey="m" tick={{fontSize:10}}/>
                <YAxis tick={{fontSize:10}} domain={[0,8]}/>
                <Tooltip content={<TT/>}/>
                <ReferenceLine y={5} stroke="var(--go)" strokeDasharray="4 3"/>
                <Area type="monotone" dataKey="cpi" name="CPI %" stroke="#C1282D" strokeWidth={2.5} fill="url(#cpiGr)" dot={{fill:'#C1282D',r:3}}/>
              </AreaChart>
            </ResponsiveContainer>
            <div style={{marginTop:10,fontSize:11,color:'var(--mt)',textAlign:'center'}}>Gold dashed line = 5% CBK midpoint target · Source: KNBS</div>
          </div>
        )}

        {tab==='power'&&(
          <div key="power">
            <div className="card" style={{marginBottom:13}}>
              <div style={{fontWeight:500,color:'var(--n)',marginBottom:14}}>Purchasing power erosion</div>
              <div style={{marginBottom:14}}>
                <label htmlFor="i-amt">Your amount (KSh)</label>
                <input id="i-amt" type="number" value={amt} onChange={e=>setAmt(e.target.value)} min="0"/>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:12}}>
                <div style={{background:'var(--gol)',borderRadius:10,padding:13}}>
                  <div style={{fontSize:11,color:'#7D5E0A',fontWeight:500}}>TODAY</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,color:'var(--n)',fontWeight:700,marginTop:3}}>{ksh(a)}</div>
                </div>
                <div style={{background:'var(--gl)',borderRadius:10,padding:13}}>
                  <div style={{fontSize:11,color:'var(--g)',fontWeight:500}}>REAL 12 MO AGO</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,color:'var(--n)',fontWeight:700,marginTop:3}}>{ksh(yr)}</div>
                </div>
              </div>
              <div style={{background:'var(--rl)',borderRadius:10,padding:12,marginBottom:10,fontSize:12,color:'var(--r)',fontWeight:500}}>
                Eroded by {ksh(ero)} ({avg.toFixed(1)}% avg CPI)
              </div>
              <div style={{background:'var(--gl)',borderRadius:10,padding:12,fontSize:12,color:'var(--g)',fontWeight:500}}>
                ✅ A 364-day T-Bill at {LIVE.tbill_364}% earns {ksh(tbillNet)} net (after 15% WHT) — well ahead of inflation
              </div>
            </div>
          </div>
        )}

        {tab==='tomato'&&(
          <div key="tomato" className="card a3">
            <div style={{fontWeight:500,color:'var(--n)',marginBottom:14}}>🍅 The tomato test</div>
            <div style={{fontSize:13,color:'var(--mt)',lineHeight:1.7,marginBottom:18}}>
              CBK's famous analogy: if tomatoes cost <strong>KSh 100/kg</strong> in May 2015 and inflation averages 7% p.a., 
              the same kg costs <strong>KSh 150</strong> by 2024. Your KSh 100 now buys only <strong>0.67 kg</strong> — that is purchasing power erosion in action.
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={TOM_DATA} margin={{top:5,right:5,bottom:5,left:-20}}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--br)"/>
                <XAxis dataKey="y" tick={{fontSize:10}}/>
                <YAxis tick={{fontSize:10}} domain={[80,160]}/>
                <Tooltip/>
                <Bar dataKey="p" name="Price (KSh)" fill="var(--r)" radius={[5,5,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
            <div style={{marginTop:10,fontSize:11,color:'var(--mt)',textAlign:'center'}}>KSh/kg · illustrative · inflation-adjusted</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LICENSED BANKS
═══════════════════════════════════════════════════════════ */
function Bnks({back}){
  const [q,setQ]=useState('');
  const [ft,setFt]=useState('All');
  const list=BANKS.filter(b=>b.n.toLowerCase().includes(q.toLowerCase())&&(ft==='All'||b.t===ft));

  return(
    <div style={{paddingBottom:80}}>
      <PageHeader title="Licensed institutions" sub={`${BANKS.length} CBK-regulated entities`} onBack={back}/>
      <div style={{padding:'14px 18px 0'}}>
        <div className="a1" style={{position:'relative',marginBottom:10}}>
          <Search size={15} style={{position:'absolute',left:14,top:'50%',transform:'translateY(-50%)',color:'var(--mt)'}}/>
          <input type="text" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search institution…" aria-label="Search licensed institutions" style={{paddingLeft:42}}/>
        </div>
        <div className="chip-row a2" style={{marginBottom:14}}>
          {['All','Commercial','Microfinance'].map(f=>(
            <button key={f} className={`chip ${ft===f?'on':''}`} onClick={()=>setFt(f)}>{f}</button>
          ))}
        </div>
        <div style={{fontSize:12,color:'var(--mt)',marginBottom:12}}>Showing {list.length} of {BANKS.length}</div>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          {list.map((b,i)=>(
            <div key={b.n} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',padding:'13px 15px',animation:`up .3s ${i*.04}s ease both`}}>
              <div style={{flex:1}}>
                <div style={{fontWeight:500,fontSize:14,color:'var(--tx)',marginBottom:5}}>{b.n}</div>
                <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                  <span className="bdg bdg-n">{b.tier}</span>
                  <span style={{fontSize:11,color:'var(--mt)'}}>{b.lic}</span>
                </div>
              </div>
              <span className="bdg bdg-g" style={{flexShrink:0,marginLeft:8}}>Active</span>
            </div>
          ))}
          {!list.length&&(
            <div style={{textAlign:'center',padding:'40px 20px',color:'var(--mt)'}}>
              <Search size={36} style={{marginBottom:12,opacity:.25}}/>
              <div>No results for "{q}"</div>
            </div>
          )}
        </div>
        <div style={{marginTop:14,padding:'12px 14px',background:'var(--sf)',borderRadius:11,fontSize:11,color:'var(--mt)',lineHeight:1.7}}>
          For the full official register:{' '}
          <button onClick={()=>openExt('https://www.centralbank.go.ke/bank-supervision/')} style={{background:'none',border:'none',color:'var(--n)',fontWeight:500,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontSize:11,textDecoration:'underline'}}>centralbank.go.ke/bank-supervision ↗</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAYMENT SYSTEMS
═══════════════════════════════════════════════════════════ */
function Pay({back}){
  const [open,setOpen]=useState('mpesa'); // M-Pesa open by default (new feature)
  return(
    <div style={{paddingBottom:80}}>
      <PageHeader title="Payment systems" sub="KEPSS · M-Pesa · KESONIA · NPS" onBack={back}/>
      <div style={{padding:20}}>
        <div className="card-d a1" style={{marginBottom:18}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,marginBottom:8}}>Kenya's payment architecture</div>
          <div style={{fontSize:13,opacity:.8,lineHeight:1.7}}>
            CBK licenses and oversees all payment systems under the NPS Act 2011. A major 2025 update: KESONIA (Kenya Shilling Overnight Interbank Average) replaced KIBOR as Kenya's risk-free benchmark rate from September 1, 2025.
          </div>
        </div>
        {PAYMENT_SYSTEMS.map((s,i)=>(
          <div key={s.id} className="card" style={{marginBottom:10,cursor:'pointer',border:`1.5px solid ${open===s.id?s.col:'transparent'}`,transition:'border-color .15s',animation:`up .3s ${i*.07}s ease both`}}
            onClick={()=>setOpen(open===s.id?null:s.id)} role="button" tabIndex={0} aria-expanded={open===s.id}
            onKeyDown={e=>e.key==='Enter'&&setOpen(open===s.id?null:s.id)}>
            <div style={{display:'flex',alignItems:'flex-start',gap:13}}>
              <div style={{width:42,height:42,borderRadius:11,flexShrink:0,background:`${s.col}18`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:19}}>
                {s.icon}
              </div>
              <div style={{flex:1}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div style={{display:'flex',gap:6,alignItems:'center'}}>
                    <div style={{fontWeight:700,color:s.col,fontSize:15}}>{s.name}</div>
                    {(s.id==='mpesa'||s.id==='kesonia')&&<span className="bdg bdg-g">New 2025</span>}
                  </div>
                  {open===s.id?<ChevronUp size={15} style={{color:'var(--mt)'}}/>:<ChevronDown size={15} style={{color:'var(--mt)'}}/>}
                </div>
                <div style={{fontSize:11,color:'var(--mt)',marginBottom:3}}>{s.full}</div>
                <div style={{fontSize:13,color:'var(--tx)',lineHeight:1.5}}>{s.desc}</div>
              </div>
            </div>
            {open===s.id&&(
              <div style={{marginTop:14,paddingTop:14,borderTop:'1px solid var(--br)'}}>
                <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:12}}>
                  {s.feats.map(f=><span key={f} className="bdg bdg-n">{f}</span>)}
                </div>
                <div style={{background:`${s.col}0D`,borderRadius:10,padding:13,fontSize:12,color:'var(--mt)',lineHeight:1.7,borderLeft:`3px solid ${s.col}`}}>
                  <strong style={{color:'var(--tx)'}}>How it works: </strong>{s.how}
                </div>
                {s.id==='mpesa'&&(
                  <button onClick={e=>{e.stopPropagation();openExt('https://dhowcsd.centralbank.go.ke');}}
                    className="btn btn-p" style={{marginTop:12,width:'auto',padding:'9px 16px',fontSize:12}}>
                    Pay via DhowCSD ↗
                  </button>
                )}
                {s.id==='kesonia'&&(
                  <button onClick={e=>{e.stopPropagation();openExt('https://www.centralbank.go.ke/kesonia/');}}
                    className="btn btn-o" style={{marginTop:12,width:'auto',padding:'9px 16px',fontSize:12}}>
                    KESONIA details ↗
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   CURRENCY SECURITY
═══════════════════════════════════════════════════════════ */
function Ccf({back}){
  const [note,setNote]=useState('1000');
  const [fi,setFi]=useState(0);
  const noteBg={'1000':'linear-gradient(135deg,#0D2137,#1A3558)','500':'linear-gradient(135deg,#056B3C,#0A8A4E)','200':'linear-gradient(135deg,#5C2D91,#8B5CF6)','100':'linear-gradient(135deg,#9B6E0E,#C9A84C)','50':'linear-gradient(135deg,#C1282D,#E03535)'};
  return(
    <div style={{paddingBottom:80}}>
      <PageHeader title="Currency security" sub="Counterfeit detection guide" onBack={back}/>
      <div style={{padding:20}}>
        <div className="a1" style={{background:'linear-gradient(135deg,#C1282D,#E03535)',borderRadius:13,padding:'15px 17px',marginBottom:18,color:'#fff'}}>
          <div style={{fontWeight:700,fontSize:14,marginBottom:4}}>⚠️ Know your notes</div>
          <div style={{fontSize:12,opacity:.9,lineHeight:1.7}}>Counterfeiting is a criminal offence under the Central Bank of Kenya Act. Report suspicious notes immediately to your nearest bank or CBK branch.</div>
        </div>
        <div className="a2" style={{marginBottom:18}}>
          <div style={{fontSize:11,fontWeight:500,color:'var(--mt)',marginBottom:8,textTransform:'uppercase',letterSpacing:.7}}>Select denomination</div>
          <div className="chip-row">
            {['1000','500','200','100','50'].map(n=>(
              <button key={n} className={`chip ${note===n?'on':''}`} onClick={()=>setNote(n)}>KSh {n}</button>
            ))}
          </div>
        </div>
        <div key={note} className="a3" style={{background:noteBg[note],borderRadius:13,padding:'20px',marginBottom:18,color:'#fff',minHeight:120,position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',top:-30,right:-30,width:120,height:120,borderRadius:'50%',border:'30px solid rgba(255,255,255,.07)'}}/>
          <div style={{position:'absolute',bottom:10,right:16,fontFamily:"'Playfair Display',serif",fontSize:40,fontWeight:700,opacity:.12}}>KSh</div>
          <div style={{fontSize:10,opacity:.6,letterSpacing:1.5,textTransform:'uppercase',marginBottom:5}}>Central Bank of Kenya</div>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:34,fontWeight:700}}>KSh {parseInt(note).toLocaleString()}</div>
          <div style={{fontSize:11,opacity:.6,marginTop:5}}>Genuine security features →</div>
        </div>
        <div className="a4">
          <div style={{fontWeight:500,color:'var(--n)',marginBottom:12}}>Security features — tap to explore</div>
          <div style={{display:'flex',gap:8,marginBottom:14,overflowX:'auto',paddingBottom:4}}>
            {NOTE_FEATURES.map((f,i)=>(
              <button key={i} onClick={()=>setFi(i)} aria-label={f.t}
                style={{flexShrink:0,width:46,height:46,borderRadius:11,border:`2px solid ${fi===i?'var(--n)':'var(--br)'}`,background:fi===i?'var(--n)':'var(--sf)',fontSize:18,cursor:'pointer',transition:'all .15s'}}>
                {f.icon}
              </button>
            ))}
          </div>
          <div key={fi} className="card-d a1">
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:12}}>
              <span style={{fontSize:28}}>{NOTE_FEATURES[fi].icon}</span>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700}}>{NOTE_FEATURES[fi].t}</div>
            </div>
            <div style={{fontSize:14,opacity:.85,lineHeight:1.7,marginBottom:18}}>{NOTE_FEATURES[fi].d}</div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <button onClick={()=>setFi(Math.max(0,fi-1))} disabled={fi===0}
                style={{background:'rgba(255,255,255,.12)',border:'none',color:'#fff',borderRadius:8,padding:'8px 16px',cursor:fi===0?'not-allowed':'pointer',fontFamily:"'DM Sans',sans-serif",opacity:fi===0?.4:1,display:'flex',alignItems:'center',gap:4,fontSize:13}}>
                <ChevronLeft size={13}/> Prev
              </button>
              <span style={{fontSize:11,opacity:.5}}>{fi+1} / {NOTE_FEATURES.length}</span>
              <button onClick={()=>setFi(Math.min(NOTE_FEATURES.length-1,fi+1))} disabled={fi===NOTE_FEATURES.length-1}
                style={{background:'rgba(255,255,255,.12)',border:'none',color:'#fff',borderRadius:8,padding:'8px 16px',cursor:fi===NOTE_FEATURES.length-1?'not-allowed':'pointer',fontFamily:"'DM Sans',sans-serif",opacity:fi===NOTE_FEATURES.length-1?.4:1,display:'flex',alignItems:'center',gap:4,fontSize:13}}>
                Next <ChevronRight size={13}/>
              </button>
            </div>
          </div>
        </div>
        <div style={{marginTop:18,display:'flex',flexDirection:'column',gap:10}}>
          <button className="btn btn-o" onClick={()=>{ try{ window.location.href='tel:+254202860000'; }catch(e){} }}
            style={{borderColor:'var(--r)',color:'var(--r)',display:'flex',alignItems:'center',gap:8}} aria-label="Call CBK to report a suspect note">
            <Phone size={14}/> Call CBK: +254 20 286 0000
          </button>
          <button className="btn btn-o" onClick={()=>openExt('https://www.centralbank.go.ke/currency-services/')}
            style={{display:'flex',alignItems:'center',gap:8}} aria-label="CBK currency security page">
            🔗 More on CBK currency security ↗
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROFILE
═══════════════════════════════════════════════════════════ */
function Profile({back,logout}){
  const [toastMsg,showToast]=useToast();
  const items=[
    {icon:'📋',label:'My portfolio',      sub:'Holdings & returns on DhowCSD',       action:()=>openExt('https://dhowcsd.centralbank.go.ke')},
    {icon:'🔔',label:'Auction alerts',    sub:'Next: Wed 16 Apr 2026 · 2:00 PM',     action:()=>showToast('Auction alerts enabled ✓')},
    {icon:'📄',label:'CDS statements',    sub:'Download PDF statements',             action:()=>openExt('https://dhowcsd.centralbank.go.ke')},
    {icon:'📱',label:'M-Pesa payments',   sub:'Pay bids via M-Pesa up to KSh 250k',  action:()=>openExt('https://dhowcsd.centralbank.go.ke')},
    {icon:'🌐',label:'Language',          sub:'English / Kiswahili',                 action:()=>showToast('Language settings coming soon.')},
    {icon:'🔐',label:'Security settings', sub:'Password & 2-factor auth',            action:()=>showToast('Security settings coming soon.')},
    {icon:'📞',label:'CBK helpdesk',      sub:'+254 20 286 0000',                    action:()=>{ try{ window.location.href='tel:+254202860000'; }catch(e){} }},
    {icon:'⭐',label:'Rate this app',     sub:'Share feedback with CBK',             action:()=>openExt('https://www.centralbank.go.ke/contact/')},
  ];
  return(
    <div style={{paddingBottom:80}}>
      <Toast msg={toastMsg}/>
      <div className="hdr" style={{padding:'24px 20px 28px',textAlign:'center'}}>
        <div style={{width:64,height:64,borderRadius:'50%',background:'var(--go)',margin:'0 auto 12px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,fontWeight:700,color:'var(--n)'}}>JK</div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,color:'#fff',fontWeight:700}}>John K.</div>
        <div style={{color:'rgba(255,255,255,.6)',fontSize:12,marginTop:2}}>john@belltowerdigital.co.ke</div>
        <div style={{display:'flex',gap:8,justifyContent:'center',marginTop:10}}>
          <span className="bdg" style={{background:'rgba(201,168,76,.2)',color:'var(--go)'}}>CDS Verified ✓</span>
          <span className="bdg" style={{background:'rgba(255,255,255,.1)',color:'rgba(255,255,255,.8)'}}>Diaspora</span>
        </div>
      </div>
      <div style={{padding:'16px 18px'}}>
        {items.map((item,i)=>(
          <div key={i} className="card" onClick={item.action} role="button" tabIndex={0} onKeyDown={e=>e.key==='Enter'&&item.action()} aria-label={item.label}
            style={{display:'flex',alignItems:'center',gap:14,padding:'14px 15px',marginBottom:8,cursor:'pointer',animation:`up .3s ${i*.05}s ease both`}}>
            <div style={{width:40,height:40,borderRadius:10,background:'rgba(13,33,55,.06)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:17,flexShrink:0}}>{item.icon}</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:500,fontSize:14,color:'var(--tx)'}}>{item.label}</div>
              <div style={{fontSize:11,color:'var(--mt)',marginTop:1}}>{item.sub}</div>
            </div>
            <ChevronRight size={14} style={{color:'var(--mt)'}}/>
          </div>
        ))}
        <button className="btn btn-o" onClick={logout} style={{marginTop:14,borderColor:'var(--r)',color:'var(--r)'}}>
          <LogOut size={15}/> Sign out
        </button>
        <div style={{marginTop:20,textAlign:'center',fontSize:11,color:'var(--mt)',lineHeight:1.8}}>
          CBK FinLit Hub v2.0 · April 2026<br/>
          ISO 9241-210 · ISO/IEC 27001:2022 · WCAG 2.1 AA<br/>
          Data sourced from CBK, KNBS & DhowCSD<br/>
          © 2026 Central Bank of Kenya. All rights reserved.
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   BOTTOM NAV
═══════════════════════════════════════════════════════════ */
function BottomNav({current,nav}){
  const tabs=[
    {id:'dash', icon:<Home size={20}/>,       label:'Home'},
    {id:'calc', icon:<TrendingUp size={20}/>,  label:'Invest'},
    {id:'guide',icon:<BookOpen size={20}/>,    label:'Guide'},
    {id:'news', icon:<Newspaper size={20}/>,   label:'News'},
    {id:'prof', icon:<User size={20}/>,        label:'Profile'},
  ];
  return(
    <nav className="bnav" role="navigation" aria-label="Main navigation">
      {tabs.map(t=>(
        <button key={t.id} className={`bni ${current===t.id?'on':'off'}`} onClick={()=>nav(t.id)}
          aria-label={t.label} aria-current={current===t.id?'page':undefined}>
          {t.icon}
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════════ */
const MAIN=new Set(['dash','calc','elig','infl','bnks','pay','ccf','prof','news','guide']);

export default function App(){
  const [screen,setScreen]=useState('splash');
  const [loggedIn,setLoggedIn]=useState(false);

  useEffect(()=>{
    if(screen==='splash'){ const t=setTimeout(()=>setScreen('login'),2600); return()=>clearTimeout(t); }
  },[screen]);

  function nav(to){ setScreen(to); window.scrollTo({top:0,behavior:'smooth'}); }
  function logout(){ setLoggedIn(false); setScreen('login'); }

  const showNav=loggedIn&&MAIN.has(screen);

  return(
    <>
      <style>{CSS}</style>
      <div className="app">
        {screen==='splash' && <Splash/>}
        {screen==='login'  && <Login onDone={()=>{ setLoggedIn(true); setScreen('dash'); }}/>}
        {screen==='dash'   && <Dashboard nav={nav}/>}
        {screen==='calc'   && <Calc     back={()=>nav('dash')}/>}
        {screen==='elig'   && <Elig     back={()=>nav('dash')} navBanks={()=>nav('bnks')}/>}
        {screen==='infl'   && <Infl     back={()=>nav('dash')}/>}
        {screen==='bnks'   && <Bnks     back={()=>nav('dash')}/>}
        {screen==='pay'    && <Pay      back={()=>nav('dash')}/>}
        {screen==='ccf'    && <Ccf      back={()=>nav('dash')}/>}
        {screen==='prof'   && <Profile  back={()=>nav('dash')} logout={logout}/>}
        {screen==='news'   && <NewsScreen back={()=>nav('dash')}/>}
        {screen==='guide'  && <GuideScreen back={()=>nav('dash')}/>}
        {showNav && <BottomNav current={screen} nav={nav}/>}
      </div>
    </>
  );
}
