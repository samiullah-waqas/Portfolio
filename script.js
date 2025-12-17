document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // --- Custom Cursor Logic ---
    const cursor = document.querySelector('.cursor');
    const cursor2 = document.querySelector('.cursor2');

    document.addEventListener('mousemove', function (e) {
        cursor.style.cssText = cursor2.style.cssText = "left: " + e.clientX + "px; top: " + e.clientY + "px;";
    });

    // Add hover effect for links and buttons
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .stat-card, .timeline-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseover', () => {
            cursor2.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor2.classList.remove('cursor-hover');
        });
    });

    // --- 3D Tilt Effect ---
    const tiltElements = document.querySelectorAll('.project-card, .stat-card');

    tiltElements.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // Smooth Scrolling for Hash Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// --- Project Details Modal Logic ---
const projectData = {
    'boddle-game': {
        title: 'Boddle Learning Game',
        tags: ['Unity3D', 'C#', 'AWS', 'WebGL/Mobile'],
        description: 'An interactive 3D educational game for K-6 students that transforms learning into an adventure. I worked on implementing core gameplay mechanics, character customization systems, inventory management, and specialized visual effects. The game scales to millions of users and runs smoothly on both WebGL and Mobile platforms.',
        video: '<img src="assets/boddle-game.png" alt="Boddle Game" style="width:100%; height:100%; object-fit:cover;">',
        liveLink: '#',
        githubLink: '#'
    },
    'vr-cricket': {
        title: 'VR/AR Games',
        tags: ['Unity3D', 'VR (Oculus)', 'AR Foundation', 'Physics'],
        description: 'This portfolio entry represents a breadth of work in the XR space. From a deeply immersive VR cricket simulation with precise physics to mobile AR applications for education and training. Key highlights include implementing complex interaction systems, optimizing 3D assets for mobile VR chipsets, and creating intuitive user interfaces in spatial environments.',
        video: '<img src="assets/vr-ar-games.png" alt="VR/AR Games" style="width:100%; height:100%; object-fit:cover;">',
        liveLink: '#',
        githubLink: '#'
    },
    'puzzle-battle': {
        title: 'Puzzle Battle Multiplayer',
        tags: ['Unity3D', 'Multiplayer', 'Match-3', 'EdTech'],
        description: 'A strategic multiplayer match-3 battle game where solving math problems powers your attacks. This project features complex team-building meta-gameplay, real-time PvP battles, and AI-driven adventure modes. I focused on the multiplayer networking architecture and the match-3 logic systems.',
        video: '<img src="assets/puzzle-battle.png" alt="Puzzle Battle" style="width:100%; height:100%; object-fit:cover;">',
        liveLink: '#',
        githubLink: '#'
    },
    'racer-game': {
        title: 'Multiplayer Racing Game',
        tags: ['Unity3D', 'Multiplayer', 'Racing', 'Logic'],
        description: 'A high-octane multiplayer racing game designed to improve math fluency. Players compete in Grand Prix or Classroom races, where answering questions correctly boosts their speed. I handled the vehicle physics, network synchronization for smooth racing, and the garage customization system.',
        video: '<img src="assets/racer-game.png" alt="Racer Game" style="width:100%; height:100%; object-fit:cover;">',
        liveLink: '#',
        githubLink: '#'
    },
    'arcade-collection': {
        title: 'Arcade Game Collection',
        tags: ['Unity3D', 'Mini-Games', 'Arcade', 'Leaderboards'],
        description: 'A vibrant collection of mini-games including Boddle Blast, Hot Hoops, and Soccer Strike. These games are designed as fun rewards for students. I built the modular framework that allows new mini-games to be easily added and implemented the global leaderboard system to drive competition.',
        video: '<img src="assets/arcade-game.png" alt="Arcade Collection" style="width:100%; height:100%; object-fit:cover;">',
        liveLink: '#',
        githubLink: '#'
    },
    'automation-tools': {
        title: 'Automated Asset Management',
        tags: ['Unity Editor', 'Automation', 'Tools', 'DevOps'],
        description: 'A suite of custom Unity Editor tools developed to automate the asset ingestion pipeline. These tools validate assets, configure settings automatically, and manage build pipelines, significantly reducing manual work and errors for the content team.',
        video: '<img src="assets/automation-tools.png" alt="Automation Tools" style="width:100%; height:100%; object-fit:cover;">',
        liveLink: '#',
        githubLink: '#'
    }
};

const modal = document.getElementById('project-modal');
const modalClose = document.querySelector('.modal-close');
const modalTitle = document.getElementById('modal-title');
const modalTags = document.getElementById('modal-tags');
const modalDesc = document.getElementById('modal-description');
const modalVideo = document.getElementById('modal-video-container');
const modalLive = document.getElementById('modal-live-link');
const modalGithub = document.getElementById('modal-github-link');

function openModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;
    modalVideo.innerHTML = data.video;

    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
        const span = document.createElement('span');
        span.textContent = tag;
        modalTags.appendChild(span);
    });

    if (data.liveLink && data.liveLink !== '#') {
        modalLive.href = data.liveLink;
        modalLive.style.display = 'inline-flex';
    } else {
        modalLive.style.display = 'none';
    }

    if (data.githubLink && data.githubLink !== '#') {
        modalGithub.href = data.githubLink;
        modalGithub.style.display = 'inline-flex';
    } else {
        modalGithub.style.display = 'none';
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    modalVideo.innerHTML = '';
}

if (modal && modalClose) {
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function () {
        // Fallback or data attribute logic
    });
});
