// Content for the site: papers, questions, software, experience. Facts from the papers and the CV.

export const PAPERS = [
  {
    id: "embc2022", headline: ["14 joints", "predicted from forearm EMG, 2.78° mean absolute error"], line: "Offline prediction of 14 hand joint angles from forearm EMG.", act: 0, pub: "IEEE", venue: "EMBC", year: "2022",
    short: "Predicting 14 degrees of freedom of the hand",
    figAlt: "Camera setup, raw HD-sEMG, the 3D convolutional network and predicted joint angles",
    title: "Accurate continuous prediction of 14 degrees of freedom of the hand from myoelectrical signals through convolutive deep learning",
    meta: "44th IEEE EMBC · Glasgow, July 2022",
    me: "Raul C. Sîmpetru", others: ", Marius Osswald, Dominik I. Braun, Daniela S. Oliveira, Andre L. Cakici, Alessandro Del Vecchio",
    links: [["Paper", "Read it on IEEE Xplore", "https://ieeexplore.ieee.org/document/9870937"]],
  },
  {
    id: "tnsre2023", headline: [">20 DoF", "decoded live, under 50 ms latency, 32 predictions a second"], line: "Real-time decoding of more than 20 degrees of freedom at 32 predictions per second.", act: 0, pub: "IEEE", venue: "TNSRE", year: "2023",
    short: "Real-time control of the full human hand",
    figAlt: "Neural-to-EMG pathway and real-time hand-kinematics estimates compared with camera-based estimates",
    title: "Proportional and simultaneous real-time control of the full human hand from high-density electromyography",
    meta: "IEEE Trans. Neural Syst. Rehabil. Eng. 31 · July 2023",
    me: "Raul C. Sîmpetru", others: ", Michael März, Alessandro Del Vecchio",
    links: [
      ["Video", "Watch the virtual hand follow, in real time", "https://www.youtube.com/watch?v=8tjoi3-rZU0&list=PLkpLOrBUAGCFQtzjLwz4_Yisga19Kt4uJ"],
      ["Paper", "Read it on IEEE Xplore", "https://ieeexplore.ieee.org/document/10182328"],
    ],
  },
  {
    id: "jne2024", headline: ["320", "electrodes; best with all of them and no low-pass filtering"], line: "Among the tested configurations, estimation performed best with all 320 channels and no low-pass filtering.", act: 1, pub: "IOP", venue: "J. Neural Eng.", year: "2024",
    short: "Effects of EMG filtering on hand-kinematics estimation",
    figAlt: "Neural information, movements and EMG, then filtering, a neural network and a comparison of filters",
    title: "Influence of spatio-temporal filtering on hand kinematics estimation from high-density EMG signals",
    meta: "J. Neural Eng. 21 · March 2024 · Open access",
    me: "Raul C. Sîmpetru", others: ", Vlad Cnejevici, Dario Farina, Alessandro Del Vecchio",
    links: [
      ["Paper · Open access", "Read it free on IOPscience", "https://iopscience.iop.org/article/10.1088/1741-2552/ad3498"],
      ["Preprint", "The preprint, whose title gives away the ending", "https://doi.org/10.36227/techrxiv.23709231.v1"],
    ],
  },
  {
    id: "tbme2024", headline: ["22 DoF", "kinematics and force from 320 EMG sensors"], line: "The network's internal representations organise muscle activity by finger.", act: 1, pub: "IEEE", venue: "TBME", year: "2024",
    short: "Learning a hand model from dynamic movements",
    figAlt: "Neural pathway, the movement set, electrode grid placement and the 22-degree-of-freedom hand model",
    title: "Learning a hand model from dynamic movements using high-density EMG and convolutional neural networks",
    meta: "IEEE Trans. Biomed. Eng. 71 · 2024",
    me: "Raul C. Sîmpetru", others: ", Andreas Arkudas, Dominik I. Braun, Marius Osswald, Daniela Souza de Oliveira, Bjoern Eskofier, Thomas M. Kinfe, Alessandro Del Vecchio",
    links: [
      ["Article", "The IEEE EMBS write-up of the paper", "https://www.embs.org/tbme/articles/learning-a-hand-model-from-dynamic-movements-using-high-density-emg-and-convolutional-neural-networks/"],
      ["Code", "The network and training code", "https://github.com/RaulSimpetru/Sensing-the-Full-Dynamics-of-the-Human-Hand-with-a-Neural-Interface-and-Deep-Learning"],
      ["Paper · Open access", "Read it on IEEE Xplore", "https://ieeexplore.ieee.org/document/10607959"],
    ],
  },
  {
    id: "tnsre2024", headline: ["98.3%", "mean accuracy across 8 attempted movements, 8 tetraplegic participants"], line: "Latent manifold analysis finds the hand movements that stay proportionally controllable.", act: 2, pub: "IEEE", venue: "TNSRE", year: "2024",
    short: "Spared motor dimensions after motor-complete spinal cord injury",
    figAlt: "Uninjured and motor-complete SCI participants, EMG and kinematics feed a deep learning model whose latent space separates gestures and groups",
    title: "Identification of spared and proportionally controllable hand motor dimensions in motor complete spinal cord injuries using latent manifold analysis",
    meta: "IEEE Trans. Neural Syst. Rehabil. Eng. 32 · October 2024 · Open access",
    me: "Raul C. Sîmpetru", others: ", Daniela Souza de Oliveira, Matthias Ponfick, Alessandro Del Vecchio",
    links: [["Paper · Open access", "Read it on IEEE Xplore", "https://ieeexplore.ieee.org/document/10703163"]],
  },
  {
    id: "sciadv2025", headline: ["7 participants", "control demonstrated with a virtual hand, orthosis, prosthesis and cursor"], line: "A wireless EMG bracelet and open software for people with neural lesions.", act: 2, pub: "Science", venue: "Science Advances", year: "2025",
    short: "MyoGestic",
    figAlt: "A participant wearing the EMG bracelet controls a virtual hand, an orthosis, a prosthesis and a cursor",
    title: "MyoGestic: EMG interfacing framework for decoding multiple spared motor dimensions in individuals with neural lesions",
    meta: "Sci. Adv. 11, eads9150 · April 2025",
    me: "Raul C. Sîmpetru†", others: ", Dominik I. Braun†, Arndt U. Simon, Michael März, Vlad Cnejevici, Daniela Souza de Oliveira, Nico Weber, Jonas Walter, Jörg Franke, Daniel Höglinger, Cosima Prahm, Matthias Ponfick, Alessandro Del Vecchio († equal contribution)",
    links: [
      ["Paper", "Read it on science.org", "https://www.science.org/doi/10.1126/sciadv.ads9150"],
      ["Code", "MyoGestic, open source", "https://github.com/NsquaredLab/MyoGestic"],
      ["Archive", "v0.1.0 on Zenodo, the exact version from the paper", "https://doi.org/10.5281/zenodo.14020173"],
    ],
  },
  {
    id: "myogen2026", headline: ["Cortex to EMG", "simulation of neural drive, muscle force, and surface and intramuscular EMG"], line: "Open-source simulation from neural drive to EMG.", act: 3, pub: "Nature", venue: "Nature Communications", year: "2026",
    short: "MyoGen",
    figAlt: "Cortical neurons, interneurons, motor neurons, afferents, a Hill-type muscle, volume conductor and resulting surface and intramuscular EMG",
    title: "MyoGen: unified biophysical modeling of human neuromotor activity and resulting signals",
    meta: "Nat. Commun. 17, 11532 · November 2026 · Open access",
    me: "Raul C. Sîmpetru*", others: ", Ricardo G. Molinari*, Devon R. Rohlf, Rebeka L. Batichotti, Renato N. Watanabe, Leonardo A. Elias, Alessandro Del Vecchio (* joint first authors)",
    links: [
      ["Paper · Open access", "Read it on nature.com", "https://www.nature.com/articles/s41467-026-79273-3"],
      ["Video summary", "The paper in one minute, by Springer Nature", "img/myogen-summary.mp4"],
      ["Docs", "MyoGen documentation", "https://nsquaredlab.github.io/MyoGen/"],
      ["Code", "NsquaredLab/MyoGen", "https://github.com/NsquaredLab/MyoGen"],
    ],
  },
];

