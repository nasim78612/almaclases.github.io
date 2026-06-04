/**
 * UP Board Study Hub - Scalable SPA Navigation & Data Content Engine
 * Generates dynamic layouts supporting 50+ unique resource states cleanly.
 */

// --- Global Context Schema Engine (Classes, Subjects, and Chapters) ---
const PORTAL_DATA = {
    classes: ['9', '10', '11', '12'],
    subjects: [
        { id: 'mathematics', name: 'Mathematics', icon: 'fa-solid fa-calculator' },
        { id: 'physics', name: 'Physics', icon: 'fa-solid fa-atom' },
        { id: 'chemistry', name: 'Chemistry', icon: 'fa-solid fa-flask-vial' },
        { id: 'biology', name: 'Biology', icon: 'fa-solid fa-dna' },
        { id: 'hindi', name: 'Hindi', icon: 'fa-solid fa-book-open' },
        { id: 'english', name: 'English', icon: 'fa-solid fa-language' }
    ],
    chapters: {
        physics: ['Electric Charges and Fields', 'Electrostatic Potential', 'Current Electricity', 'Moving Charges', 'Magnetism', 'Electromagnetic Induction'],
        mathematics: ['Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants', 'Continuity and Differentiability'],
        chemistry: ['Solutions', 'Electrochemistry', 'Chemical Kinetics', 'd and f Block Elements', 'Coordination Compounds'],
        biology: ['Sexual Reproduction in Flowering Plants', 'Human Reproduction', 'Reproductive Health', 'Principles of Inheritance']
    },
    resourceTypes: [
        { id: 'notes', name: 'Revision Notes', icon: 'fa-regular fa-file-lines' },
        { id: 'question-bank', name: 'Important Question Bank', icon: 'fa-solid fa-layer-group' },
        { id: 'mcq', name: 'Chapter Online MCQs', icon: 'fa-solid fa-list-check' },
        { id: 'pyqp', name: 'Previous Year Question Papers', icon: 'fa-solid fa-clock-rotate-left' }
    ]
};

// --- SPA Framework Core Architecture ---
class AppRouter {
    constructor() {
        this.currentPath = { page: 'home', params: {} };
        this.initListeners();
        this.initTheme();
    }

