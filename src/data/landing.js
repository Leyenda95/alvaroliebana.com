// Contenido de la página de presentación.
// Cada texto es un par [español, inglés]. Todo sale del CV (src/pages/cv.astro) o del blog.

import { readdirSync, readFileSync } from 'node:fs';

// CV en PDF, en public/. La ruta no puede empezar por /cv: LandingLayout convierte esos enlaces en el CV interactivo.
export const cvPdf = { es: '/alvaro-liebana-cv-es.pdf', en: '/alvaro-liebana-cv-en.pdf' };

export const links = {
  email: 'alvaro@tricubo.tech',
  github: 'https://github.com/leyenda95',
  linkedin: 'https://www.linkedin.com/in/alvaro-liebana-carrascosa-898a67254',
  trailer: 'https://www.youtube.com/watch?v=7Mptwj129NQ',
};

export const nav = [
  { href: '#about', label: ['Sobre mí', 'About'] },
  { href: '#work', label: ['Proyectos', 'Work'] },
  { href: '#path', label: ['Trayectoria', 'Path'] },
  { href: '#blog', label: ['Blog', 'Blog'] },
];

export const hero = {
  status: ['Abierto a nuevas oportunidades', 'Open to new opportunities'],
  role: ['Ingeniero de producto · Blockchain', 'Product Engineer · Blockchain'],
  intro: [
    'Construyo productos sobre blockchain con la privacidad en el centro: pruebas de conocimiento cero, divulgación selectiva y cifrado de extremo a extremo, entre lo técnico y el producto.',
    'I build blockchain products with privacy at their core: zero-knowledge proofs, selective disclosure and end-to-end encryption, working between engineering and product.',
  ],
  seeWork: ['Ver proyectos', 'See the work'],
  contact: ['Contacto', 'Contact'],
};

export const cvMenu = {
  interactive: ['CV interactivo', 'Interactive CV'],
  interactiveHint: ['Tú eliges qué ver', 'You choose what to see'],
  pdf: ['Archivo PDF', 'PDF file'],
  pdfHint: ['Elige el idioma', 'Choose a language'],
};

export const about = {
  title: ['Sobre mí', 'About'],
  paragraphs: [
    [
      'Soy un apasionado de la tecnología. Hace diez años descubrí blockchain y se me abrió un nuevo mundo. Desde hace seis trabajo en este ámbito, desde los smart contracts en Ethereum hasta redes diseñadas para superar sus limitaciones.',
      'I have always been curious about technology and where it is heading. I came across blockchain ten years ago and it opened up a whole new set of possibilities. I have worked in the space for the last six years, from smart contracts on Ethereum to networks built to get past its limits.',
    ],
    [
      'Hoy estoy centrado en la privacidad: exploro cómo blockchain se combina con tecnologías como las pruebas de conocimiento cero para cambiar nuestra relación con los datos y devolver el control a las personas.',
      'My focus now is privacy: how blockchain, combined with technologies like zero-knowledge proofs, can change our relationship with data and give people back control over it.',
    ],
  ],
  pillars: [
    {
      title: ['Privacidad', 'Privacy'],
      text: [
        'Criptografía y regulación europea, de las pruebas de conocimiento cero a eIDAS.',
        'Cryptography and EU regulation, from zero-knowledge proofs to eIDAS.',
      ],
    },
    {
      title: ['Producto', 'Product'],
      text: [
        'Proyectos desarrollados de principio a fin, desde la idea hasta la entrega.',
        'Projects developed end to end, from the first idea to delivery.',
      ],
    },
    {
      title: ['IA', 'AI'],
      text: [
        'Modelos de lenguaje y RAG en productos reales, y agentes en el flujo de desarrollo con quality gates en CI.',
        'Language models and RAG in real products, and agents in the development workflow with CI quality gates.',
      ],
    },
  ],
};