export const ACTS = [
  { title: "Decoding hand kinematics from EMG" },
  { title: "Filtering and learned representations" },
  { title: "Assistive control after injury or amputation" },
  { title: "Biophysical simulation of neuromotor activity" },
];

export const QUESTIONS = [
  {
    q: "Decoding hand movement from forearm EMG", label: "Decoding",
    fig: "tbme2024", figAlt: "From spinal motor neurons to a 22-degree-of-freedom hand model",
    answer: "We use forearm muscle recordings to estimate hand movement in real time, then investigate what the network learns.",
    papers: ["tnsre2023", "tbme2024", "jne2024"],
  },
  {
    q: "Decoding spared muscle activity for assistive control", label: "MyoGestic",
    fig: "sciadv2025", figAlt: "A participant wearing the EMG bracelet controls a virtual hand, an orthosis, a prosthesis and a cursor",
    answer: "We train decoders with participants to turn spared muscle activity into control of assistive devices.",
    papers: ["tnsre2024", "sciadv2025"],
  },
  {
    q: "Simulating neural drive, muscle and EMG", label: "MyoGen",
    fig: "myogen2026", figAlt: "Cortical neurons, spinal motor neurons, afferents, muscle and the resulting EMG, simulated",
    answer: "MyoGen links models of neural drive, muscle and EMG, letting us test decoders against known simulated signals.",
    papers: ["myogen2026"],
  },
];

