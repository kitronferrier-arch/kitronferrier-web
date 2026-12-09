import type { Lang } from './content';

export type ProjectId =
  | 'appointment-prep'
  | 'field-book'
  | 'quote-builder'
  | 'install-digest'
  | 'claude-explainer'
  | 'win-analysis'
  | 'kitronferrier-com'
  | 'jaylineferrier-com'
  | 'sales-deck'
  | 'hardware-flyer'
  | 'simply-cvr';

export type Category = 'ai' | 'analysis' | 'launched' | 'sales';

export const ORDER: { id: ProjectId; cat: Category }[] = [
  { id: 'appointment-prep', cat: 'ai' },
  { id: 'field-book', cat: 'ai' },
  { id: 'quote-builder', cat: 'ai' },
  { id: 'install-digest', cat: 'ai' },
  { id: 'claude-explainer', cat: 'ai' },
  { id: 'win-analysis', cat: 'analysis' },
  { id: 'kitronferrier-com', cat: 'launched' },
  { id: 'jaylineferrier-com', cat: 'launched' },
  { id: 'sales-deck', cat: 'sales' },
  { id: 'hardware-flyer', cat: 'sales' },
  { id: 'simply-cvr', cat: 'launched' },
];

type Item = { title: string; badge: string; blurb: string; problem: string; built: string; result: string; tools: string[] };

