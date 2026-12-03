# Lumina Dental Cosmetics — International Dental Clinic Demo Website

A modern, responsive, animation-rich demo website designed for cosmetic dentistry, dental implant centers, and international dental clinics. Built with semantic HTML5, custom CSS design tokens, and vanilla JavaScript — zero external framework dependencies.

---

## Project Structure

```text
dental clinic/
├── index.html          # Complete multi-section landing page & booking modals
├── styles.css          # Design system, SVG wave transitions, animations & mobile breakpoints
├── app.js              # Interactive carousel, counters, slot picker, slider & modals
├── assets/
│   ├── hero-dental.jpg
│   ├── clinic-interior.jpg
│   ├── doctor-male.jpg
│   ├── doctor-female.jpg
│   └── footer-tooth.jpg
└── README.md           # Project overview & setup guide
```

---

## Key Features & Sections

- **Sticky Glassmorphic Navbar & Scroll Progress**: Brand logo, 9-specialty dropdown menu, scroll-tracked active indicators, top gradient progress bar, and responsive mobile drawer.
- **Editorial Hero Section**: `Playfair Display` + `Inter` typography, gradient text highlights, 3-slide cross-fade clinic carousel with pagination dots, animated stat counters (`20+`, `15+`, `10,000+`), and floating trust pill.
- **Curved SVG Wave & 4-Pillar Strip**: Smooth wave transition showcasing clinic standards (*Advanced Technology*, *Expert MDS Doctors*, *Pain-free Treatments*, *International Standards*).
- **Our Specializations (5-Card Grid) & Full 9-Service Directory**: Interactive treatment cards covering *General Dentistry*, *Orthodontics*, *Dental Implants*, *Restorative Dentistry*, *Cosmetic & Aesthetic*, *Endodontics*, *Pedodontics*, *Oral Surgery*, and *Full Mouth Rehabilitation* — clicking any card opens the appointment modal pre-selected with that treatment.
- **Patient Journey & International Care**: Numbered 4-step care roadmap (`01`–`04`) with care promise checklist and global fly-in patient planning cards.
- **Clinical Excellence Band & Team**: Deep teal-navy (`#103C4B`) founder/stats showcase (`20+ Years`, `30,000+ Appointments`, `10,000+ Patients`, `15+ Countries`) and 4-column specialist team grid.
- **Clinic Gallery & Video Stories**: Horizontal snap-scrolling clinic gallery and vertical clinic story cards with preview modal.
- **Interactive Before & After Smile Slider**: Draggable touch-friendly comparison slider (`Case 01`–`Case 03`) with pointer capture for smooth desktop and mobile swiping.
- **2-Column FAQ Accordion & Royal-Blue Footer**: Smooth `<details>` accordion, 3D glowing tooth visual, compact **Quick Slot Booking** card (with date & Morning/Evening time-slot picker), and floating **WhatsApp**, **Instagram**, and **Gmail** circular icon shortcuts.

---

## Running Locally

1. **Direct Open**: Double-click `index.html` to open directly in any modern browser.
2. **Local HTTP Server** (recommended):
   ```bash
   python -m http.server 8080 --bind 127.0.0.1
   ```
   Then open **http://localhost:8080** in your browser.

---

## Quick Customization Checklist

- **Clinic Branding**: Replace `Lumina Dental Cosmetics` and doctor names/bios in `index.html`.
- **Contact Links**: Update `mailto:luminadental.demo@gmail.com`, `https://instagram.com/luminadental.demo`, and the WhatsApp link/action in `index.html` and `app.js`.
- **Images**: Swap the files inside `assets/` with your clinic's real photography.
- **Color Palette**: Adjust CSS variables in `:root` at the top of `styles.css` (`--dd-blue`, `--dd-cyan`, `--dd-navy`, `--dd-teal-dark`).