export const CAST = [
  ["2026", "Co-located ultrasound and tattoo-electrode sEMG for hand gesture decoding", "Tillaeva et al. · IEEE CBS · in press", ""],
  ["2026", "Physiological and pathological motor unit phenotypes coexist within single motor pools after cervical SCI", "Rohlf et al. · preprint", "https://doi.org/10.64898/2026.06.04.730075"],
  ["2026", "MyoKin3X: a myoelectric framework for full-hand 3D force recording", "Rohleder et al. · IEEE CBS · Best Student Paper", "https://doi.org/10.48550/arXiv.2604.27949"],
  ["2026", "Voluntary dissociation of motor unit activity in the vastii muscles", "Haller et al. · J. Neurosci.", "https://doi.org/10.1523/JNEUROSCI.1982-25.2026"],
  ["2026", "Simultaneous control of human hand joint positions and grip force via HD-sEMG and deep learning", "Rahimi et al. · IEEE Access", "https://doi.org/10.1109/ACCESS.2026.3692583"],
  ["2025", "Closed-loop neuroprosthetic control through spared neural activity enables proportional foot movements after spinal cord injury", "Cnejevici et al. · arXiv", "https://doi.org/10.48550/arXiv.2506.16468"],
  ["2024", "Bridging the gap between experimental control and ecological validity in human sensorimotor science", "Tsay et al. · J. Physiol.", "https://doi.org/10.1113/JP287037"],
  ["2024", "Analysis of embedded GPU architectures for AI in neuromuscular applications", "Pfenning et al. · IJCSIS", "https://doi.org/10.33965/ijcsis_2024190101"],
  ["2024", "Gaitmap: an open ecosystem for IMU-based human gait analysis and algorithm benchmarking", "Küderle et al. · IEEE OJEMB", "https://doi.org/10.1109/OJEMB.2024.3356791"],
  ["2023", "tpcp: tiny pipelines for complex problems", "Küderle et al. · JOSS", "https://doi.org/10.21105/joss.04953"],
  ["2023", "Evaluation of GPU-centric embedded architectures in the field of neuromuscular EMG-based AI", "Pfenning et al. · IADIS AC", "https://doi.org/10.33965/ICWI_AC_2023_202307L005"],
  ["2022", "A generalized framework for the study of spinal motor neurons controlling the human hand during dynamic movements", "Cakici et al. · IEEE EMBC", "https://doi.org/10.1109/EMBC48229.2022.9870914"],
];

export const SOFTWARE = [
  {
    name: "MyoGestic", logo: "img/logo-myogestic.png", text: "Real-time myocontrol software with decoder calibration during participant sessions.",
    // MyoGestic is more than one repository; each part has its own role and links.
    parts: [
      { name: "MyoGestic", kind: "Framework · Python", text: "Records, trains decoders and controls in real time.", role: "Creator and maintainer · v2.7.0", links: [["Docs", "https://nsquaredlab.github.io/MyoGestic/"], ["GitHub", "https://github.com/NsquaredLab/MyoGestic"], ["Zenodo", "https://doi.org/10.5281/zenodo.20257631"]] },
      { name: "MyoGestic-VHI", kind: "3D hand · Godot/.NET", text: "Real-time 3D hand visualisation for HD-sEMG, driven over LSL and gRPC.", role: "Author and maintainer", links: [["Docs", "https://nsquaredlab.github.io/MyoGestic-VHI/"], ["GitHub", "https://github.com/NsquaredLab/MyoGestic-VHI"]] },
    ],
  },
  { name: "MyoGen", logo: "img/logo-myogen.png", text: "Biophysical simulation from neural drive to EMG.", role: "Creator and maintainer · v0.13.0", install: "pip install myogen", links: [["Docs", "https://nsquaredlab.github.io/MyoGen/"], ["GitHub", "https://github.com/NsquaredLab/MyoGen"], ["Paper", "https://www.nature.com/articles/s41467-026-79273-3"]] },
];

