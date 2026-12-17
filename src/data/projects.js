import netmagic from "../assets/netmagic.png";
import knaqk from "../assets/knaqk.png";
import qrOrdering from "../assets/qr-ordering.png";
import pallet from "../assets/pallet.png";

import tracker from "../assets/fintrack.png";
import oxyflo from "../assets/oxyflo.svg";

const projects = [
  {
    title: "QR Ordering System",
    shortName: "QR Orders",
    demo: "ordering",
    badge: "Full Stack",
    description:
      "Each QR code identifies a table. Socket.IO keeps the kitchen and cashier in sync, while role-based access separates staff tools. The dashboard shows revenue and best sellers for a chosen date range.",
    tech: ["MERN", "Socket.IO", "JWT", "Razorpay (test mode)"],
    github: "https://github.com/satharkp/qr-menu-frontend",
    live: "https://qr-menu-frontend-eta.vercel.app/",
    tone: "jade",
    walkthrough: [
      { label: "Scan the table code", text: "A diner opens the menu by scanning a QR code at their table." },
      { label: "Send the order", text: "The diner sends an order from their phone. It arrives in the kitchen with the table number attached." },
      { label: "Track it in the kitchen", text: "Real-time socket notifications and the kitchen page help staff keep up with incoming orders." },
      { label: "Review at the cashier", text: "Cashiers track cash, UPI and card settlements. The Razorpay integration runs in test mode." },
    ],
    details: [
      { label: "Navigation", x: 0, y: 48, scale: 2.5 },
      { label: "Sales totals", x: 55, y: 87, scale: 2.15 },
    ],
    caption: "One order moves from a table’s QR menu to the kitchen and cashier in real time.",
    img: qrOrdering,
  },
  {
    title: "OxyFlo Roofing",
    shortName: "OxyFlo",
    live: "https://www.oxyflo.in",
    badge: "Client work · CMS",
    description:
      "I built a responsive product catalogue with React and Sanity, added customer enquiries and deployed the site on Vercel. The team can update the catalogue through Sanity Studio.",
    tech: ["React.js", "Sanity CMS", "Tailwind CSS", "Vercel"],
    tone: "blueprint",
    illustration: "OxyFlo Roofing illustration showing the flow from Sanity Studio to the product catalogue and customer enquiries",
    walkthrough: [
      { label: "Update products", text: "The client edits roofing products in Sanity Studio without changing the site’s code." },
      { label: "Browse the catalogue", text: "The React storefront reads product content from Sanity and adapts the catalogue to phones and larger screens." },
      { label: "Enquire", text: "Visitors can contact the business about the products they have explored." },
    ],
    details: [
      { label: "Catalogue flow", x: 0, y: 100, scale: 1.78 },
      { label: "Roof profiles", x: 100, y: 40, scale: 1.6 },
    ],
    caption: "A roofing catalogue the client can manage in Sanity Studio, with a direct path to enquiries.",
    img: oxyflo,
  },
  {
    title: "FinTrack – Income & Expense Tracker",
    badge: "Full stack · Finance",
    description:
      "An income and expense tracker with JWT-secured REST APIs. Users can manage transactions and categories, compare monthly totals and export their records as CSV.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/satharkp/expense-frontend",
    live: "https://expense-frontend-five-rouge.vercel.app/",
    tone: "slate",
    walkthrough: [
      { label: "Record a payment", text: "Enter the amount, choose income or expense, then assign a category and date." },
      { label: "Compare totals", text: "Monthly and category breakdowns show where the money went and how much remains." },
      { label: "Export the data", text: "A CSV download lets users continue the analysis in a spreadsheet." },
    ],
    details: [
      { label: "Balances", x: 66, y: 4, scale: 1.55 },
      { label: "Add an entry", x: 78, y: 52, scale: 1.42 },
    ],
    caption: "A personal income and expense tracker with monthly reports, category breakdowns and CSV export.",
    img: tracker,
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
    walkthrough: [
      { label: "Meet the material", text: "WoodNest presents furniture made from reclaimed pallets." },
      { label: "Scroll to assemble", text: "As the visitor scrolls, Three.js moves the parts into place to show how the furniture comes together." },
      { label: "Find the quote", text: "The finished piece gives visitors context before they reach out for a quote." },
    ],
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
    walkthrough: [
      { label: "Set the scene", text: "The dark landing page puts the illuminated graphic and wordmark at the center of the first view." },
      { label: "Explore the work", text: "The “See Our Work” button gives visitors a direct path from the opening section into the portfolio." },
      { label: "Adapt the layout", text: "The React site uses a responsive layout so the presentation works across screen sizes." },
    ],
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
      "I built a responsive website for NetMagic Computers. EmailJS, Google Maps and WhatsApp give customers a way to enquire, find the business or start a conversation.",
    tech: ["React.js", "CSS"],
    github: "https://github.com/satharkp/Newpro",
    live: "https://newpro-indol.vercel.app",
    tone: "net",
    walkthrough: [
      { label: "Explain the offer", text: "The headline introduces NetMagic’s focus on security, automation and support." },
      { label: "Explore the company", text: "The About link gives visitors a route to learn about the business and the services it offers." },
      { label: "Make contact", text: "The Contact Us link opens a direct path for someone who already knows they want to reach out." },
    ],
    details: [
      { label: "Headline", x: 6, y: 42, scale: 2.25 },
      { label: "Contact links", x: 5, y: 80, scale: 2.6 },
    ],
    caption: "An IT services website with enquiries, maps and WhatsApp contact.",
    img: netmagic,
  },
];

export default projects;
