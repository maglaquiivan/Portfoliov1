// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');
if (navToggleButton && navMenu) {
	navToggleButton.addEventListener('click', () => {
		const isOpen = navMenu.classList.toggle('open');
		navToggleButton.setAttribute('aria-expanded', String(isOpen));
	});
	// close on link click (mobile)
	navMenu.addEventListener('click', (e) => {
		const target = e.target;
		if (target.tagName === 'A') {
			navMenu.classList.remove('open');
			navToggleButton.setAttribute('aria-expanded', 'false');
		}
	});
}

// Navbar scroll effects
const header = document.querySelector('.site-header');
if (header) {
	window.addEventListener('scroll', () => {
		if (window.scrollY > 50) {
			header.classList.add('scrolled');
		} else {
			header.classList.remove('scrolled');
		}
	});
}

// Smooth scrolling for anchor links
const anchorLinks = document.querySelectorAll('a[href^="#"]');
anchorLinks.forEach((link) => {
	link.addEventListener('click', (e) => {
		const href = link.getAttribute('href');
		if (!href || href.length < 2) return;
		const id = href.slice(1);
		const el = document.getElementById(id);
		if (!el) return;
		e.preventDefault();
		
		// Remove active class from all nav links
		document.querySelectorAll('.nav-menu a').forEach(navLink => {
			navLink.classList.remove('active');
		});
		
		// Add active class to clicked link
		link.classList.add('active');
		
		// Scroll to element
		const headerOffset = 80;
		const elementPosition = el.getBoundingClientRect().top;
		const offsetPosition = elementPosition + window.scrollY - headerOffset;
		
		window.scrollTo({
			top: offsetPosition,
			behavior: 'smooth'
		});
	});
});

// Footer year
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Simple CSV parser (no quotes/escapes). Assumes clean CSV for demo.
function parseCsv(text) {
	const lines = text.trim().split(/\r?\n/);
	return lines.map((line) => line.split(',').map((v) => v.trim()));
}

// Render CSV into table
async function renderCsvInto(selector, url) {
	const mount = document.querySelector(selector);
	if (!mount) return;
	try {
		const res = await fetch(url, { cache: 'no-store' });
		if (!res.ok) throw new Error('Failed to load CSV');
		const text = await res.text();
		const rows = parseCsv(text);
		if (rows.length === 0) {
			mount.textContent = 'No data';
			return;
		}
		const table = document.createElement('table');
		const thead = document.createElement('thead');
		const headerRow = document.createElement('tr');
		rows[0].forEach((h) => {
			const th = document.createElement('th');
			th.textContent = h;
			headerRow.appendChild(th);
		});
		thead.appendChild(headerRow);
		table.appendChild(thead);

		const tbody = document.createElement('tbody');
		rows.slice(1).forEach((r) => {
			const tr = document.createElement('tr');
			r.forEach((c) => {
				const td = document.createElement('td');
				td.textContent = c;
				tr.appendChild(td);
			});
			tbody.appendChild(tr);
		});
		table.appendChild(tbody);

		mount.innerHTML = '';
		mount.appendChild(table);
	} catch (err) {
		mount.textContent = 'Error loading CSV';
		console.error(err);
	}
}

// Only render CSV on home page
if (document.querySelector('#csv-table')) {
	renderCsvInto('#csv-table', 'data/home.csv');
}

// Enhanced Contact form submit with better UX and debugging
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
if (contactForm) {
	contactForm.addEventListener('submit', async (e) => {
		e.preventDefault();
		
		// Get form elements
		const submitButton = contactForm.querySelector('button[type="submit"]');
		const originalButtonText = submitButton ? submitButton.textContent : 'SEND';
		
		// Show loading state
		if (submitButton) {
			submitButton.textContent = 'Preparing...';
			submitButton.disabled = true;
		}
		if (formStatus) {
			formStatus.textContent = 'Opening your mail app...';
			formStatus.style.color = 'var(--accent)';
		}
		
		const data = new FormData(contactForm);
		const name = (data.get('name') || '').toString().trim();
		const email = (data.get('email') || '').toString().trim();
		const message = (data.get('message') || '').toString().trim();
		const toEmail = 'ivanmaglaquiemail@gmail.com';
		
		// Build mailto with subject and body including sender details
		const subject = name ? `New message from ${name}` : 'New message from portfolio';
		const bodyLines = [
			`Name: ${name || '(not provided)'}`,
			`Email: ${email || '(not provided)'}`,
			'',
			'Message:',
			message || '(no message)'
		];
		const params = new URLSearchParams({
			subject: subject,
			body: bodyLines.join('\n')
		});
		// If sender email exists, add as cc so you see who sent it
		if (email) {
			params.append('cc', email);
		}
		const mailto = `mailto:${toEmail}?${params.toString()}`;
		
		// Try opening the user's default email client
		window.location.href = mailto;
		
		// Provide visual confirmation and reset UI shortly
		if (formStatus) {
			formStatus.textContent = 'Mail app opened. If not, check popup blockers or copy the email shown.';
			formStatus.style.color = 'var(--accent-2)';
		}
		setTimeout(() => {
			if (submitButton) {
				submitButton.textContent = originalButtonText;
				submitButton.disabled = false;
			}
		}, 1500);
	});
}