// Smaller tools, in two groups; links are [label, href].
const gh = (repo) => ["GitHub", `https://github.com/RaulSimpetru/${repo}`];
export const TOOLS = [
  { label: "Recording and tracking", items: [
    { name: "LSL Recording Toolbox", kind: "Rust · CLI", line: "Records several Lab Streaming Layer streams in sync to Zarr, with tools to manage and analyse the recordings.", links: [gh("lsl-recording-toolbox"), ["Docs", "https://raulsimpetru.github.io/lsl-recording-toolbox/"]] },
    { name: "Muovi LSL interface", kind: "Rust", line: "Streams the OT Bioelettronica Muovi EMG device into Lab Streaming Layer in real time.", links: [gh("muovi-lsl-interface"), ["Docs", "https://raulsimpetru.github.io/muovi-lsl-interface/"]] },
    { name: "Sessantaquattro LSL interface", kind: "Rust", line: "Streams the OT Bioelettronica Sessantaquattro into Lab Streaming Layer in real time.", links: [gh("sessantaquattro-lsl-interface"), ["Docs", "https://raulsimpetru.github.io/sessantaquattro-lsl-interface/sessantaquattro_lsl_interface"]] },
    { name: "napari-cotrack", kind: "Python · napari plugin", line: "Label keypoints on a few frames; CoTracker3 tracks them through the rest of the video.", links: [gh("napari-cotrack")] },
    { name: "bleed", kind: "Blood · library", line: "Finds Bluetooth Low Energy devices and reads their data on macOS, Windows, Linux and Android. Based on Python’s bleak.", links: [gh("bleed"), ["Website", "https://simpetru.com/bleed/"]] },
  ] },
  { label: "Research workflow", items: [
    { name: "Zotero Library MCP", kind: "Python", mcp: true, line: "Lets Claude, Codex and ChatGPT add papers and books to Zotero by DOI, arXiv ID or ISBN, and manage collections and tags.", links: [gh("zotero-library-mcp")] },
    { name: "Synology Site Hub", kind: "TypeScript", line: "Live previews of every git branch of your websites, on your own Synology NAS behind its login.", links: [gh("synology-site-hub"), ["Demo", "https://raulsimpetru.github.io/synology-site-hub/demo.html"]] },
    { name: "GrantBridge", kind: "Python · local LLM", line: "Watches German and EU funding calls, ranks them against a researcher’s confirmed capabilities and drafts project concepts.", links: [gh("grantbridge")] },
    { name: "Seatsurfing MCP", kind: "Python", mcp: true, line: "Book desks and rooms in Seatsurfing from Claude Code.", links: [gh("Seatsurfing-MCP")] },
    { name: "Netron Quick Look", kind: "Objective-C · macOS", line: "Preview machine-learning model files in Finder with Netron: select one and press Space.", links: [gh("homebrew-netron-quicklook")] },
    { name: "PDF Form Filler", kind: "Python", line: "Fills PDF forms with text and checkboxes so they render correctly in any viewer.", links: [gh("pdf-form-filler")] },
  ] },
];

// The hero's three results: the claim in words, then the number from that paper. Each opens its paper.
export const HIGHLIGHTS = [
  { paper: "tnsre2023", kicker: "TNSRE · 2023", title: "The whole hand, in real time", pre: "", strong: "More than 20 degrees of freedom", rest: " decoded live from forearm EMG, with under 50 ms latency." },
  { paper: "tnsre2024", kicker: "TNSRE · 2024", title: "Control after spinal cord injury", pre: "", strong: "98.3% mean accuracy", rest: " across 8 attempted movements in 8 tetraplegic participants." },
  { paper: "sciadv2025", kicker: "Science Advances · 2025", title: "Open software for assistive devices", pre: "With MyoGestic, ", strong: "7 participants", rest: " controlled a virtual hand, an orthosis, a prosthesis and a cursor." },
  { paper: "myogen2026", kicker: "Nature Comms · 2026", title: "Simulation from cortex to EMG", pre: "MyoGen generates ", strong: "decomposable surface and intramuscular EMG", rest: ", with motor-unit firing matched to human recordings." },
];