const en = {
  kicker: 'Projects',
  title: 'Things I’ve built and launched',
  intro:
    'The AI systems I run my sales day on, the analysis I used to choose where to prospect, and the products I’ve shipped. Open any project to see it work.',
  walk: 'Start the walkthrough',
  stats: [
    { n: '11', label: 'projects' },
    { n: '4', label: 'AI systems I use every week' },
    { n: '3', label: 'products launched' },
    { n: '2', label: 'languages on my sites' },
  ],
  cats: { all: 'All', ai: 'AI systems', analysis: 'Analysis', launched: 'Launched', sales: 'Sales materials' } as Record<'all' | Category, string>,
  catOne: { ai: 'AI system', analysis: 'Analysis', launched: 'Launched', sales: 'Sales material' } as Record<Category, string>,
  ui: {
    filterLabel: 'Filter projects',
    project: 'Project',
    of: 'of',
    prev: 'Previous',
    next: 'Next',
    close: 'Close',
    prevLabel: 'Previous project',
    nextLabel: 'Next project',
    closeLabel: 'Close project',
    problem: 'The problem',
    built: 'What I built',
    result: 'The result',
    tools: 'Built with',
    seeIt: 'See it work',
    sample: 'Sample data',
    keys: 'Tip: use the left and right arrow keys to move between projects.',
    footnote: 'Every demo runs on sample data. No customer information or company pricing is shown.',
  },
  items: {
    'appointment-prep': {
      title: 'Appointment Prep Brief',
      badge: 'Pitched to company IT',
      blurb: 'Every travel night, tomorrow’s appointments become one brief with verified addresses, setter notes and a leave-by time.',
      problem:
        'Appointment setters book my day, but their notes are scattered across the CRM and email, and the address they enter is sometimes wrong. Planning a day of drop-in visits in a new city took real time every night.',
      built:
        'A scheduled AI task that runs at 7 PM Sunday through Thursday. It pulls the next day’s appointments, copies the setter’s exact notes, checks every address against the business’s Google listing, plans the route with a leave-by time and a one-tap Google Maps link, and links the recorded setter calls.',
      result: 'It has run my travel days since October 2026. In November I pitched it to SpectrumVoIP’s IT team as a tool for every traveling rep.',
      tools: ['Claude scheduled tasks', 'Browser automation', 'Outlook', 'HubSpot', 'Google Maps'],
    },
    'field-book': {
      title: 'Field Book CRM',
      badge: '',
      blurb: 'I talk through a meeting, and my CRM records, deal stages and tasks update themselves.',
      problem: 'Logging every visit in the company CRM takes time away from customers, and our plan has limited built-in tools.',
      built:
        'A personal CRM that I update just by talking. It keeps HubSpot current through my own browser: moving deal stages, logging discovery notes and checking off tasks. Closed-lost deals keep only the numbers needed for reporting.',
      result: 'I rarely have to open the CRM myself, and my records stay current between back-to-back appointments.',
      tools: ['Claude', 'Browser automation', 'HubSpot'],
    },
    'quote-builder': {
      title: 'Quote Options Builder',
      badge: '',
      blurb: 'Takes a CRM quote, adds the correct fees, sales tax and total, and builds a second option on request.',
      problem: 'Quotes out of the CRM don’t show the fees, sales tax and true monthly total a customer actually pays.',
      built:
        'A skill that reads the quote PDF, adds the correct fees, tax and total, and returns a PDF with the exact same file name. On request it builds a second option to compare side by side.',
      result: 'Customers see the real monthly number up front, and a second option is ready without rebuilding the quote.',
      tools: ['Claude skill', 'Python', 'PDF'],
    },
    'install-digest': {
      title: 'Install and Funding Digest',
      badge: '',
      blurb: 'A daily check of every deal in install or funding, with dates and funded value in one place.',
      problem: 'After a deal closes, install dates, trial end dates and funding status live in project manager notes across two systems.',
      built:
        'A daily run that reads the project manager notes for every deal in Clean Order or Ready to Fund, from HubSpot and our internal hub, and saves the install date, trial end, tags and funded value to my Field Book.',
      result: 'One daily view of what’s installing and what will fund this month, so nothing slips between close and billing.',
      tools: ['Claude scheduled tasks', 'Browser automation', 'HubSpot'],
    },
    'claude-explainer': {
      title: 'Intro to Claude Video',
      badge: '',
      blurb: 'A one-minute explainer that teaches a first-time user the basics of Claude, built in code around my own voiceover.',
      problem: 'People new to Claude don’t know where to start. I wanted a short intro I could send my sister before we sat down to set hers up.',
      built:
        'I dictated a rough script, Claude tightened it, and I recorded the voiceover. Claude then built the video in code with Remotion, timed each section to the pauses in my recording, and rendered it to MP4.',
      result: 'Idea to finished video in under an hour, December 2026.',
      tools: ['Claude', 'Remotion', 'React', 'ffmpeg'],
    },
    'win-analysis': {
      title: 'Win Distribution Analysis',
      badge: '',
      blurb: 'Broke my won deals down by industry, state and size to choose where to prospect.',
      problem: 'With limited time in each city, I needed to know which kinds of businesses actually buy from me.',
      built: 'Pulled every won deal from the CRM (26 deals, 25 businesses) and broke them down by industry, state and deal size.',
      result: 'A clear picture of my best-fit customers that I used to choose which industries and states to prospect.',
      tools: ['HubSpot data', 'Claude', 'Analysis'],
    },
    'kitronferrier-com': {
      title: 'kitronferrier.com',
      badge: '',
      blurb: 'My personal brand site, built with AI, in English and Spanish, with live demos.',
      problem: 'A résumé can’t show how I work. I wanted one link that shows my background, my results and the systems I build.',
      built:
        'Designed and launched this site with Claude: full English and Spanish versions, an interactive “Run my day” demo, a SpectrumVoIP page with my sales presentation built in, and this Projects page.',
      result: 'Live since November 2026. It’s the one link that shows my background, results and work.',
      tools: ['Claude', 'Next.js', 'GitHub', 'Vercel'],
    },
    'jaylineferrier-com': {
      title: 'JaylineFerrier.com',
      badge: '',
      blurb: 'A bilingual booking site for my wife’s hair and makeup business in Round Rock, Texas.',
      problem: 'Jayline needed a simple way for clients to find her services and request a booking, in English or Spanish.',
      built:
        'A bilingual site with her services, starting prices and a request form that emails her so she can confirm with the client. Linked to her TikTok, with no public phone number.',
      result: 'Built in November 2026 and running on a preview link while her domain is set up.',
      tools: ['Claude', 'Vercel'],
    },
    'sales-deck': {
      title: 'In-Person Sales Deck',
      badge: '',
      blurb: 'My own appointment presentation, built around a risk-free 14-day trial.',
      problem: 'The standard company presentations weren’t built for a short, across-the-table visit with a business owner.',
      built:
        'My own deck, built from the company materials. It opens with the company story and keeps the risk-free 14-day trial as the thread through every slide.',
      result: 'The presentation I walk through on a laptop or tablet in my in-person appointments.',
      tools: ['Company materials', 'Claude', 'Slides'],
    },
    'hardware-flyer': {
      title: 'Choose Your Hardware Flyer',
      badge: '',
      blurb: 'A one-page leave-behind: every popular product as a picture and a name, nothing else.',
      problem: 'Customers struggle to picture phones, headsets and cameras from a spec sheet or a price list.',
      built:
        'A single page with every popular product in a grid of pictures and names, with no prices or descriptions, so the customer can point at what they want.',
      result: 'It’s in heavy use in my appointments and has helped me close deals.',
      tools: ['Design', 'Product photos'],
    },
    'simply-cvr': {
      title: 'Simply CVR',
      badge: '',
      blurb: 'Co-founded startup: direct mail that showed homeowners an AI rendering of their own home.',
      problem: 'Home service contractors spend heavily on direct mail that homeowners throw away.',
      built:
        'As co-founder and President of ProtoLoop, Inc., I built an AI direct mail platform: each homeowner got a mailer with an AI rendering of their own home and a QR code to a tracked landing page.',
      result: 'Signed a paying first customer.',
      tools: ['AI image generation', 'Direct mail', 'Landing pages'],
    },
  } as Record<ProjectId, Item>,
  demos: {
    prep: {
      title: 'Tomorrow’s brief',
      run: 'Run tomorrow’s prep',
      running: 'Running…',
      again: 'Run it again',
      idle: 'Press the button to build tomorrow’s brief, the same way it runs at 7 PM every travel night.',
      steps: [
        'Pull tomorrow’s appointments',
        'Copy each setter’s exact notes',
        'Verify addresses against Google listings',
        'Plan the route and leave-by time',
        'Link the recorded setter calls',
      ],
      waiting: 'Waiting',
      working: 'Working…',
      done: 'Done',
      leaveBy: 'Leave by',
      leaveTime: '8:22 AM',
      drive: 'Total drive',
      driveTime: '1 hr 48 min',
      notes: 'Setter notes',
      fixed: 'Address corrected to match the Google listing. The setter entered “{old}”.',
      route: 'Open the route in Google Maps',
      appts: [
        { time: '9:00 AM', name: 'Lakeview Dental', addr: '410 E Main St', notes: 'Office manager Pam. 6 phones, unhappy with the AT&T bill.', old: '410 Main St' },
        { time: '11:30 AM', name: 'Ridgeline HVAC', addr: '2215 Ross Clark Cir', notes: 'Owner Dana. Asked about cameras too.', old: '' },
        { time: '2:00 PM', name: 'Grace Fellowship Church', addr: '88 Westgate Pkwy', notes: 'Pastor prefers right on time. 9 phones.', old: '' },
      ],
    },
    field: {
      title: 'Talk, and the CRM updates',
      say: 'What I say after the meeting',
      quote: '“Just left Ridgeline HVAC. Met Dana, the owner. 12 phones on Comcast, contract ends in March. Wants a quote with cameras. Follow up Thursday.”',
      run: 'Update the CRM',
      busy: 'Updating…',
      done: 'Updated',
      rows: [
        { k: 'Deal', v: 'Ridgeline HVAC' },
        { k: 'Stage', v: 'Appointment Requested → Define Solution / Demo' },
        { k: 'Contact', v: 'Dana, Owner' },
        { k: 'Discovery', v: '12 phones on Comcast, contract ends in March, interested in cameras' },
        { k: 'Next step', v: 'Send quote with cameras, follow up Thursday' },
        { k: 'Task', v: '“Disposition needed” checked off' },
      ],
    },
    quote: {
      title: 'Quote, finished',
      sample: 'Sample pricing, not real rates',
      phones: 'Phones',
      fewer: 'Fewer phones',
      more: 'More phones',
      state: 'State',
      options: [
        { name: 'Option A', term: '60-month term', per: 24.95 },
        { name: 'Option B', term: '36-month term', per: 27.95 },
      ],
      service: 'Service ({per} each)',
      fees: 'Fees and surcharges',
      tax: 'Sales tax ({rate})',
      total: 'Monthly total',
      note: 'The real tool reads the CRM’s quote PDF, adds the correct fees, tax and total, and saves it under the same file name.',
    },
    digest: {
      title: 'Today’s install and funding digest',
      funding: 'Funding this month',
      fundingValue: '$9,580',
      installs: 'Installs in the next 7 days',
      installsValue: '2',
      cols: ['Account', 'Stage', 'Install', 'Trial ends', 'Funded'],
      rows: [
        { name: 'Lakeview Dental', stage: 'Clean Order', fund: false, install: 'Dec 10', trial: 'Dec 24', val: '$4,200' },
        { name: 'Ridgeline HVAC', stage: 'Clean Order', fund: false, install: 'Dec 15', trial: 'Dec 29', val: '$2,950' },
        { name: 'Grace Fellowship', stage: 'Ready to Fund', fund: true, install: 'Nov 20', trial: 'Dec 4', val: '$6,100' },
        { name: 'Summit Auto Glass', stage: 'Ready to Fund', fund: true, install: 'Nov 24', trial: 'Dec 8', val: '$3,480' },
      ],
    },
    win: {
      title: 'Where my wins came from',
      byInd: 'By industry',
      bySt: 'By state',
      ind: [
        ['Trades and contractors', 5],
        ['Churches and nonprofits', 5],
        ['Retail and services', 4],
        ['Industrial and labs', 3],
        ['Automotive', 2],
        ['Professional services', 2],
        ['Electronics and AV', 2],
        ['Logistics', 2],
      ] as [string, number][],
      st: [
        ['Texas', 10],
        ['Alabama', 5],
        ['Wisconsin', 5],
        ['Virginia', 3],
        ['California', 2],
        ['Tennessee', 1],
      ] as [string, number][],
      note: 'Snapshot of 26 won deals across 25 businesses, October 2026. Counts only, no customer names.',
    },
    site: {
      title: 'You’re looking at it',
      feats: [
        'Full English and Spanish versions of every page',
        'Interactive “Run my day” demo of my sales system',
        'SpectrumVoIP page with my sales presentation built in',
        'This Projects page, with a live demo for every project',
        'Résumé as a one-click PDF',
      ],
      home: 'Go to the home page',
    },
    jay: {
      title: 'One site, two languages',
      note: 'Preview mock. A request on the real site emails Jayline so she can reach out and confirm.',
    },
    deck: {
      title: 'The real presentation',
      intro: 'Click a slide, then use the arrow keys.',
      open: 'Open the presentation full screen',
    },
    flyer: {
      title: 'Choose Your Hardware',
      groups: [
        { cat: 'Stratus Phones', items: [['grp2624', 'GRP2624 Desk Phone'], ['grp2615', 'GRP2615 Executive Phone'], ['wp836', 'WP836 Cordless'], ['cp925', 'CP925 Conference']] },
        { cat: 'Mobility', items: [['stratushub', 'StratusHUB Softphone'], ['stratus-mobile', 'Stratus Mobile']] },
        { cat: 'Headsets', items: [['wh62', 'WH62 Mono Wireless'], ['uh37', 'UH37 Mono Wired']] },
        { cat: 'Network Essentials', items: [['mikrotik-router', 'MikroTik Router'], ['gwn7701p', 'GWN7701P PoE Switch'], ['gwn7660e', 'GWN7660E Access Point'], ['cellular-failover', 'Cellular Failover']] },
        { cat: 'Stratus Secure Cameras', items: [['r120', 'R120 Dome'], ['r200', 'R200 Dome'], ['r360', 'R360 Fisheye'], ['r500', 'R500 Bullet']] },
      ] as { cat: string; items: [string, string][] }[],
      tip: 'Tap what you’d want, the way customers check the boxes on the printed flyer.',
      selected: '{n} selected',
      clear: 'Clear',
      note: 'Picture and name only, no prices or descriptions, so the customer points at what they want.',
    },
    video: {
      title: 'Watch it',
      note: 'Made for a phone screen. Narrated by me, in English.',
    },
    cvr: {
      title: 'How a mailer worked',
      steps: [
        { t: 'Render the home', d: 'AI creates an image of the homeowner’s own house with the contractor’s work done.' },
        { t: 'Mail it', d: 'The rendering goes out on a personalized mailer.' },
        { t: 'Scan the QR code', d: 'It opens a landing page made for that home.' },
        { t: 'Track the response', d: 'Every visit is tracked, so the contractor knows who engaged.' },
      ],
    },
  },
};