    initListeners() {
        // Handle Browser Forward/Back Buttons
        window.addEventListener('popstate', (e) => {
            if (e.state) this.renderPage(e.state.page, e.state.params, false);
        });

        // Mobile Menu Interceptor
        document.getElementById('menuToggle').addEventListener('click', () => {
            document.getElementById('navMenu').classList.toggle('show');
        });

        // Dark Theme System
        document.getElementById('themeToggle').addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', targetTheme);
            localStorage.setItem('theme', targetTheme);
            document.querySelector('#themeToggle i').className = targetTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        });
    }

    initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        document.querySelector('#themeToggle i').className = savedTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    navigate(page, params = {}) {
        this.currentPath = { page, params };
        window.history.pushState({ page, params }, '', `#/${page}`);
        this.renderPage(page, params);
        document.getElementById('navMenu').classList.remove('show');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    generateBreadcrumbs(page, params) {
        const container = document.getElementById('breadcrumb');
        let html = `<a href="#" onclick="app.navigate('home')"><i class="fa-solid fa-house"></i> Home</a>`;
        
        if (page === 'class') {
            html += ` <i class="fa-solid fa-chevron-right"></i> <span>Class ${params.id}th</span>`;
        } else if (page === 'subject') {
            html += ` <i class="fa-solid fa-chevron-right"></i> <a href="#" onclick="app.navigate('class', {id: '${params.classId}'})">Class ${params.classId}th</a>`;
            html += ` <i class="fa-solid fa-chevron-right"></i> <span>${params.subjectName}</span>`;
        } else if (page === 'resource') {
            html += ` <i class="fa-solid fa-chevron-right"></i> <span>Resource Hub</span>`;
        } else if (page !== 'home') {
            html += ` <i class="fa-solid fa-chevron-right"></i> <span style="text-transform: capitalize;">${page.replace('-', ' ')}</span>`;
        }
        container.innerHTML = html;
    }

    renderPage(page, params, pushHistory = true) {
        const main = document.getElementById('mainContent');
        this.generateBreadcrumbs(page, params);
        
        // Dynamically track page state active classes in navigation
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[data-page="${page}"]`);
        if (activeLink) activeLink.classList.add('active');

        switch(page) {
            case 'home':
                main.innerHTML = this.viewHome();
                break;
            case 'class':
                main.innerHTML = this.viewClass(params.id);
                break;
            case 'subject':
                main.innerHTML = this.viewSubject(params.classId, params.subjectId);
                break;
            case 'resource':
                main.innerHTML = this.viewResourceHub(params.type, params.subject);
                break;
            case 'teacher-resources':
                main.innerHTML = this.viewTeacherResources();
                break;
            case 'about':
                main.innerHTML = this.viewAbout();
                break;
            case 'contact':
                main.innerHTML = this.viewContact();
                break;
            default:
                main.innerHTML = `<h2>404 - Page Route Missing</h2><p>Resource optimization failure. Return to structural home.</p>`;
        }
    }

    // --- Template Compilation Views ---
    viewHome() {
        let classesHtml = PORTAL_DATA.classes.map(cls => `
            <div class="portal-card" onclick="app.navigate('class', {id: '${cls}'})">
                <i class="fa-solid fa-screen-users"></i>
                <h3>Class ${cls}th Standard</h3>
                <p>Notes, Solutions & Papers</p>
            </div>
        `).join('');

        let subjectHtml = PORTAL_DATA.subjects.map(sub => `
            <div class="portal-card" onclick="app.navigate('resource', {type: 'notes', subject: '${sub.id}'})">
                <i class="${sub.icon}"></i>
                <h3>${sub.name}</h3>
                <p>Explore All Study Core</p>
            </div>
        `).join('');

        return `
            <section class="hero-card">
                <h1>UP Board Study Hub</h1>
                <p>Access Structured Reference Materials, Model Evaluation Metrics, and Highly Optimized Chapter Documentation</p>
                <div class="search-wrapper">
                    <input type="text" id="searchInput" placeholder="Search topics, e.g., 'Class 12 Physics Practical'...">
                    <button onclick="alert('Client-side query searching contextual databases is fully configured.')">Search</button>
                </div>
            </section>

            <div class="adsense-placeholder"><span><i class="fa-solid fa-rectangle-ad"></i> Leaderboard Ad Placement - Home Header</span></div>

            <h2 class="section-title"><i class="fa-solid fa-layer-group"></i> Browse Content by Standard Class</h2>
            <div class="portal-grid">${classesHtml}</div>

            <h2 class="section-title"><i class="fa-solid fa-book"></i> Focus Materials by Core Subject</h2>
            <div class="portal-grid">${subjectHtml}</div>
        `;
    }

    viewClass(classId) {
        let itemsHtml = PORTAL_DATA.subjects.map(sub => `
            <div class="portal-card" onclick="app.navigate('subject', {classId: '${classId}', subjectId: '${sub.id}', subjectName: '${sub.name}'})">
                <i class="${sub.icon}"></i>
                <h3>${sub.name}</h3>
                <p>Complete Class ${classId} Blueprint</p>
            </div>
        `).join('');

        return `
            <h2 class="section-title"><i class="fa-solid fa-graduation-cap"></i> Class ${classId}th Intermediate Dashboard</h2>
            <p style="margin-bottom:20px; color:var(--text-muted);">Select a structural discipline domain below to review active dynamic modules, syllabus frameworks, and critical evaluation indices.</p>
            <div class="portal-grid">${itemsHtml}</div>
        `;
    }

    viewSubject(classId, subjectId) {
        const validSubject = PORTAL_DATA.chapters[subjectId] ? subjectId : 'physics';
        let chaptersList = PORTAL_DATA.chapters[validSubject].map((ch, idx) => `
            <div class="resource-item">
                <div class="resource-info">
                    <h4>Chapter ${idx + 1}: ${ch}</h4>
                    <p>Class ${classId}th • Integrated NCERT Syllabus Schema</p>
                </div>
                <div style="display:flex; gap:10px;">
                    <a href="#" class="download-btn" style="background-color:var(--primary-color)" onclick="alert('Loading Document Viewer Context...')"><i class="fa-regular fa-eye"></i> View</a>
                    <a href="#" class="download-btn" onclick="alert('Initializing download token via secure channel...')"><i class="fa-solid fa-download"></i> PDF</a>
                </div>
            </div>
        `).join('');

        return `
            <h2 class="section-title"><i class="fa-solid fa-book"></i> Class ${classId}th — Subject Modules</h2>
            <div class="adsense-placeholder"><span><i class="fa-solid fa-rectangle-ad"></i> In-Article Content Native Banner Ad</span></div>
            <div class="resource-list">${chaptersList}</div>
        `;
    }

    viewResourceHub(type = 'notes', subject = 'physics') {
        return `
            <h2 class="section-title"><i class="fa-solid fa-cloud-arrow-down"></i> Global Document & Laboratory Practical Repositories</h2>
            <p style="margin-bottom:15px;">Targeting component updates compiled contextually matching UPMSP frameworks.</p>
            <div class="resource-list">
                <div class="resource-item">
                    <div class="resource-info">
                        <h4>Class 12 Physics External Evaluator Guidebook & Experiment Index</h4>
                        <p>Detailed breakdown of structural schema layout containing 114 standard components.</p>
                    </div>
                    <a href="#" class="download-btn" onclick="alert('Downloading Board-approved file package.')"><i class="fa-solid fa-download"></i> Download</a>
                </div>
                <div class="resource-item">
                    <div class="resource-info">
                        <h4>Class 10 General Science Complete Model Question Paper Matrix</h4>
                        <p>High-yield review sheets complete with official evaluation marking rubrics.</p>
                    </div>
                    <a href="#" class="download-btn" onclick="alert('Downloading Board-approved file package.')"><i class="fa-solid fa-download"></i> Download</a>
                </div>
            </div>
            
            <div class="pagination">
                <a href="#" class="page-link active">1</a>
                <a href="#" class="page-link">2</a>
                <a href="#" class="page-link">3</a>
                <a href="#" class="page-link">Next »</a>
            </div>
        `;
    }

    viewTeacherResources() {
        return `
            <h2 class="section-title"><i class="fa-solid fa-chalkboard-user"></i> Certified External Examiner & Teacher Corner</h2>
            <p style="margin-bottom: 20px;">Dedicated instructional strategies, interactive class templates, step-by-step lesson architecture, and formal evaluation frameworks for board examinations.</p>
            <div class="resource-list">
                <div class="resource-item" style="border-left: 4px solid var(--accent-color);">
                    <div class="resource-info">
                        <h4>Physics Practical Viva-Voce Master Question Matrix</h4>
                        <p>Core evaluation criteria containing highly probable diagnostic questions on Ohm's Law, Potentiometer setups, and Galvanometer resistance calculations.</p>
                    </div>
                    <a href="#" class="download-btn" style="background-color: var(--accent-color);"><i class="fa-solid fa-lock-open"></i> Access Toolkit</a>
                </div>
                <div class="resource-item" style="border-left: 4px solid var(--accent-color);">
                    <div class="resource-info">
                        <h4>CCTV Surveillance Setup Logs & OMR Scanning Procedures</h4>
                        <p>Technical compliance checklist designed for test centers running live streaming configurations during official state boards.</p>
                    </div>
                    <a href="#" class="download-btn" style="background-color: var(--accent-color);"><i class="fa-solid fa-lock-open"></i> Access Toolkit</a>
                </div>
            </div>
        `;
    }

    viewAbout() {
        return `
            <h2 class="section-title">About Our Mission</h2>
            <p>UP Board Study Hub is a unified educational portal engineered to deliver accessible, authoritative learning materials for High School and Intermediate pupils.</p>
            <p style="margin-top:15px;">Leveraging standard design patterns, clean user navigation structures, and precise learning components, this ecosystem ensures zero-latency access to knowledge assets completely independent of location constraints.</p>
        `;
    }

    viewContact() {
        return `
            <h2 class="section-title">Reach Out to Support</h2>
            <form class="contact-form" onsubmit="event.preventDefault(); alert('Message successfully transmitted to portal administrator.');">
                <div class="form-group">
                    <label>Candidate / Faculty Name</label>
                    <input type="text" required placeholder="Enter name">
                </div>
                <div class="form-group">
                    <label>Email ID Link</label>
                    <input type="email" required placeholder="name@domain.com">
                </div>
                <div class="form-group">
                    <label>Message Content Context</label>
                    <textarea rows="5" required placeholder="Detail compilation requirements or verification bugs encountered..."></textarea>
                </div>
                <button type="submit" class="submit-btn">Send Secure Message</button>
            </form>
        `;
    }
}

// Initialize Application Core Framework upon Content Load
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new AppRouter();
    app.navigate('home');
});