const TBILISI = "https://www.nsquared.tf.fau.de/2026/10/12/georgian-and-international-early-career-researchers-deliver-public-lectures-on-biomedical-engineering-at-georgian-technical-university/";
const ISEK = "https://www.jyu.fi/en/events/isek-2026-congress";

// The hero drawing and how it was made: the original photo opens a note with the model and the exact prompts.
export const HERO = {
  photo: "img/lab-demo-photo.jpg",
  photoAlt: "The original photo: Raul C. Sîmpetru presenting the live demo in the lab, his hand raised toward the projection of motor-unit spike trains and a pixel hand",
  how: [
    ["Model", "OpenAI Codex (gpt-6-astra) with its built-in image_gen tool"],
    ["Inputs", "This photo, plus two of the site's own illustrations as style references"],
    ["Passes", "A full redraw, then one correction"],
    ["Close-up", "The hand zoom was drawn the same way, from a crop of this photo"],
  ],
  prompts: [
    ["Prompt · redraw", "Use case: style-transfer with identity and composition preservation.\nMake ONE finished image, lab-screen, widest landscape available, exact 16:9 aspect ratio.\nInputs: raul_1.jpeg is the edit target and absolute composition/identity reference. style-1.png and style-2.png are art-style references only.\nCompletely redraw the laboratory photograph as a clean-line European science-fiction comic illustration in the Moebius / Sable visual style shown in the two references. Thin uniform black ink contours, sophisticated flat cel colour, utterly clean smooth fills, no texture or grain, no hatching, no photographic shading, no 3D rendering. Pastel sand, cream, ochre, terracotta, dusty teal, sage and lavender, with charcoal clothing.\n\nKeep the original photograph's exact perspective, camera angle, cropping, relative object positions and scale, and 16:9 framing. Do not zoom in or rearrange the composition. A man stands left of centre in the lower part of frame, roughly x=27%-39%, beside a lab demo rig. Keep him recognisable from the photo: short dark-brown hair, rectangular dark glasses, short dark beard, same slim build; right hand raised in the exact explanatory gesture, left arm down, head and gaze angled up/right toward the projection. Same charcoal grey blazer, dark navy shirt, grey trousers, white blank badge on dark lanyard, dark wristband. Preserve the distinctive face in flat drawn form.\nTwo tall dark-framed windows at left, showing simplified pale buildings as in the photo. Ceiling-mounted projector partly cropped at upper left. A dark monitor beside the presenter, aluminium-frame recording rig with purple brackets and looping black cables on the desk at lower centre, matching the photograph's size and placement. Grey poster board in the right foreground, cropped as in photo, with only abstract unreadable colour blocks for its content. Left foreground audience member is a single simple dark silhouette from behind with no face; preserve their original crop and scale. The lower-right equipment/table edge stays where it was.\n\nThe large upper-right wall projection shows a grid of motor-unit spike raster vertical bars, pale teal and cream, and a white blocky pixel hand with one finger highlighted blue, matching the source's placement and overall appearance. Make the projection feel softly luminous through pale flat colours and at most a very subtle soft border; no text anywhere in it.\nNegative space for future website overlay: the wall between the right window and projection, ceiling and upper wall must stay plain, flat, calm and nearly empty. Simplify ceiling into a few broad planar shapes with no speckle, tile texture, busy lines or added vents. Maintain clear light areas.\nAbsolutely NO lettering, numbers, glyphs, logos, signatures or watermark anywhere, including projection, badge, equipment and poster. No desert exterior in this first version. Render the entire image as original flat ink-and-colour illustration, not as a filter on the photograph."],
    ["Prompt · correction", "Edit this illustration with only the following focused corrections. Preserve the laboratory, composition, all object positions and scale, presenter identity and pose, all clothing, the raster and pixel-hand projection, and the wide 16:9 framing exactly.\n1. Replace the entire left foreground audience person with ONE uniform flat dark charcoal silhouette, seen from behind, with absolutely no face, no visible facial profile, no skin or ear colours, no interior detail. Preserve the overall cropped head-and-shoulders outline in the bottom-left. Remove the little adjacent visible face too, merging it into the single silhouette if necessary.\n2. Make room walls and ceiling strictly FLAT solid colour areas with no gradients, grain, texture or photographic light falloff. Use warm pale cream for wall planes and a calm pale sage-grey ceiling. Keep the wall between the right window and projection and the upper room calm and nearly empty, retaining original perspective. Keep thin uniform black ink lines and flat cel colours throughout in the supplied Moebius/Sable European comic art style. The projection alone may have a very faint luminous edge, with a flat pale dusty teal field.\n3. No text, logos, numbers, glyphs or watermark anywhere.\nDeliver one landscape PNG with exact 16:9 pixel dimensions, preferably 1920x1080 or the widest supported exact 16:9 size. Do not crop or shift the image contents."],
  ],
};