export const work = {
  title: ['Proyectos', 'Selected work'],
  items: [
    {
      name: 'Aegis',
      when: '2026',
      role: ['Responsable de blockchain', 'Blockchain lead'],
      text: [
        'Inteligencia de mercado colectiva para el pequeño comercio, sin rastrear a nadie. Diseñé la capa de privacidad en Compact, sobre Midnight: cada compra se demuestra con pruebas de conocimiento cero.',
        'Collective market intelligence for small retailers, without tracking anyone. I designed the privacy layer in Compact, on Midnight: each purchase is proven with zero-knowledge proofs.',
      ],
      tags: ['Midnight', ['Privacidad', 'Privacy'], 'Retail'],
      link: { href: links.trailer, label: ['Ver el tráiler', 'Watch the trailer'] },
      site: { href: 'https://aegis-midnight.vercel.app/', label: ['Web', 'Website'] },
    },
    {
      name: 'Sentients',
      when: '2024 – 2025',
      role: ['Ingeniero de inteligencia artificial', 'AI engineer'],
      text: [
        'Aplicación de IA conversacional en Google Cloud. Trabajé en los pipelines principales de IA en Python, integrando modelos de OpenAI, Google y Hugging Face, y colaboré en el componente RAG que le da memoria a largo plazo. También evalué modelos y preparé datos para fine-tuning.',
        'Conversational AI application on Google Cloud. I worked on the core AI pipelines in Python, integrating models from OpenAI, Google and Hugging Face, and helped build the RAG component behind its long-term memory. I also evaluated models and prepared data for fine-tuning.',
      ],
      tags: ['Python', 'LLM', 'RAG'],
    },
    {
      name: 'Zunibal',
      when: '2021 – 2024',
      role: ['Arquitecto de soluciones e ingeniero de software', 'Solutions architect and software engineer'],
      text: [
        'Contratos inteligentes en Solidity sobre Hyperledger Besu para la trazabilidad de la pesca: capturas, lotes, buques, fechas y zonas. También guardan hashes de los datos de boyas y sensores como prueba de integridad. Además, algoritmos para estimar biomasa con boyas satelitales.',
        'Solidity smart contracts on Hyperledger Besu for fishing traceability: catches, batches, vessels, dates and areas. They also store hashes of buoy and sensor data as proof of integrity. Alongside that, algorithms to estimate biomass from satellite buoys.',
      ],
      tags: ['Solidity', 'Hyperledger Besu', ['Trazabilidad', 'Traceability']],
    },
    {
      name: 'Project Catalyst',
      when: '2026',
      role: ['Revisor de propuestas de financiación', 'Funding proposal reviewer'],
      text: [
        'Evaluación de propuestas del ecosistema Cardano relacionadas con MiCA y eIDAS, revisando su viabilidad dentro del marco europeo, además de la viabilidad técnica, el presupuesto y el impacto.',
        'Assessing Cardano ecosystem proposals involving MiCA and eIDAS, reviewing their viability under the EU framework as well as their technical feasibility, budget and impact.',
      ],
      tags: ['Cardano', 'MiCA', 'eIDAS'],
    },
  ],
};

