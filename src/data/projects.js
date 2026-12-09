import netmagic from "../assets/netmagic.png";
import knaqk from "../assets/knaqk.png";
import qrOrdering from "../assets/qr-ordering.png";
import pallet from "../assets/pallet.png";

const projects = [
  {
    title: "QR Ordering System",
    badge: "Full Stack",
    description:
      "A full-stack restaurant management platform with a QR-based customer ordering interface, real-time socket notifications, Kitchen Page order tracking, and a Cashier dashboard.",
    tech: ["React", "Node.js", "Socket.io", "Tailwind CSS"],
    github: "https://github.com/satharkp/qr-menu-frontend",
    live: "https://qr-menu-frontend-eta.vercel.app/",
    tone: "jade",
    details: [
      { label: "Navigation", x: 0, y: 48, scale: 2.5 },
      { label: "Sales totals", x: 55, y: 87, scale: 2.15 },
    ],
    caption: "QR ordering, kitchen tracking and a cashier dashboard for restaurants.",
    img: qrOrdering,
  },
  {
    title: "WoodNest – 3D Pallet Furniture",
    badge: "3D Interactive",
    description:
      "An interactive 3D web application built with Three.js and React. Features dynamic 3D model visualization with scroll-driven assembly animations to showcase eco-conscious reclaimed pallet furniture.",
    tech: ["React.js", "Three.js", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/satharkp/Pallet",
    live: "https://pallet-gamma.vercel.app/",
    tone: "oak",
    details: [
      { label: "Wordmark", x: 49, y: 46, scale: 1.55 },
      { label: "Quote button", x: 100, y: 0, scale: 3.0 },
    ],
    caption: "Reclaimed pallet furniture that assembles as you scroll.",
    img: pallet,
  },
  {
    title: "KNAQK – Web Application",
    badge: "Client Work",
    description:
      "KNAQK is a responsive React-based web application built for a real client, emphasizing a modern user interface, smooth user experience, and performance-focused design.",
    tech: ["React.js", "CSS"],
    github: "https://github.com/satharkp/Knaqk",
    live: "https://knaqk.vercel.app/",
    tone: "amber",
    details: [
      { label: "Light study", x: 50, y: 15, scale: 2.35 },
      { label: "Wordmark", x: 50, y: 45, scale: 2.15 },
    ],
    caption: "A responsive React website for KNAQK’s lighting business.",
    img: knaqk,
  },
  {
    title: "NetMagic – Freelance Web App",
    badge: "Client Work",
    description:
      "A responsive React web application developed for a real client, focusing on clean UI and usability.",
    tech: ["React.js", "CSS"],
    github: "https://github.com/satharkp/Newpro",
    live: "https://newpro-indol.vercel.app",
    tone: "slate",
    details: [
      { label: "Headline", x: 6, y: 42, scale: 2.25 },
      { label: "Contact links", x: 5, y: 80, scale: 2.6 },
    ],
    caption: "A freelance website for an IT services business.",
    img: netmagic,
  },
];

export default projects;