// Talk photos shown on the amphitheatre's screen, in turn.
export const ON_SCREEN = [
  { img: "img/delegation-erlangen-2026.jpg", pos: "50% 50%", place: "Erlangen, Germany · 4 November 2026", title: "Visit of a delegation from Shanghai General Hospital", href: "", alt: "Three panels: the delegation from Shanghai General Hospital with members of the lab in front of the FAU building at Nürnberger Straße 74, the projected hand and muscle-signal grid of the lab demo, and Raul C. Sîmpetru presenting the demo at the recording rig" },
  { img: "img/speaker-wide.jpg", pos: "40% 45%", place: "Tbilisi, Georgia · 2026", title: "Public lecture at Georgian Technical University", href: TBILISI, link: "Lab news", alt: "Photo: Raul C. Sîmpetru at a lectern at Georgian Technical University in Tbilisi, presenting MyoGestic" },
  { img: "img/event-isek2026.jpg", pos: "50% 35%", place: "Jyväskylä, Finland · June 2026", title: "Invited symposium talk at ISEK 2026", href: ISEK, link: "Congress page", alt: "Photo: Raul C. Sîmpetru at the lectern at ISEK 2026 in Jyväskylä, presenting a slide titled The neural manifold" },
];

// Experience. Current roles get their own panels; talks and recognition run along a timeline by year.
export const NOW = [
  { title: "Doctoral researcher", org: "n-squared lab, FAU Erlangen-Nürnberg", note: "Dr.-Ing. defence expected December 2026", live: true },
  { title: "Invited professor", org: "Kutaisi International University", note: "Teaching neurocomputing, robotics, deep learning and DSP" },
];
// kind: talk | award | next; [title, where, optional link, optional month]
export const MILESTONES = [
  ["2023", [["award", "Young Talent Award, 3rd prize", "DMEA"], ["talk", "Selected oral talk", "The Physiological Society"]]],
  ["2024", [["award", "Featured Article", "IEEE TBME"], ["talk", "Oral talk", "ISEK"]]],
  ["2025", [["talk", "Rapid-fire talk", "International Motoneuron Society"]]],
  ["2026", [["talk", "Invited symposium talk", "ISEK, Jyväskylä", ISEK, "June"], ["award", "Best Student Paper, co-author", "IEEE CBS"], ["lecture", "Muscles, Machines, and Movement", "Georgian Technical University, Tbilisi", TBILISI], ["next", "Dr.-Ing. defence", "FAU Erlangen-Nürnberg", "", "December"]]],
];
// The rest, compact: [main, sub] per line; the full CV is a link.
export const FACTS = [
  ["Before", [["Research and teaching assistant", "FAU Erlangen-Nürnberg"], ["Research assistant", "Fraunhofer IIS"]]],
  ["Education", [["Dr.-Ing. candidate", "FAU Erlangen-Nürnberg"], ["MSc and BSc Medical Engineering", "FAU Erlangen-Nürnberg"]]],
  ["Teaching", [["Neurocomputing, robotics, deep learning, DSP", "Kutaisi International University"], ["Seminars and thesis supervision", "FAU Erlangen-Nürnberg"]]],
  ["Service", [["Early Career Researcher Committee", "ISEK", "https://isek.org/committees/"], ["Organizing committee, session chair", "IEEE CBS 2026, Munich"]]],
];