export type ProjectsDict = typeof en;

const es: ProjectsDict = {
  kicker: 'Proyectos',
  title: 'Lo que he construido y lanzado',
  intro:
    'Los sistemas de IA con los que organizo mi día de ventas, el análisis que usé para decidir dónde prospectar y los productos que he lanzado. Abre cualquier proyecto para verlo funcionar.',
  walk: 'Comenzar el recorrido',
  stats: [
    { n: '11', label: 'proyectos' },
    { n: '4', label: 'sistemas de IA que uso cada semana' },
    { n: '3', label: 'productos lanzados' },
    { n: '2', label: 'idiomas en mis sitios' },
  ],
  cats: { all: 'Todos', ai: 'Sistemas de IA', analysis: 'Análisis', launched: 'Lanzados', sales: 'Material de ventas' },
  catOne: { ai: 'Sistema de IA', analysis: 'Análisis', launched: 'Lanzado', sales: 'Material de ventas' },
  ui: {
    filterLabel: 'Filtrar proyectos',
    project: 'Proyecto',
    of: 'de',
    prev: 'Anterior',
    next: 'Siguiente',
    close: 'Cerrar',
    prevLabel: 'Proyecto anterior',
    nextLabel: 'Proyecto siguiente',
    closeLabel: 'Cerrar proyecto',
    problem: 'El problema',
    built: 'Lo que construí',
    result: 'El resultado',
    tools: 'Construido con',
    seeIt: 'Verlo funcionar',
    sample: 'Datos de ejemplo',
    keys: 'Consejo: usa las flechas izquierda y derecha del teclado para pasar de un proyecto a otro.',
    footnote: 'Todas las demostraciones usan datos de ejemplo. No se muestra información de clientes ni precios de la empresa.',
  },
  items: {
    'appointment-prep': {
      title: 'Resumen de preparación de citas',
      badge: 'Presentado al equipo de TI',
      blurb: 'Cada noche de viaje, las citas del día siguiente se convierten en un solo resumen con direcciones verificadas, notas del agendador y hora de salida.',
      problem:
        'Los agendadores organizan mi día, pero sus notas quedan repartidas entre el CRM y el correo, y a veces la dirección que escriben está mal. Planear un día de visitas en una ciudad nueva me tomaba tiempo cada noche.',
      built:
        'Una tarea de IA programada que corre a las 7 PM de domingo a jueves. Trae las citas del día siguiente, copia las notas exactas del agendador, verifica cada dirección con el listado de Google del negocio, planea la ruta con hora de salida y un enlace a Google Maps, y enlaza las llamadas grabadas del agendador.',
      result: 'Organiza mis días de viaje desde octubre de 2026. En noviembre se lo presenté al equipo de TI de SpectrumVoIP como herramienta para todos los vendedores que viajan.',
      tools: ['Tareas programadas de Claude', 'Automatización del navegador', 'Outlook', 'HubSpot', 'Google Maps'],
    },
    'field-book': {
      title: 'CRM Field Book',
      badge: '',
      blurb: 'Cuento cómo fue la reunión y los registros del CRM, las etapas y las tareas se actualizan solos.',
      problem: 'Registrar cada visita en el CRM de la empresa le quita tiempo a los clientes, y nuestro plan tiene pocas herramientas integradas.',
      built:
        'Un CRM personal que actualizo con solo hablar. Mantiene HubSpot al día desde mi propio navegador: mueve las etapas de los negocios, registra las notas de descubrimiento y marca las tareas como hechas. Los negocios perdidos guardan solo los números necesarios para los reportes.',
      result: 'Casi nunca tengo que abrir el CRM yo mismo, y mis registros se mantienen al día entre citas seguidas.',
      tools: ['Claude', 'Automatización del navegador', 'HubSpot'],
    },
    'quote-builder': {
      title: 'Generador de opciones de cotización',
      badge: '',
      blurb: 'Toma una cotización del CRM, agrega los cargos, el impuesto y el total correctos, y arma una segunda opción cuando la pido.',
      problem: 'Las cotizaciones que salen del CRM no muestran los cargos, el impuesto ni el total mensual real que paga el cliente.',
      built:
        'Una habilidad que lee el PDF de la cotización, agrega los cargos, el impuesto y el total correctos, y devuelve un PDF con exactamente el mismo nombre de archivo. Si lo pido, arma una segunda opción para comparar lado a lado.',
      result: 'El cliente ve el número mensual real desde el principio, y la segunda opción está lista sin rehacer la cotización.',
      tools: ['Habilidad de Claude', 'Python', 'PDF'],
    },
    'install-digest': {
      title: 'Resumen de instalación y financiamiento',
      badge: '',
      blurb: 'Una revisión diaria de cada negocio en instalación o financiamiento, con fechas y valor financiado en un solo lugar.',
      problem: 'Después de cerrar un negocio, las fechas de instalación, el fin de la prueba y el estado del financiamiento quedan en notas de los gerentes de proyecto, repartidas en dos sistemas.',
      built:
        'Una revisión diaria que lee las notas de los gerentes de proyecto de cada negocio en Clean Order o Ready to Fund, en HubSpot y en nuestro portal interno, y guarda la fecha de instalación, el fin de la prueba, las etiquetas y el valor financiado en mi Field Book.',
      result: 'Una vista diaria de lo que se instala y lo que se financia este mes, para que nada se pierda entre el cierre y la facturación.',
      tools: ['Tareas programadas de Claude', 'Automatización del navegador', 'HubSpot'],
    },
    'claude-explainer': {
      title: 'Video: Introducción a Claude',
      badge: '',
      blurb: 'Un video de un minuto que le enseña lo básico de Claude a alguien que nunca lo ha usado, construido en código alrededor de mi propia voz.',
      problem: 'Quien empieza con Claude no sabe por dónde comenzar. Quería una introducción corta para mandarle a mi hermana antes de sentarnos a configurar el suyo.',
      built:
        'Dicté un guion en borrador, Claude lo pulió y yo grabé la voz. Después Claude construyó el video en código con Remotion, sincronizó cada sección con las pausas de mi grabación y lo exportó a MP4.',
      result: 'De la idea al video terminado en menos de una hora, diciembre de 2026.',
      tools: ['Claude', 'Remotion', 'React', 'ffmpeg'],
    },
    'win-analysis': {
      title: 'Análisis de negocios ganados',
      badge: '',
      blurb: 'Desglosé mis negocios ganados por industria, estado y tamaño para decidir dónde prospectar.',
      problem: 'Con poco tiempo en cada ciudad, necesitaba saber qué tipo de negocios realmente me compran.',
      built: 'Saqué todos los negocios ganados del CRM (26 negocios, 25 empresas) y los desglosé por industria, estado y tamaño.',
      result: 'Una imagen clara de mis clientes ideales, que usé para decidir en qué industrias y estados prospectar.',
      tools: ['Datos de HubSpot', 'Claude', 'Análisis'],
    },
    'kitronferrier-com': {
      title: 'kitronferrier.com',
      badge: '',
      blurb: 'Mi sitio de marca personal, construido con IA, en inglés y español, con demostraciones en vivo.',
      problem: 'Un currículum no muestra cómo trabajo. Quería un solo enlace que mostrara mi trayectoria, mis resultados y los sistemas que construyo.',
      built:
        'Diseñé y lancé este sitio con Claude: versiones completas en inglés y español, una demostración interactiva de “Ejecutar mi día”, una página de SpectrumVoIP con mi presentación de ventas integrada y esta página de Proyectos.',
      result: 'En línea desde noviembre de 2026. Es el enlace que muestra mi trayectoria, mis resultados y mi trabajo.',
      tools: ['Claude', 'Next.js', 'GitHub', 'Vercel'],
    },
    'jaylineferrier-com': {
      title: 'JaylineFerrier.com',
      badge: '',
      blurb: 'Un sitio bilingüe de reservas para el negocio de peinado y maquillaje de mi esposa en Round Rock, Texas.',
      problem: 'Jayline necesitaba una forma sencilla para que sus clientes encontraran sus servicios y pidieran una cita, en inglés o en español.',
      built:
        'Un sitio bilingüe con sus servicios y precios iniciales, y un formulario de solicitud que le llega por correo para que ella confirme con la clienta. Enlazado a su TikTok, sin número de teléfono público.',
      result: 'Construido en noviembre de 2026 y funcionando en un enlace de vista previa mientras se configura su dominio.',
      tools: ['Claude', 'Vercel'],
    },
    'sales-deck': {
      title: 'Presentación de ventas en persona',
      badge: '',
      blurb: 'Mi propia presentación para las citas, construida alrededor de una prueba sin riesgo de 14 días.',
      problem: 'Las presentaciones estándar de la empresa no estaban hechas para una visita corta, frente a frente, con el dueño de un negocio.',
      built:
        'Mi propia presentación, construida a partir de los materiales de la empresa. Empieza con la historia de la empresa y mantiene la prueba sin riesgo de 14 días como hilo de todas las diapositivas.',
      result: 'La presentación que muestro en una laptop o tableta en mis citas en persona.',
      tools: ['Materiales de la empresa', 'Claude', 'Diapositivas'],
    },
    'hardware-flyer': {
      title: 'Volante “Elige tu equipo”',
      badge: '',
      blurb: 'Una hoja para dejar al cliente: cada producto popular con su foto y su nombre, nada más.',
      problem: 'A los clientes les cuesta imaginar teléfonos, audífonos y cámaras a partir de una ficha técnica o una lista de precios.',
      built:
        'Una sola página con todos los productos populares en una cuadrícula de fotos y nombres, sin precios ni descripciones, para que el cliente señale lo que quiere.',
      result: 'Lo uso mucho en mis citas y me ha ayudado a cerrar negocios.',
      tools: ['Diseño', 'Fotos de producto'],
    },
    'simply-cvr': {
      title: 'Simply CVR',
      badge: '',
      blurb: 'Startup que cofundé: correo directo que le mostraba a cada propietario una imagen de IA de su propia casa.',
      problem: 'Los contratistas de servicios para el hogar gastan mucho en correo directo que los propietarios tiran a la basura.',
      built:
        'Como cofundador y presidente de ProtoLoop, Inc., construí una plataforma de correo directo con IA: cada propietario recibía un volante con una imagen de IA de su propia casa y un código QR a una página medida.',
      result: 'Firmó su primer cliente de pago.',
      tools: ['Generación de imágenes con IA', 'Correo directo', 'Páginas de destino'],
    },
  },
  demos: {
    prep: {
      title: 'El resumen de mañana',
      run: 'Preparar el día de mañana',
      running: 'Preparando…',
      again: 'Ejecutar otra vez',
      idle: 'Presiona el botón para armar el resumen de mañana, igual que corre a las 7 PM cada noche de viaje.',
      steps: [
        'Traer las citas de mañana',
        'Copiar las notas exactas de cada agendador',
        'Verificar direcciones con los listados de Google',
        'Planear la ruta y la hora de salida',
        'Enlazar las llamadas grabadas del agendador',
      ],
      waiting: 'En espera',
      working: 'Trabajando…',
      done: 'Listo',
      leaveBy: 'Salir a las',
      leaveTime: '8:22 AM',
      drive: 'Manejo total',
      driveTime: '1 h 48 min',
      notes: 'Notas del agendador',
      fixed: 'Dirección corregida según el listado de Google. El agendador escribió “{old}”.',
      route: 'Abrir la ruta en Google Maps',
      appts: [
        { time: '9:00 AM', name: 'Lakeview Dental', addr: '410 E Main St', notes: 'Gerente de oficina Pam. 6 teléfonos, inconforme con la factura de AT&T.', old: '410 Main St' },
        { time: '11:30 AM', name: 'Ridgeline HVAC', addr: '2215 Ross Clark Cir', notes: 'Dueña Dana. También preguntó por cámaras.', old: '' },
        { time: '2:00 PM', name: 'Grace Fellowship Church', addr: '88 Westgate Pkwy', notes: 'El pastor prefiere puntualidad exacta. 9 teléfonos.', old: '' },
      ],
    },
    field: {
      title: 'Hablo y el CRM se actualiza',
      say: 'Lo que digo después de la reunión',
      quote: '“Acabo de salir de Ridgeline HVAC. Hablé con Dana, la dueña. 12 teléfonos con Comcast, el contrato termina en marzo. Quiere una cotización con cámaras. Seguimiento el jueves.”',
      run: 'Actualizar el CRM',
      busy: 'Actualizando…',
      done: 'Actualizado',
      rows: [
        { k: 'Negocio', v: 'Ridgeline HVAC' },
        { k: 'Etapa', v: 'Appointment Requested → Define Solution / Demo' },
        { k: 'Contacto', v: 'Dana, dueña' },
        { k: 'Descubrimiento', v: '12 teléfonos con Comcast, el contrato termina en marzo, interés en cámaras' },
        { k: 'Siguiente paso', v: 'Enviar cotización con cámaras, seguimiento el jueves' },
        { k: 'Tarea', v: '“Disposition needed” marcada como hecha' },
      ],
    },
    quote: {
      title: 'Cotización terminada',
      sample: 'Precios de ejemplo, no son tarifas reales',
      phones: 'Teléfonos',
      fewer: 'Menos teléfonos',
      more: 'Más teléfonos',
      state: 'Estado',
      options: [
        { name: 'Opción A', term: 'Plazo de 60 meses', per: 24.95 },
        { name: 'Opción B', term: 'Plazo de 36 meses', per: 27.95 },
      ],
      service: 'Servicio ({per} c/u)',
      fees: 'Cargos y recargos',
      tax: 'Impuesto ({rate})',
      total: 'Total mensual',
      note: 'La herramienta real lee el PDF de la cotización del CRM, agrega los cargos, el impuesto y el total correctos, y lo guarda con el mismo nombre de archivo.',
    },
    digest: {
      title: 'Resumen de hoy: instalación y financiamiento',
      funding: 'Se financia este mes',
      fundingValue: '$9,580',
      installs: 'Instalaciones en los próximos 7 días',
      installsValue: '2',
      cols: ['Cuenta', 'Etapa', 'Instalación', 'Fin de prueba', 'Financiado'],
      rows: [
        { name: 'Lakeview Dental', stage: 'Clean Order', fund: false, install: '10 dic', trial: '24 dic', val: '$4,200' },
        { name: 'Ridgeline HVAC', stage: 'Clean Order', fund: false, install: '15 dic', trial: '29 dic', val: '$2,950' },
        { name: 'Grace Fellowship', stage: 'Ready to Fund', fund: true, install: '20 nov', trial: '4 dic', val: '$6,100' },
        { name: 'Summit Auto Glass', stage: 'Ready to Fund', fund: true, install: '24 nov', trial: '8 dic', val: '$3,480' },
      ],
    },
    win: {
      title: 'De dónde vienen mis negocios ganados',
      byInd: 'Por industria',
      bySt: 'Por estado',
      ind: [
        ['Oficios y contratistas', 5],
        ['Iglesias y organizaciones sin fines de lucro', 5],
        ['Comercio y servicios', 4],
        ['Industria y laboratorios', 3],
        ['Automotriz', 2],
        ['Servicios profesionales', 2],
        ['Electrónica y audiovisual', 2],
        ['Logística', 2],
      ],
      st: [
        ['Texas', 10],
        ['Alabama', 5],
        ['Wisconsin', 5],
        ['Virginia', 3],
        ['California', 2],
        ['Tennessee', 1],
      ],
      note: 'Corte de 26 negocios ganados en 25 empresas, octubre de 2026. Solo conteos, sin nombres de clientes.',
    },
    site: {
      title: 'Lo estás viendo',
      feats: [
        'Versiones completas en inglés y español de cada página',
        'Demostración interactiva de “Ejecutar mi día” de mi sistema de ventas',
        'Página de SpectrumVoIP con mi presentación de ventas integrada',
        'Esta página de Proyectos, con una demostración en vivo de cada proyecto',
        'Currículum en PDF con un clic',
      ],
      home: 'Ir a la página de inicio',
    },
    jay: {
      title: 'Un sitio, dos idiomas',
      note: 'Maqueta de vista previa. Una solicitud en el sitio real le llega por correo a Jayline para que ella confirme.',
    },
    deck: {
      title: 'La presentación real',
      intro: 'Haz clic en una diapositiva y usa las flechas del teclado. La presentación está en inglés.',
      open: 'Abrir la presentación en pantalla completa',
    },
    flyer: {
      title: 'Choose Your Hardware',
      groups: [
        { cat: 'Teléfonos Stratus', items: [['grp2624', 'GRP2624 de escritorio'], ['grp2615', 'GRP2615 ejecutivo'], ['wp836', 'WP836 inalámbrico'], ['cp925', 'CP925 de conferencia']] },
        { cat: 'Movilidad', items: [['stratushub', 'StratusHUB Softphone'], ['stratus-mobile', 'Stratus Mobile']] },
        { cat: 'Audífonos', items: [['wh62', 'WH62 inalámbrico'], ['uh37', 'UH37 con cable']] },
        { cat: 'Network Essentials', items: [['mikrotik-router', 'Router MikroTik'], ['gwn7701p', 'Switch PoE GWN7701P'], ['gwn7660e', 'Punto de acceso GWN7660E'], ['cellular-failover', 'Respaldo celular']] },
        { cat: 'Cámaras Stratus Secure', items: [['r120', 'R120 domo'], ['r200', 'R200 domo'], ['r360', 'R360 ojo de pez'], ['r500', 'R500 bala']] },
      ],
      tip: 'Toca lo que te interesa, como los clientes marcan las casillas en el volante impreso.',
      selected: '{n} seleccionados',
      clear: 'Borrar',
      note: 'Solo foto y nombre, sin precios ni descripciones, para que el cliente señale lo que quiere.',
    },
    video: {
      title: 'Míralo',
      note: 'Hecho para la pantalla del teléfono. Narrado por mí, en inglés.',
    },
    cvr: {
      title: 'Cómo funcionaba un volante',
      steps: [
        { t: 'Crear la imagen de la casa', d: 'La IA crea una imagen de la casa del propietario con el trabajo del contratista ya hecho.' },
        { t: 'Enviarlo por correo', d: 'La imagen sale en un volante personalizado.' },
        { t: 'Escanear el código QR', d: 'Abre una página de destino hecha para esa casa.' },
        { t: 'Medir la respuesta', d: 'Cada visita queda registrada, así el contratista sabe quién mostró interés.' },
      ],
    },
  },
};

export const projectsDict: Record<Lang, ProjectsDict> = { en, es };

/** Jayline site preview copy. Shown in both languages on purpose: the toggle is the demo. */
export const JAY = {
  en: { kicker: 'Round Rock, Texas', head: 'Jayline Ferrier, personal stylist', sub: 'Everyday makeup, professional hairdressing and lessons. I come to you.', cta: 'Request a booking' },
  es: { kicker: 'Round Rock, Texas', head: 'Jayline Ferrier, estilista personal', sub: 'Maquillaje para el día a día, peinado profesional y clases. Voy a donde estés.', cta: 'Solicita una cita' },
};