export const path = {
  title: ['Trayectoria', 'Path'],
  sub: ['De escuchar bajo el agua a demostrar sin revelar.', 'From listening underwater to proving without revealing.'],
  more: ['Todo el detalle en el CV interactivo', 'Full detail in the interactive CV'],
  // En orden cronológico: se lee como un camino, desde el principio hasta hoy
  items: [
    {
      icon: 'cap',
      when: '2015 – 2020',
      org: ['Universitat Politècnica de València', 'Universitat Politècnica de València'],
      role: ['Ingeniería de Telecomunicación y Máster', 'Telecommunications Engineering and Master’s'],
      text: ['Tecnologías, sistemas y redes. Por el camino, descubro blockchain.', 'Technologies, systems and networks. Along the way, I come across blockchain.'],
    },
    {
      icon: 'net',
      when: '2020',
      org: ['Agencia Estatal de Investigación', 'Spanish State Research Agency'],
      role: ['Ingeniero de infraestructura IoT', 'IoT infrastructure engineer'],
      text: ['Una red cognitiva definida por software para IoT, de la simulación al análisis del tráfico.', 'A software-defined cognitive network for IoT, from simulation to traffic analysis.'],
    },
    {
      icon: 'wave',
      when: '2021',
      org: ['Agencia Estatal de Investigación', 'Spanish State Research Agency'],
      role: ['Desarrollador de sistemas y procesado de señal', 'Systems and signal processing developer'],
      text: ['Detección acústica submarina con telescopios de neutrinos (KM3NeT).', 'Underwater acoustic detection with neutrino telescopes (KM3NeT).'],
    },
    {
      icon: 'buoy',
      when: '2021 – 2024',
      org: ['Zunibal', 'Zunibal'],
      role: ['Arquitecto de soluciones e ingeniero de software', 'Solutions architect and software engineer'],
      text: ['Estimación de biomasa con boyas satelitales y contratos inteligentes sobre Hyperledger Besu para la trazabilidad de la pesca.', 'Biomass estimation with satellite buoys, and smart contracts on Hyperledger Besu for fishing traceability.'],
    },
    {
      icon: 'chat',
      when: '2024 – 2025',
      org: ['Sentients', 'Sentients'],
      role: ['Ingeniero de inteligencia artificial', 'AI engineer'],
      text: ['IA conversacional en Google Cloud: modelos de lenguaje, memoria a largo plazo con RAG y preparación de datos.', 'Conversational AI on Google Cloud: language models, long-term memory with RAG and data preparation.'],
    },
    {
      icon: 'receipt',
      when: '2024 – 2026',
      org: ['Tricubo Technologies', 'Tricubo Technologies'],
      role: ['Arquitecto blockchain', 'Blockchain architect'],
      text: ['Recibos privados y recompensas para retail, cifrados de extremo a extremo sobre la blockchain de Algorand.', 'Private receipts and rewards for retail, end-to-end encrypted on the Algorand blockchain.'],
    },
    {
      icon: 'check',
      when: '2026',
      org: ['Project Catalyst', 'Project Catalyst'],
      role: ['Revisor de propuestas de financiación', 'Funding proposal reviewer'],
      text: ['Evaluar propuestas del ecosistema Cardano: viabilidad técnica y encaje en la regulación europea, como MiCA y eIDAS.', 'Assessing Cardano ecosystem proposals: technical feasibility and viability under EU regulation such as MiCA and eIDAS.'],
    },
    {
      icon: 'shield',
      when: ['2026 – hoy', '2026 – today'],
      org: ['Aegis', 'Aegis'],
      role: ['Responsable de blockchain', 'Blockchain lead'],
      text: ['Privacidad con pruebas de conocimiento cero sobre la blockchain de Midnight: cada compra se demuestra sin revelar quién la hizo.', 'Privacy with zero-knowledge proofs on the Midnight blockchain: each purchase is proven without revealing who made it.'],
    },
  ],
};

export const blog = {
  title: ['Blog', 'Blog'],
  sub: ['Notas sobre privacidad, blockchain y creación de productos.', 'Notes on privacy, blockchain and building products.'],
  all: ['Todos los artículos', 'All articles'],
};

export const contact = {
  title: ['Hablemos', 'Let’s talk'],
  text: [
    'Busco un sitio donde aportar lo que sé y seguir aprendiendo. Si tienes algo en mente, escríbeme.',
    'I am looking for a place to put what I know to use and keep learning. If you have something in mind, write to me.',
  ],
};

// Artículos: el blog es la única fuente. Cada uno existe dos veces con el mismo nombre de archivo.
// Se leen como texto al compilar: importarlos como páginas traería aquí los estilos globales del blog.
const read = (dir, file) => readFileSync(`src/pages/${dir}/${file}`, 'utf8');
const field = (md, name) => md.match(new RegExp(`^${name}: *"?(.*?)"? *\\r?$`, 'm'))[1];

export const posts = readdirSync('src/pages/blog')
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const slug = file.replace('.md', '');
    const post = read('blog', file);
    const twin = read('es/blog', file);
    return {
      slug,
      date: field(post, 'date'),
      title: [field(twin, 'title'), field(post, 'title')],
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));