// Dark mode toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeText = document.getElementById('theme-text');

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeButton(currentTheme);

if (themeToggle) {
	themeToggle.addEventListener('click', () => {
		const currentTheme = document.documentElement.getAttribute('data-theme');
		const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
		
		document.documentElement.setAttribute('data-theme', newTheme);
		localStorage.setItem('theme', newTheme);
		updateThemeButton(newTheme);
	});
}

function updateThemeButton(theme) {
	if (themeIcon && themeText) {
		if (theme === 'dark') {
			// Currently in dark mode, show option to switch to light
			themeIcon.textContent = '☀️';
			themeText.textContent = 'Light';
		} else {
			// Currently in light mode, show option to switch to dark
			themeIcon.textContent = '🌙';
			themeText.textContent = 'Dark';
		}
	}
}

// Scroll to top button
const scrollTopBtn = document.getElementById('scroll-top');

if (scrollTopBtn) {
	// Show/hide button based on scroll position
	window.addEventListener('scroll', () => {
		if (window.scrollY > 300) {
			scrollTopBtn.style.display = 'flex';
		} else {
			scrollTopBtn.style.display = 'none';
		}
	});

	// Scroll to top when clicked
	scrollTopBtn.addEventListener('click', () => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});
	});

	// Hover effect
	scrollTopBtn.addEventListener('mouseenter', () => {
		scrollTopBtn.style.transform = 'translateY(-4px)';
		scrollTopBtn.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
	});

	scrollTopBtn.addEventListener('mouseleave', () => {
		scrollTopBtn.style.transform = 'translateY(0)';
		scrollTopBtn.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
	});
}

// Active navigation tracking
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

function setActiveNav() {
	let currentSection = '';
	const scrollPos = window.scrollY + 150;
	const windowHeight = window.innerHeight;
	const documentHeight = document.documentElement.scrollHeight;
	
	// Check if we're at the bottom of the page
	if (window.scrollY + windowHeight >= documentHeight - 50) {
		// At bottom, highlight the last section (Contact)
		const lastSection = sections[sections.length - 1];
		if (lastSection) {
			currentSection = lastSection.getAttribute('id');
		}
	} else {
		// Find which section we're currently in
		sections.forEach(section => {
			const sectionTop = section.offsetTop - 100;
			const sectionBottom = sectionTop + section.offsetHeight;
			const sectionId = section.getAttribute('id');
			
			if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
				currentSection = sectionId;
			}
		});
	}
	
	// Update active class on nav links
	navLinks.forEach(link => {
		link.classList.remove('active');
		const href = link.getAttribute('href');
		if (href === `#${currentSection}`) {
			link.classList.add('active');
		}
	});
}

// Update active nav on scroll
window.addEventListener('scroll', setActiveNav, { passive: true });

// Update on resize for responsiveness
window.addEventListener('resize', setActiveNav, { passive: true });

// Set initial active state
setActiveNav();

// Certificate modal functions
function openCertificateModal(imageSrc) {
	const modal = document.getElementById('certificateModal');
	const modalImage = document.getElementById('certificateImage');
	modalImage.src = imageSrc;
	modal.style.display = 'flex';
	document.body.style.overflow = 'hidden';
}

function closeCertificateModal() {
	const modal = document.getElementById('certificateModal');
	modal.style.display = 'none';
	document.body.style.overflow = 'auto';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape') {
		closeCertificateModal();
	}
});
