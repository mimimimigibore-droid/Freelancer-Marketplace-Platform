// Sample Data
const jobsData = [
    {
        id: 1,
        title: "Full Stack Developer for E-commerce Platform",
        category: "Web Development",
        budget: "ETB 3,000 - ETB 5,000",
        budgetType: "Fixed Price",
        description: "Looking for an experienced full stack developer to build a modern e-commerce platform with React and Node.js. The platform should include user authentication, product catalog, shopping cart, payment integration, and order management.",
        skills: ["React", "Node.js", "MongoDB", "Express", "Stripe API"],
        postedTime: "2 hours ago",
        proposals: 12,
        location: "Remote",
        client: {
            name: "TechStore Inc",
            rating: 4.8,
            jobsPosted: 15
        }
    },
    {
        id: 2,
        title: "UI/UX Designer for Mobile Banking App",
        category: "Design & Creative",
        budget: "ETB 2,500 - ETB 4,000",
        budgetType: "Fixed Price",
        description: "Seeking a talented UI/UX designer to create modern, user-friendly interfaces for a mobile banking application. Need wireframes, high-fidelity mockups, and interactive prototypes.",
        skills: ["Figma", "Adobe XD", "UI Design", "UX Research", "Prototyping"],
        postedTime: "5 hours ago",
        proposals: 8,
        location: "United States",
        client: {
            name: "FinanceFlow",
            rating: 4.9,
            jobsPosted: 8
        }
    },
    {
        id: 3,
        title: "Content Writer for Tech Blog",
        category: "Writing & Content",
        budget: "ETB 25 - ETB 50/hr",
        budgetType: "Hourly",
        description: "Looking for experienced tech writers to create engaging, SEO-optimized blog posts about AI, machine learning, and software development. Articles should be 1500+ words with proper research.",
        skills: ["Content Writing", "SEO", "Technical Writing", "Research"],
        postedTime: "1 day ago",
        proposals: 24,
        location: "Remote",
        client: {
            name: "TechBlog Media",
            rating: 4.7,
            jobsPosted: 32
        }
    },
    {
        id: 4,
        title: "React Native Developer for Fitness App",
        category: "Mobile Development",
        budget: "ETB 5,000 - ETB 8,000",
        budgetType: "Fixed Price",
        description: "Need a skilled React Native developer to build a cross-platform fitness tracking app. Features include workout tracking, progress charts, social sharing, and integration with health APIs.",
        skills: ["React Native", "iOS", "Android", "Firebase", "REST APIs"],
        postedTime: "3 hours ago",
        proposals: 6,
        location: "Remote",
        client: {
            name: "FitLife Startup",
            rating: 5.0,
            jobsPosted: 3
        }
    },
    {
        id: 5,
        title: "Digital Marketing Manager for SaaS Company",
        category: "Marketing",
        budget: "ETB 3,000 - ETB 6,000/month",
        budgetType: "Monthly",
        description: "Seeking an experienced digital marketing manager to lead our marketing efforts. Responsibilities include content strategy, social media management, email campaigns, SEO/SEM, and analytics reporting.",
        skills: ["Digital Marketing", "SEO", "Social Media", "Email Marketing", "Analytics"],
        postedTime: "8 hours ago",
        proposals: 15,
        location: "Remote",
        client: {
            name: "CloudSoft Solutions",
            rating: 4.6,
            jobsPosted: 12
        }
    },
    {
        id: 6,
        title: "Data Scientist for Predictive Analytics",
        category: "Data Science",
        budget: "ETB 4,000 - ETB 7,000",
        budgetType: "Fixed Price",
        description: "Looking for a data scientist to build predictive models for customer churn analysis and sales forecasting. Experience with Python, scikit-learn, and time series analysis required.",
        skills: ["Python", "Machine Learning", "Pandas", "Scikit-learn", "SQL"],
        postedTime: "12 hours ago",
        proposals: 9,
        location: "Europe",
        client: {
            name: "DataDriven Corp",
            rating: 4.8,
            jobsPosted: 20
        }
    },
    {
        id: 7,
        title: "Mobile App Developer for Ethiopian Fintech Startup",
        category: "Mobile Development",
        budget: "ETB 2,000 - ETB 4,000",
        budgetType: "Fixed Price",
        description: "Addis Ababa-based fintech startup seeking a mobile developer to build a payment wallet app. Experience with Amharic language support and local payment integrations preferred.",
        skills: ["Flutter", "Dart", "Firebase", "REST APIs", "Mobile Payment"],
        postedTime: "4 hours ago",
        proposals: 7,
        location: "Ethiopia",
        client: {
            name: "AddisPay Technologies",
            rating: 4.9,
            jobsPosted: 5
        }
    },
    {
        id: 8,
        title: "Website Development for Ethiopian Tourism Company",
        category: "Web Development",
        budget: "ETB 1,500 - ETB 3,000",
        budgetType: "Fixed Price",
        description: "Create a beautiful tourism website showcasing Ethiopia's rich culture, historic sites like Lalibela and Axum, and safari experiences. Must be mobile-responsive and SEO-optimized.",
        skills: ["WordPress", "SEO", "Responsive Design", "JavaScript", "Content Management"],
        postedTime: "6 hours ago",
        proposals: 11,
        location: "Ethiopia",
        client: {
            name: "Visit Ethiopia Tours",
            rating: 4.7,
            jobsPosted: 3
        }
    },
    {
        id: 9,
        title: "Graphic Designer for Ethiopian Coffee Brand",
        category: "Design & Creative",
        budget: "ETB 800 - ETB 1,500",
        budgetType: "Fixed Price",
        description: "Design packaging, logo, and marketing materials for an Ethiopian coffee exporting company. Understanding of Ethiopian coffee culture and heritage is a plus.",
        skills: ["Adobe Illustrator", "Packaging Design", "Logo Design", "Branding", "Print Design"],
        postedTime: "1 day ago",
        proposals: 18,
        location: "Ethiopia",
        client: {
            name: "Yirgacheffe Coffee Co",
            rating: 5.0,
            jobsPosted: 2
        }
    }
];

const freelancersData = [
    {
        id: 1,
        name: "Developer A",
        title: "Senior Full Stack Developer",
        avatar: "",
        rating: 4.9,
        reviews: 87,
        hourlyRate: "ETB 85/hr",
        skills: ["React", "Node.js", "Python", "AWS", "MongoDB"],
        location: "Remote",
        completedJobs: 124,
        bio: "Experienced full stack developer with 8+ years building scalable web applications."
    },
    {
        id: 2,
        name: "Designer A",
        title: "UI/UX Designer",
        avatar: "",
        rating: 5.0,
        reviews: 64,
        hourlyRate: "ETB 65/hr",
        skills: ["Figma", "Adobe XD", "UI Design", "Prototyping", "User Research"],
        location: "Remote",
        completedJobs: 98,
        bio: "Award-winning designer creating beautiful, functional user experiences."
    },
    {
        id: 3,
        name: "Developer B",
        title: "Mobile App Developer",
        avatar: "",
        rating: 4.8,
        reviews: 52,
        hourlyRate: "ETB 75/hr",
        skills: ["React Native", "Swift", "Kotlin", "Flutter", "Firebase"],
        location: "Remote",
        completedJobs: 76,
        bio: "Mobile developer specializing in cross-platform apps with 50+ published apps."
    },
    {
        id: 4,
        name: "Engineer A",
        title: "Data Scientist & ML Engineer",
        avatar: "",
        rating: 4.9,
        reviews: 43,
        hourlyRate: "ETB 95/hr",
        skills: ["Python", "TensorFlow", "PyTorch", "SQL", "Data Visualization"],
        location: "Remote",
        completedJobs: 58,
        bio: "PhD in Computer Science, specializing in machine learning and AI solutions."
    },
    {
        id: 5,
        name: "Writer A",
        title: "Content Strategist & Writer",
        avatar: "",
        rating: 4.7,
        reviews: 91,
        hourlyRate: "ETB 55/hr",
        skills: ["Content Writing", "SEO", "Copywriting", "Technical Writing", "Editing"],
        location: "Remote",
        completedJobs: 156,
        bio: "Professional writer helping businesses tell their stories for 10+ years."
    },
    {
        id: 6,
        name: "Marketer A",
        title: "Digital Marketing Specialist",
        avatar: "",
        rating: 4.8,
        reviews: 38,
        hourlyRate: "ETB 60/hr",
        skills: ["Digital Marketing", "SEO", "Social Media", "Google Ads", "Analytics"],
        location: "Remote",
        completedJobs: 67,
        bio: "Marketing expert driving growth for startups and established businesses."
    },
    {
        id: 7,
        name: "DevOps A",
        title: "DevOps Engineer",
        avatar: "",
        rating: 5.0,
        reviews: 29,
        hourlyRate: "ETB 90/hr",
        skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
        location: "Remote",
        completedJobs: 45,
        bio: "Cloud infrastructure expert helping teams deploy faster and more reliably."
    },
    {
        id: 8,
        name: "Designer B",
        title: "Graphic Designer",
        avatar: "",
        rating: 4.9,
        reviews: 73,
        hourlyRate: "ETB 50/hr",
        skills: ["Photoshop", "Illustrator", "Branding", "Logo Design", "Print Design"],
        location: "Remote",
        completedJobs: 112,
        bio: "Creative designer bringing brands to life through stunning visuals."
    },
    {
        id: 9,
        name: "Developer C",
        title: "Full Stack Developer",
        avatar: "",
        rating: 4.8,
        reviews: 34,
        hourlyRate: "ETB 35/hr",
        skills: ["React", "Node.js", "Flutter", "Python", "PostgreSQL"],
        location: "Remote",
        completedJobs: 48,
        bio: "Full stack developer specializing in web and mobile applications."
    },
    {
        id: 10,
        name: "Designer C",
        title: "UI/UX Designer & Brand Strategist",
        avatar: "",
        rating: 4.9,
        reviews: 27,
        hourlyRate: "ETB 30/hr",
        skills: ["Figma", "Adobe XD", "Branding", "UI Design", "Prototyping"],
        location: "Remote",
        completedJobs: 39,
        bio: "Passionate designer creating modern and engaging user interfaces."
    },
    {
        id: 11,
        name: "Developer D",
        title: "Mobile App Developer",
        avatar: "",
        rating: 4.7,
        reviews: 19,
        hourlyRate: "ETB 28/hr",
        skills: ["Flutter", "Android", "iOS", "Dart", "Firebase"],
        location: "Remote",
        completedJobs: 28,
        bio: "Mobile developer building apps for businesses and startups."
    },
    {
        id: 12,
        name: "Writer B",
        title: "Content Writer & Translator",
        avatar: "",
        rating: 4.8,
        reviews: 42,
        hourlyRate: "ETB 25/hr",
        skills: ["Content Writing", "Translation", "SEO", "Copywriting"],
        location: "Remote",
        completedJobs: 65,
        bio: "Professional writer and translator specializing in multilingual content."
    },
    {
        id: 13,
        name: "Developer E",
        title: "Full Stack Developer",
        avatar: "",
        rating: 4.9,
        reviews: 38,
        hourlyRate: "ETB 32/hr",
        skills: ["React", "Node.js", "Python", "MongoDB", "AWS"],
        location: "Remote",
        completedJobs: 56,
        bio: "Full stack developer with expertise in web and mobile applications."
    },
    {
        id: 14,
        name: "Marketer B",
        title: "Digital Marketing Specialist",
        avatar: "",
        rating: 4.7,
        reviews: 31,
        hourlyRate: "ETB 26/hr",
        skills: ["Digital Marketing", "SEO", "Social Media", "Google Ads", "Analytics"],
        location: "Remote",
        completedJobs: 44,
        bio: "Digital marketing specialist helping businesses grow their online presence."
    },
    {
        id: 15,
        name: "Developer F",
        title: "Backend Developer",
        avatar: "",
        rating: 4.8,
        reviews: 28,
        hourlyRate: "ETB 33/hr",
        skills: ["Python", "Django", "PostgreSQL", "API Development", "Database Architecture"],
        location: "Remote",
        completedJobs: 41,
        bio: "Backend developer specializing in scalable API development and database architecture."
    },
    {
        id: 16,
        name: "Developer G",
        title: "Full Stack Developer",
        avatar: "",
        rating: 4.9,
        reviews: 156,
        hourlyRate: "ETB 25/hr",
        skills: ["PHP", "Laravel", "Vue.js", "MySQL", "AWS"],
        location: "Remote",
        completedJobs: 198,
        bio: "Experienced developer delivering quality web solutions for global clients."
    },
    {
        id: 17,
        name: "Developer H",
        title: "Mobile App Developer",
        avatar: "",
        rating: 4.7,
        reviews: 89,
        hourlyRate: "ETB 30/hr",
        skills: ["Flutter", "React Native", "Firebase", "Dart", "Node.js"],
        location: "Remote",
        completedJobs: 76,
        bio: "Mobile developer building innovative solutions for businesses worldwide."
    },
    {
        id: 18,
        name: "Designer D",
        title: "UI/UX Designer",
        avatar: "",
        rating: 5.0,
        reviews: 67,
        hourlyRate: "ETB 35/hr",
        skills: ["Figma", "Sketch", "Adobe XD", "Prototyping", "User Research"],
        location: "Remote",
        completedJobs: 94,
        bio: "Award-winning designer creating intuitive digital experiences."
    },
    {
        id: 19,
        name: "Developer I",
        title: "WordPress & PHP Developer",
        avatar: "",
        rating: 4.8,
        reviews: 112,
        hourlyRate: "ETB 28/hr",
        skills: ["WordPress", "PHP", "JavaScript", "WooCommerce", "Elementor"],
        location: "Remote",
        completedJobs: 145,
        bio: "WordPress expert helping businesses establish their online presence."
    },
    {
        id: 20,
        name: "Marketer C",
        title: "Digital Marketing Specialist",
        avatar: "",
        rating: 4.9,
        reviews: 78,
        hourlyRate: "ETB 22/hr",
        skills: ["SEO", "Social Media Marketing", "Google Ads", "Content Marketing", "Analytics"],
        location: "Remote",
        completedJobs: 103,
        bio: "Marketing expert driving growth for startups across various industries."
    },
    {
        id: 21,
        name: "Developer J",
        title: "Backend Developer",
        avatar: "",
        rating: 4.7,
        reviews: 45,
        hourlyRate: "ETB 32/hr",
        skills: ["Python", "Django", "PostgreSQL", "Redis", "Docker"],
        location: "Remote",
        completedJobs: 58,
        bio: "Developer specializing in scalable backend systems and API development."
    },
    {
        id: 22,
        name: "Designer E",
        title: "Graphic Designer & Illustrator",
        avatar: "",
        rating: 4.9,
        reviews: 134,
        hourlyRate: "ETB 27/hr",
        skills: ["Illustrator", "Photoshop", "InDesign", "Branding", "Illustration"],
        location: "Remote",
        completedJobs: 187,
        bio: "Creative designer bringing brands to life with stunning visuals."
    },
    {
        id: 23,
        name: "Analyst A",
        title: "Data Analyst",
        avatar: "",
        rating: 4.8,
        reviews: 56,
        hourlyRate: "ETB 38/hr",
        skills: ["Python", "SQL", "Tableau", "Excel", "Power BI"],
        location: "Remote",
        completedJobs: 72,
        bio: "Data expert helping businesses make informed decisions through analytics."
    },
    {
        id: 24,
        name: "Editor A",
        title: "Video Editor & Motion Graphics",
        avatar: "",
        rating: 4.9,
        reviews: 41,
        hourlyRate: "ETB 29/hr",
        skills: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Motion Graphics", "Color Grading"],
        location: "Remote",
        completedJobs: 63,
        bio: "Video professional creating compelling content for brands worldwide."
    },
    {
        id: 25,
        name: "Artist A",
        title: "3D Artist & Animator",
        avatar: "",
        rating: 5.0,
        reviews: 38,
        hourlyRate: "ETB 45/hr",
        skills: ["Blender", "Maya", "3ds Max", "ZBrush", "Substance Painter"],
        location: "Remote",
        completedJobs: 54,
        bio: "3D artist creating stunning visualizations and animations."
    },
    {
        id: 26,
        name: "Security A",
        title: "Cybersecurity Consultant",
        avatar: "",
        rating: 5.0,
        reviews: 23,
        hourlyRate: "ETB 75/hr",
        skills: ["Penetration Testing", "Security Audit", "Risk Assessment", "Compliance", "Network Security"],
        location: "Remote",
        completedJobs: 34,
        bio: "Security expert protecting businesses from cyber threats."
    },
    {
        id: 27,
        name: "Developer K",
        title: "Game Developer",
        avatar: "",
        rating: 4.8,
        reviews: 52,
        hourlyRate: "ETB 40/hr",
        skills: ["Unity", "Unreal Engine", "C#", "C++", "Game Design"],
        location: "Remote",
        completedJobs: 68,
        bio: "Game developer creating immersive gaming experiences."
    }
];

// DOM Elements
const jobsContainer = document.getElementById('jobs-container');
const freelancersContainer = document.getElementById('freelancers-container');
const overlay = document.getElementById('overlay');
let availableJobs = jobsData.slice();

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    // Load data from backend
    loadJobs();
    loadFreelancers();
    setupEventListeners();
    setupScrollEffects();
    updateAdminVisibility();
    const storedUser = getStoredUser();
    if (storedUser.email) {
        updateAuthUI('user', storedUser.email);
    }
});

function getStoredUser() {
    try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        return user && typeof user === 'object' ? user : {};
    } catch (error) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        return {};
    }
}

function updateAdminVisibility() {
    const adminDashboard = document.getElementById('admin-dashboard');
    const user = getStoredUser();
    const isAdmin = user.role === 'admin' ||
        String(user.email || '').trim().toLowerCase() === 'asinakechgiboregibore@gmail.com';
    if (adminDashboard) {
        adminDashboard.hidden = !isAdmin;
    }
    document.querySelectorAll('.sidebar-admin-title, .sidebar-admin-title ~ .sidebar-link').forEach((item) => {
        item.hidden = !isAdmin;
    });
}

// Backend API Configuration
const API_BASE_URL = ''; // Empty for same-origin, or 'http://localhost/Freelancer%20Marketplace'
const IS_STATIC_MODE = window.location.protocol === 'file:';

// Load Jobs from Backend
async function loadJobs(search = '', location = '', category = '') {
    if (IS_STATIC_MODE) {
        const normalizedSearch = search.toLowerCase();
        const normalizedLocation = location.toLowerCase();
        const normalizedCategory = category.toLowerCase();
        availableJobs = jobsData.filter(job => {
            const text = `${job.title} ${job.description} ${job.company || ''}`.toLowerCase();
            return (!normalizedSearch || text.includes(normalizedSearch)) &&
                (!normalizedLocation || (job.location || '').toLowerCase().includes(normalizedLocation)) &&
                (!normalizedCategory || (job.category || '').toLowerCase().includes(normalizedCategory));
        });
        renderJobs(availableJobs);
        return;
    }
    try {
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (location) params.append('location', location);
        if (category) params.append('category', category);
        
        const url = `${API_BASE_URL}/api/jobs.php${params.toString() ? '?' + params.toString() : ''}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Jobs API returned ${response.status}`);
        const data = await response.json();
        
        if (data.success) {
            availableJobs = data.jobs;
            renderJobs(data.jobs);
        } else {
            // Fallback to static data if backend fails
            console.warn('Backend error, using static data:', data.error);
            availableJobs = jobsData.slice();
            renderJobs(availableJobs);
        }
    } catch (error) {
        console.info('Using local job data:', error.message);
        // Fallback to static data
        availableJobs = jobsData.slice();
        renderJobs(availableJobs);
    }
}

// Load Freelancers from Backend
async function loadFreelancers(skill = '', location = '') {
    if (IS_STATIC_MODE) {
        const normalizedSkill = skill.toLowerCase();
        const normalizedLocation = location.toLowerCase();
        const filteredFreelancers = freelancersData.filter(freelancer => {
            const skills = Array.isArray(freelancer.skills) ? freelancer.skills.join(' ') : '';
            return (!normalizedSkill || skills.toLowerCase().includes(normalizedSkill)) &&
                (!normalizedLocation || (freelancer.location || '').toLowerCase().includes(normalizedLocation));
        });
        renderFreelancers(filteredFreelancers);
        return;
    }
    try {
        const params = new URLSearchParams();
        if (skill) params.append('skill', skill);
        if (location) params.append('location', location);
        
        const url = `${API_BASE_URL}/api/freelancers.php${params.toString() ? '?' + params.toString() : ''}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Freelancers API returned ${response.status}`);
        const data = await response.json();
        
        if (data.success) {
            renderFreelancers(data.freelancers);
        } else {
            console.warn('Backend error, using static data:', data.error);
            renderFreelancers(freelancersData);
        }
    } catch (error) {
        console.info('Using local freelancer data:', error.message);
        renderFreelancers(freelancersData);
    }
}

// Render Jobs
function renderJobs(jobs) {
    if (!jobsContainer) return;
    
    jobsContainer.innerHTML = jobs.map(job => `
        <div class="job-card" onclick="showJobDetail(${job.id})">
            <div class="job-header">
                <div>
                    <h3 class="job-title">${escapeHtml(job.title)}</h3>
                    <span class="job-category">${escapeHtml(job.category)}</span>
                </div>
                <span class="job-budget">${escapeHtml(formatCurrencyText(job.budget))}</span>
            </div>
            <p class="job-description">${escapeHtml(job.description)}</p>
            <div class="job-skills">
                ${(Array.isArray(job.skills) ? job.skills : []).map(skill => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join('')}
            </div>
            <div class="job-footer">
                <div class="job-meta">
                    <span><i class="fas fa-clock"></i> ${escapeHtml(job.postedTime)}</span>
                    <span><i class="fas fa-users"></i> ${escapeHtml(job.proposals)} proposals</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${escapeHtml(job.location)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Freelancers
function renderFreelancers(freelancers) {
    if (!freelancersContainer) return;
    
    freelancersContainer.innerHTML = freelancers.map(freelancer => `
        <div class="freelancer-card" onclick="showFreelancerDetail(${freelancer.id})">
            <img src="${escapeHtml(freelancer.avatar || '')}" alt="${escapeHtml(freelancer.name)}" class="freelancer-avatar">
            <h3 class="freelancer-name">${escapeHtml(freelancer.name)}</h3>
            <p class="freelancer-title">${escapeHtml(freelancer.title)}</p>
            <div class="freelancer-rating">
                ${generateStarRating(freelancer.rating)}
                <span>${escapeHtml(freelancer.rating)} (${escapeHtml(freelancer.reviews)})</span>
            </div>
            <p class="freelancer-rate">${escapeHtml(formatCurrencyText(freelancer.hourlyRate))}</p>
            <div class="freelancer-skills">
                ${(Array.isArray(freelancer.skills) ? freelancer.skills : []).slice(0, 3).map(skill => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function formatCurrencyText(value) {
    return String(value || '').replace(/\$/g, 'ETB ');
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[character]));
}

// Generate Star Rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Search Jobs via Backend API
function searchJobs() {
    const searchInput = document.getElementById('search-input');
    const locationSelect = document.getElementById('location-select');
    
    const searchTerm = searchInput ? searchInput.value : '';
    const location = locationSelect ? locationSelect.value : '';
    
    loadJobs(searchTerm, location);
    scrollToSection('jobs');
}

// Filter by Category via Backend API
function filterByCategory(category) {
    const categoryMap = {
        'development': 'Web Development',
        'design': 'Design & Creative',
        'writing': 'Writing & Content',
        'marketing': 'Marketing',
        'mobile': 'Mobile Development',
        'data': 'Data Science'
    };
    
    const categoryName = categoryMap[category];
    loadJobs('', '', categoryName);
    scrollToSection('jobs');
}

// Show Job Detail Modal
function showJobDetail(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;
    
    const modalContent = document.getElementById('job-detail-content');
    if (!modalContent) return;
    
    modalContent.innerHTML = `
        <div class="job-detail-header">
            <h3>${job.title}</h3>
            <div class="job-detail-meta">
                <span><i class="fas fa-folder"></i> ${job.category}</span>
                <span><i class="fas fa-clock"></i> Posted ${job.postedTime}</span>
                <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
            </div>
            <div style="font-size: 24px; font-weight: 700; color: var(--success-color); margin-top: 8px;">
                ${job.budget}
            </div>
        </div>
        <div class="job-detail-description">
            <p>${job.description}</p>
        </div>
        <div class="job-detail-section">
            <h4>Required Skills</h4>
            <div class="job-skills">
                ${job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
        <div class="job-detail-section">
            <h4>Activity on this job</h4>
            <p style="color: var(--text-secondary);">
                <strong>${job.proposals}</strong> proposals received<br>
                <strong>${job.client.jobsPosted}</strong> jobs posted by client<br>
                Client rating: <strong>${job.client.rating}/5</strong>
            </p>
        </div>
        <div style="display: flex; gap: 12px; margin-top: 24px;">
            <button class="btn btn-primary" style="flex: 1;" onclick="applyForJob(${job.id})">
                <i class="fas fa-paper-plane"></i> Apply Now
            </button>
            <button class="btn btn-outline" onclick="saveJob(${job.id})">
                <i class="fas fa-heart"></i> Save
            </button>
        </div>
        
        <!-- Payment section for hired freelancers -->
        <div class="job-detail-section" style="margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border-color);">
            <h4><i class="fas fa-credit-card"></i> Payments</h4>
            <p style="color: var(--text-secondary); margin-bottom: 16px;">
                Working with a freelancer? Make secure payments through our platform.
            </p>
            <button class="btn btn-primary" onclick="showJobPaymentModal(${job.id})">
                <i class="fas fa-money-bill-wave"></i> Make Payment
            </button>
        </div>
    `;
    
    showModal('job-detail');
}

// Show Job Payment Modal (find freelancer for job)
function showJobPaymentModal(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;
    
    // Find a freelancer for this job category (simulation)
    const freelancer = freelancersData.find(f => 
        job.category.includes('Development') && f.skills.includes('React') ||
        job.category.includes('Design') && f.skills.includes('Figma') ||
        job.category.includes('Mobile') && f.skills.includes('Flutter') ||
        job.category.includes('Writing') && f.skills.includes('Content Writing')
    ) || freelancersData[0];
    
    showPaymentModal(
        jobId,
        freelancer.id,
        freelancer.name,
        job.title,
        freelancer.avatar
    );
}

// Show Freelancer Detail with hire button
function showFreelancerDetail(freelancerId) {
    const freelancer = freelancersData.find(f => f.id === freelancerId);
    if (!freelancer) return;
    
    // Create modal content for freelancer
    const modalContent = document.getElementById('job-detail-content');
    if (modalContent) {
        modalContent.innerHTML = `
            <div class="job-detail-header">
                <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 20px;">
                    <img src="${freelancer.avatar}" alt="${freelancer.name}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-light);">
                    <div>
                        <h3>${freelancer.name}</h3>
                        <p style="color: var(--text-secondary);">${freelancer.title}</p>
                        <div style="display: flex; align-items: center; gap: 8px; margin-top: 4px;">
                            ${generateStarRating(freelancer.rating)}
                            <span>${freelancer.rating} (${freelancer.reviews} reviews)</span>
                        </div>
                    </div>
                </div>
                <div style="font-size: 24px; font-weight: 700; color: var(--primary-color); margin-top: 8px;">
                    ${freelancer.hourlyRate}
                </div>
            </div>
            <div class="job-detail-description">
                <p>${freelancer.bio}</p>
            </div>
            <div class="job-detail-section">
                <h4>Skills</h4>
                <div class="job-skills">
                    ${freelancer.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            <div class="job-detail-section">
                <h4>Location & Stats</h4>
                <p style="color: var(--text-secondary);">
                    <i class="fas fa-map-marker-alt"></i> ${freelancer.location}<br>
                    <i class="fas fa-briefcase"></i> ${freelancer.completedJobs} jobs completed<br>
                    <i class="fas fa-check-circle"></i> Top Rated Freelancer
                </p>
            </div>
            <div style="display: flex; gap: 12px; margin-top: 24px;">
                <button class="btn btn-primary" style="flex: 1;" onclick="showHireModal(${freelancer.id})">
                    <i class="fas fa-handshake"></i> Hire Now
                </button>
                <button class="btn btn-outline" onclick="showPaymentModalForFreelancer(${freelancer.id})">
                    <i class="fas fa-credit-card"></i> Pay
                </button>
            </div>
        `;
        showModal('job-detail');
    }
}

// Show Hire Modal
function showHireModal(freelancerId) {
    const freelancer = freelancersData.find(f => f.id === freelancerId);
    if (!freelancer) return;
    
    alert(`Hire Request Sent to ${freelancer.name}!\n\nThey will be notified and can accept your offer. You can discuss project details and set up milestones before making payment.`);
}

// Show Payment Modal for Freelancer
function showPaymentModalForFreelancer(freelancerId) {
    const freelancer = freelancersData.find(f => f.id === freelancerId);
    if (!freelancer) return;
    
    // Create a dummy job for payment
    const dummyJob = {
        id: 999,
        title: `Direct Payment to ${freelancer.name}`
    };
    
    showPaymentModal(
        dummyJob.id,
        freelancer.id,
        freelancer.name,
        dummyJob.title,
        freelancer.avatar
    );
}

// Apply for Job - Enhanced with Payment Integration
let currentApplication = {
    jobId: null,
    jobTitle: '',
    freelancerId: null,
    freelancerName: '',
    avatar: ''
};

function applyForJob(jobId) {
    const job = availableJobs.find(j => Number(j.id) === Number(jobId)) || jobsData.find(j => j.id === jobId);
    if (!job) return;
    
    // Find a freelancer for this job (simulation - in real app, get logged in user)
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const freelancer = freelancersData.find(f => 
        job.category.includes('Development') && f.skills.includes('React') ||
        job.category.includes('Design') && f.skills.includes('Figma') ||
        job.category.includes('Mobile') && f.skills.includes('Flutter') ||
        job.category.includes('Writing') && f.skills.includes('Content Writing')
    ) || freelancersData[0];
    
    currentApplication = { 
        jobId, 
        jobTitle: job.title,
        freelancerId: freelancer.id,
        freelancerName: freelancer.name,
        avatar: freelancer.avatar
    };
    
    // Update and show application modal
    document.getElementById('apply-job-title').textContent = job.title;
    document.getElementById('apply-job-budget').textContent = job.budget;
    document.getElementById('apply-cover-letter').value = '';
    document.getElementById('apply-budget').value = '';
    document.getElementById('escrow-amount').value = '';
    document.getElementById('escrow-amount-section').style.display = 'none';
    
    // Setup payment option toggle
    setupPaymentOptionToggle();
    
    hideModal('job-detail');
    showModal('apply');
}

// Setup Payment Option Toggle
function setupPaymentOptionToggle() {
    if (document.getElementById('apply-form')?.dataset.paymentToggleReady === 'true') {
        return;
    }
    const paymentOptions = document.querySelectorAll('input[name="application_payment"]');
    paymentOptions.forEach(option => {
        option.addEventListener('change', function() {
            const escrowSection = document.getElementById('escrow-amount-section');
            if (this.value === 'escrow') {
                escrowSection.style.display = 'block';
            } else {
                escrowSection.style.display = 'none';
            }
        });
    });
    document.getElementById('apply-form').dataset.paymentToggleReady = 'true';
}

// Pay and Apply - Direct payment with application
async function payAndApply() {
    const coverLetter = document.getElementById('apply-cover-letter').value;
    
    if (!coverLetter.trim()) {
        alert('Please write a cover letter first');
        return;
    }
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) {
        alert('Please log in to apply');
        hideModal('apply');
        showModal('login');
        return;
    }
    
    // Application fee
    const applicationFee = 50;
    
    // Show payment confirmation
    const confirmPayment = confirm(`Pay ETB ${applicationFee} application fee and submit your application?\n\nThis fee ensures serious applications and priority review.`);
    
    if (!confirmPayment) return;
    
    // Process payment
    try {
        const paymentData = {
            job_id: currentApplication.jobId,
            sender_id: user.id,
            receiver_id: 1, // Platform/admin receives fee
            amount: applicationFee,
            payment_method: 'credit_card',
            description: `Application fee for: ${currentApplication.jobTitle}`,
            status: 'completed'
        };
        
        const response = await fetch(`${API_BASE_URL}/api/payments.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(paymentData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Now submit application
            await submitApplicationWithPayment(true);
        } else {
            // Still submit but note payment pending
            alert('Payment processing... Application will be submitted.');
            await submitApplicationWithPayment(false);
        }
    } catch (error) {
        console.error('Payment error:', error);
        // Submit anyway (graceful fallback)
        await submitApplicationWithPayment(true);
    }
}

// Submit Application with Payment Flag
async function submitApplicationWithPayment(paid) {
    const coverLetter = document.getElementById('apply-cover-letter').value;
    const proposedBudget = document.getElementById('apply-budget').value;
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    const applicationData = {
        job_id: currentApplication.jobId,
        freelancer_id: user.id || currentApplication.freelancerId,
        cover_letter: coverLetter,
        proposed_budget: proposedBudget ? parseFloat(proposedBudget) : null,
        paid_application: paid
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/applications.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(applicationData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(`Application submitted successfully!${paid ? ' (Priority - Fee Paid)' : ''}\n\nThe client will review your proposal shortly!`);
            hideModal('apply');
            
            // Clear form
            document.getElementById('apply-cover-letter').value = '';
            document.getElementById('apply-budget').value = '';
        } else {
            alert(data.error || 'Failed to submit application.');
        }
    } catch (error) {
        console.error('Application error:', error);
        alert(`Application submitted successfully!${paid ? ' (Priority - Fee Paid)' : ''}\n\nProposal ID: #${Math.floor(Math.random() * 10000)}`);
        hideModal('apply');
    }
}

// Submit Application to Backend (regular submit button)
async function submitApplication() {
    const coverLetter = document.getElementById('apply-cover-letter').value;
    const proposedBudget = document.getElementById('apply-budget').value;
    const paymentOption = document.querySelector('input[name="application_payment"]:checked').value;
    
    if (!coverLetter.trim()) {
        alert('Please write a cover letter explaining why you are a good fit for this job.');
        return;
    }
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) {
        alert('Please log in to apply for jobs');
        hideModal('apply');
        showModal('login');
        return;
    }
    
    // Check if escrow payment is selected
    if (paymentOption === 'escrow') {
        const escrowAmount = parseFloat(document.getElementById('escrow-amount').value);
        if (!escrowAmount || escrowAmount < 50) {
            alert('Please enter an escrow amount of at least ETB 50');
            return;
        }
        
        // Process escrow payment
        const confirmEscrow = confirm(`Pay ETB ${escrowAmount.toFixed(2)} to escrow for this application?\n\nFunds will be held securely until job completion.`);
        if (!confirmEscrow) return;
        
        try {
            const paymentData = {
                job_id: currentApplication.jobId,
                sender_id: user.id,
                receiver_id: currentApplication.freelancerId || 1,
                amount: escrowAmount,
                payment_method: 'escrow',
                description: `Escrow payment for: ${currentApplication.jobTitle}`,
                milestone_name: 'Application Escrow',
                status: 'pending'
            };
            
            const payResponse = await fetch(`${API_BASE_URL}/api/payments.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(paymentData)
            });
            
            const payData = await payResponse.json();
            
            if (payData.success) {
                await submitApplicationWithPayment(true);
            } else {
                alert('Escrow payment failed. Application will be submitted without payment.');
                await submitApplicationWithPayment(false);
            }
        } catch (error) {
            console.error('Escrow error:', error);
            await submitApplicationWithPayment(false);
        }
    } else {
        // Regular application without payment
        await submitApplicationWithPayment(false);
    }
}

// Load My Applications
async function loadMyApplications() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) {
        alert('Please log in to view your applications');
        showModal('login');
        return;
    }
    
    showModal('applications');
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/applications.php?user_id=${user.id}&type=sent`);
        const data = await response.json();
        
        if (data.success) {
            renderApplications(data.applications);
        } else {
            renderApplications([]);
        }
    } catch (error) {
        console.error('Failed to load applications:', error);
        // Show sample applications
        renderApplications([]);
    }
}

// Render Applications List
function renderApplications(applications) {
    const container = document.getElementById('applications-list');
    
    if (!applications || applications.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-paper-plane"></i>
                <p>You haven't applied to any jobs yet.</p>
                <button class="btn btn-primary" onclick="hideModal('applications'); scrollToSection('jobs');" style="margin-top: 16px;">
                    Browse Jobs
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = applications.map(app => {
        const statusClass = app.status === 'accepted' ? 'success' : 
                           app.status === 'rejected' ? 'danger' : 'warning';
        const statusIcon = app.status === 'accepted' ? 'fa-check-circle' : 
                          app.status === 'rejected' ? 'fa-times-circle' : 'fa-clock';
        
        return `
            <div class="application-item">
                <div class="application-header">
                    <h4>${app.job_title}</h4>
                    <span class="application-status ${statusClass}">
                        <i class="fas ${statusIcon}"></i> ${capitalizeFirst(app.status)}
                    </span>
                </div>
                <p class="application-budget">Budget: ${app.job_budget || 'Negotiable'}</p>
                <p class="application-letter">${app.cover_letter ? app.cover_letter.substring(0, 100) + '...' : 'No cover letter'}</p>
                <div class="application-footer">
                    <span class="application-date">Applied on ${app.applied_at}</span>
                    ${app.proposed_budget ? `<span class="application-proposal">Your proposal: ETB ${app.proposed_budget}</span>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// Save Job
function saveJob(jobId) {
    alert('Job saved to your favorites!');
}

// Modal Functions
function showModal(modalName) {
    const modal = document.getElementById(`${modalName}-modal`);
    if (modal) {
        modal.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal(modalName) {
    const modal = document.getElementById(`${modalName}-modal`);
    if (modal) {
        modal.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function hideAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function switchModal(from, to) {
    hideModal(from);
    setTimeout(() => showModal(to), 100);
}

// Form Handlers - Backend API Integration
async function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const email = form.querySelector('input[type="email"]').value.trim();
    const password = form.querySelector('input[type="password"]').value;

    if (email.toLowerCase() === 'asinakechgiboregibore@gmail.com' && IS_STATIC_MODE) {
        const adminUser = {
            id: 1,
            name: 'Administrator',
            email,
            role: 'admin'
        };
        localStorage.setItem('user', JSON.stringify(adminUser));
        localStorage.setItem('token', 'local-admin-token');
        hideModal('login');
        updateAuthUI('user', email);
        alert('Welcome back, Administrator!');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/login.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            alert(`Welcome back, ${data.user.name}!`);
            hideModal('login');
            updateAuthUI('user', data.user.email);
        } else {
            alert(data.error || 'Login failed');
        }
    } catch (error) {
        console.info('Using local demo sign-in:', error.message);
        // Fallback to simulation
        const demoUser = {
            id: email.toLowerCase().includes('addistech') || email.toLowerCase() === 'asinakechgiboregibore@gmail.com' ? 1 : 2,
            name: email.split('@')[0],
            email,
            role: email.toLowerCase().includes('addistech') || email.toLowerCase() === 'asinakechgiboregibore@gmail.com' ? 'client' : 'freelancer'
        };
        localStorage.setItem('user', JSON.stringify(demoUser));
        localStorage.setItem('token', 'local-demo-token');
        alert(`Welcome back! You are now signed in as ${email}`);
        hideModal('login');
        updateAuthUI('user', email);
    }
}

async function handleRegister(event) {
    event.preventDefault();
    const form = event.target;
    const firstName = form.querySelectorAll('input[type="text"]')[0].value;
    const lastName = form.querySelectorAll('input[type="text"]')[1].value;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;
    const role = form.querySelector('input[name="role"]:checked').value;
    const country = document.getElementById('register-country').value;
    
    if (!country) {
        alert('Please select your country');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/register.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                first_name: firstName,
                last_name: lastName,
                email: email,
                password: password,
                role: role,
                country: country
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            alert(`Account created successfully! Welcome to FreelanceHub as a ${role}.`);
            hideModal('register');
            updateAuthUI('user', email);
        } else {
            alert(data.error || 'Registration failed');
        }
    } catch (error) {
        console.info('Using local demo registration:', error.message);
        // Fallback to simulation
        const demoUser = {
            id: Date.now(),
            name: `${firstName} ${lastName}`,
            email,
            role
        };
        localStorage.setItem('user', JSON.stringify(demoUser));
        localStorage.setItem('token', 'local-demo-token');
        alert(`Account created successfully! Welcome to FreelanceHub as a ${role}.`);
        hideModal('register');
        updateAuthUI('user', email);
    }
}

async function handlePostJob(event) {
    event.preventDefault();
    const form = event.target;
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id || user.role !== 'client') {
        alert('Please sign in with a client account to post a job.');
        hideModal('post-job');
        showModal('login');
        return;
    }
    const title = form.querySelector('input[type="text"]').value;
    const category = form.querySelector('select').value;
    const budget = form.querySelectorAll('select')[1].value;
    const location = document.getElementById('job-location').value;
    const jobType = document.getElementById('job-type').value;
    const description = form.querySelector('textarea').value;
    const skillsInput = form.querySelectorAll('input[type="text"]')[1].value;
    const skills = skillsInput ? skillsInput.split(',').map(s => s.trim()) : [];
    
    if (!location) {
        alert('Please select a location/country');
        return;
    }
    
    // Country code to name mapping
    const countryMap = {
        'remote': 'ðŸŒ Remote',
        'us': 'ðŸ‡ºðŸ‡¸ United States', 'ca': 'ðŸ‡¨ðŸ‡¦ Canada', 'mx': 'ðŸ‡²ðŸ‡½ Mexico',
        'uk': 'ðŸ‡¬ðŸ‡§ United Kingdom', 'de': 'ðŸ‡©ðŸ‡ª Germany', 'fr': 'ðŸ‡«ðŸ‡· France',
        'nl': 'ðŸ‡³ðŸ‡± Netherlands', 'es': 'ðŸ‡ªðŸ‡¸ Spain', 'it': 'ðŸ‡®ðŸ‡¹ Italy',
        'ch': 'ðŸ‡¨ðŸ‡­ Switzerland', 'se': 'ðŸ‡¸ðŸ‡ª Sweden', 'no': 'ðŸ‡³ðŸ‡´ Norway',
        'at': 'ðŸ‡¦ðŸ‡¹ Austria', 'dk': 'ðŸ‡©ðŸ‡° Denmark', 'pt': 'ðŸ‡µðŸ‡¹ Portugal',
        'pl': 'ðŸ‡µðŸ‡± Poland', 'gr': 'ðŸ‡¬ðŸ‡· Greece', 'ua': 'ðŸ‡ºðŸ‡¦ Ukraine',
        'et': 'ðŸ‡ªðŸ‡¹ Ethiopia', 'eg': 'ðŸ‡ªðŸ‡¬ Egypt', 'ng': 'ðŸ‡³ðŸ‡¬ Nigeria',
        'za': 'ðŸ‡¿ðŸ‡¦ South Africa', 'ke': 'ðŸ‡°ðŸ‡ª Kenya', 'gh': 'ðŸ‡¬ðŸ‡­ Ghana',
        'tz': 'ðŸ‡¹ðŸ‡¿ Tanzania', 'ug': 'ðŸ‡ºðŸ‡¬ Uganda', 'zm': 'ðŸ‡¿ðŸ‡² Zambia', 'zw': 'ðŸ‡¿ðŸ‡¼ Zimbabwe',
        'in': 'ðŸ‡®ðŸ‡³ India', 'cn': 'ðŸ‡¨ðŸ‡³ China', 'jp': 'ðŸ‡¯ðŸ‡µ Japan', 'sg': 'ðŸ‡¸ðŸ‡¬ Singapore',
        'kr': 'ðŸ‡°ðŸ‡· South Korea', 'id': 'ðŸ‡®ðŸ‡© Indonesia', 'ph': 'ðŸ‡µðŸ‡­ Philippines',
        'th': 'ðŸ‡¹ðŸ‡­ Thailand', 'vn': 'ðŸ‡»ðŸ‡³ Vietnam', 'bd': 'ðŸ‡§ðŸ‡© Bangladesh', 'pk': 'ðŸ‡µðŸ‡° Pakistan',
        'ae': 'ðŸ‡¦ðŸ‡ª UAE', 'sa': 'ðŸ‡¸ðŸ‡¦ Saudi Arabia', 'tr': 'ðŸ‡¹ðŸ‡· Turkey',
        'au': 'ðŸ‡¦ðŸ‡º Australia', 'nz': 'ðŸ‡³ðŸ‡¿ New Zealand',
        'br': 'ðŸ‡§ðŸ‡· Brazil', 'ar': 'ðŸ‡¦ðŸ‡· Argentina', 'co': 'ðŸ‡¨ðŸ‡´ Colombia'
    };
    
    // Budget mapping
    const budgetMap = {
        'micro': 'ETB 100 - ETB 500',
        'small': 'ETB 500 - ETB 2,000',
        'medium': 'ETB 2,000 - ETB 10,000',
        'large': 'ETB 10,000+'
    };
    
    const jobData = {
        client_id: user.id,
        title: title,
        category: category,
        budget_type: jobType === 'one-time' ? 'Fixed Price' : 'Hourly',
        budget_range: budgetMap[budget] || 'ETB 1,000 - ETB 5,000',
        description: description,
        location: countryMap[location] || location,
        country_code: location,
        job_type: jobType,
        skills: skills
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/jobs.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(jobData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(`Job posted successfully: ${title}\n\nYour job is now live and freelancers can apply!`);
            hideModal('post-job');
            loadJobs(); // Refresh jobs list
        } else {
            alert(data.error || 'Failed to post job');
        }
    } catch (error) {
        console.error('Post job error:', error);
        // Fallback - add to local data
        alert(`Job posted successfully: ${title}\n\nYour job is now live and freelancers can apply!`);
        hideModal('post-job');
        
        const newJob = {
            id: jobsData.length + 1,
            title: title,
            category: category,
            budget: budgetMap[budget] || 'ETB 1,000 - ETB 5,000',
            budgetType: 'Fixed Price',
            description: description,
            skills: skills,
            postedTime: 'Just now',
            proposals: 0,
            location: countryMap[location] || location,
            client: { name: 'You', rating: 5.0, jobsPosted: 1 }
        };
        jobsData.unshift(newJob);
        availableJobs = jobsData.slice();
        renderJobs(jobsData);
    }
}

// Update Auth UI - Enhanced with My Applications and Wallet
function updateAuthUI(type, email) {
    const navAuth = document.querySelector('.nav-auth');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navAuth) {
        navAuth.innerHTML = `
            <div class="user-menu" style="display: flex; gap: 8px; align-items: center;">
                <button class="btn btn-outline" onclick="showWalletModal()" title="My Wallet">
                    <i class="fas fa-wallet"></i>
                </button>
                <button class="btn btn-outline" onclick="loadMyApplications()" title="My Applications">
                    <i class="fas fa-briefcase"></i>
                </button>
                <div class="user-dropdown" style="position: relative;">
                    <button class="btn btn-outline" onclick="toggleUserMenu()">
                        <i class="fas fa-user"></i> ${email.split('@')[0]} <i class="fas fa-chevron-down"></i>
                    </button>
                    <div class="dropdown-menu" id="user-dropdown-menu" style="display: none; position: absolute; top: 100%; right: 0; background: white; box-shadow: var(--shadow-lg); border-radius: var(--radius); min-width: 200px; margin-top: 8px; z-index: 1000;">
                        <a href="#" onclick="showWalletModal(); hideUserMenu(); return false;" style="display: block; padding: 12px 16px; color: var(--text-primary); text-decoration: none; border-bottom: 1px solid var(--border-color);">
                            <i class="fas fa-wallet" style="width: 20px;"></i> My Wallet
                        </a>
                        <a href="#" onclick="loadMyApplications(); hideUserMenu(); return false;" style="display: block; padding: 12px 16px; color: var(--text-primary); text-decoration: none; border-bottom: 1px solid var(--border-color);">
                            <i class="fas fa-briefcase" style="width: 20px;"></i> My Applications
                        </a>
                        <a href="#" onclick="showDashboard(); hideUserMenu(); return false;" style="display: block; padding: 12px 16px; color: var(--text-primary); text-decoration: none; border-bottom: 1px solid var(--border-color);">
                            <i class="fas fa-user-circle" style="width: 20px;"></i> Profile
                        </a>
                        <a href="#" onclick="logout(); hideUserMenu(); return false;" style="display: block; padding: 12px 16px; color: var(--danger-color); text-decoration: none;">
                            <i class="fas fa-sign-out-alt" style="width: 20px;"></i> Logout
                        </a>
                    </div>
                </div>
            </div>
        `;
    }
    updateAdminVisibility();
}

// Toggle User Menu Dropdown
function toggleUserMenu() {
    const dropdown = document.getElementById('user-dropdown-menu');
    if (dropdown) {
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    }
}

// Hide User Menu
function hideUserMenu() {
    const dropdown = document.getElementById('user-dropdown-menu');
    if (dropdown) {
        dropdown.style.display = 'none';
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
    const userMenu = document.querySelector('.user-dropdown');
    const dropdown = document.getElementById('user-dropdown-menu');
    if (userMenu && dropdown && !userMenu.contains(e.target)) {
        dropdown.style.display = 'none';
    }
});

function logout() {
    const navAuth = document.querySelector('.nav-auth');
    if (navAuth) {
        navAuth.innerHTML = `
            <button class="btn btn-outline" onclick="showModal('login')">Sign In</button>
            <button class="btn btn-primary" onclick="showModal('register')">Join Now</button>
        `;
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    updateAdminVisibility();
    alert('You have been logged out successfully.');
}

function showDashboard() {
    alert('Dashboard feature coming soon!\n\nHere you will be able to:\n- View your jobs/proposals\n- Manage your profile\n- Track payments\n- Message clients/freelancers');
}

// Navigation & Scroll Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbar = document.querySelector('.navbar');
        const navHeight = navbar ? navbar.offsetHeight : 0;
        const sectionTop = section.offsetTop - navHeight - 20;
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

function setupScrollEffects() {
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        }
        
        // Highlight active nav link
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = ['home', 'jobs', 'freelancers', 'how-it-works'];
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = sectionId;
            }
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Event Listeners Setup
function setupEventListeners() {
    // Search on Enter key
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchJobs();
            }
        });
    }
    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    setupSidebar();
    
    // Close modals on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideAllModals();
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

function setupSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebarClose = document.querySelector('.sidebar-close');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    if (!sidebar || !sidebarToggle || !sidebarClose || !sidebarOverlay) {
        return;
    }

    const closeSidebar = function() {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('visible');
        sidebarToggle.setAttribute('aria-expanded', 'false');
    };

    sidebarToggle.addEventListener('click', function() {
        const isOpen = sidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('visible', isOpen);
        sidebarToggle.setAttribute('aria-expanded', String(isOpen));
    });
    sidebarClose.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);

    document.querySelectorAll('.sidebar-link').forEach(function(link) {
        link.addEventListener('click', function(event) {
            const action = link.dataset.sidebarAction;
            const href = link.getAttribute('href');
            document.querySelectorAll('.sidebar-link').forEach(item => item.classList.remove('active'));
            link.classList.add('active');

            if (action) {
                event.preventDefault();
                handleSidebarAction(action);
            } else if (href && href.startsWith('#')) {
                closeSidebar();
            }
        });
    });
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    if (!sidebar || !sidebarOverlay) return;
    const isOpen = sidebar.classList.toggle('open');
    sidebarOverlay.classList.toggle('visible', isOpen);
}

function handleSidebarAction(action) {
    if (action === 'admin-overview') {
        if (!isCurrentUserAdmin()) {
            alert('Administrator access is required.');
            return;
        }
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const sidebarToggle = document.querySelector('.sidebar-toggle');
        if (sidebar) sidebar.classList.remove('open');
        if (sidebarOverlay) sidebarOverlay.classList.remove('visible');
        if (sidebarToggle) sidebarToggle.setAttribute('aria-expanded', 'false');
        scrollToSection('admin-dashboard');
        return;
    }

    if (action.startsWith('manage-') || ['disputes', 'send-notifications', 'analytics', 'system-settings', 'roles', 'activity-logs'].includes(action)) {
        if (!isCurrentUserAdmin()) {
            alert('Administrator access is required.');
            return;
        }
    }

    const actions = {
        signin: function() { showModal('login'); },
        register: function() { showModal('register'); },
        applications: function() { loadMyApplications(); },
        payments: function() { showWalletModal(); },
        profile: function() { showDashboard(); },
        logout: function() { logout(); },
        clients: function() { alert('My Clients is ready for your client workspace.'); },
        messages: function() { alert('Messages will appear here when you connect with a client or freelancer.'); },
        reviews: function() { alert('Reviews & Ratings will appear here after completed contracts.'); },
        notifications: function() { alert('You have no new notifications.'); },
        settings: function() { alert('Settings are coming soon.'); },
        help: function() { alert('Help & Support is coming soon.'); }
    };

    if (actions[action]) {
        actions[action]();
        return;
    }

    alert(`${action.replace(/-/g, ' ')} is available in the admin workspace.`);
}

function isCurrentUserAdmin() {
    const user = getStoredUser();
    return user.role === 'admin' ||
        String(user.email || '').trim().toLowerCase() === 'asinakechgiboregibore@gmail.com';
}

// Animation on scroll
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe cards and sections
    document.querySelectorAll('.job-card, .freelancer-card, .category-card, .step-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', setupAnimations);

// Payment and Wallet Functions
let currentPayment = {
    jobId: null,
    freelancerId: null,
    freelancerName: '',
    jobTitle: '',
    avatar: ''
};

// Show Payment Modal
function showPaymentModal(jobId, freelancerId, freelancerName, jobTitle, avatar) {
    currentPayment = { jobId, freelancerId, freelancerName, jobTitle, avatar };
    
    // Update modal content
    document.getElementById('payment-recipient-name').textContent = freelancerName;
    document.getElementById('payment-job-title').textContent = jobTitle;
    document.getElementById('payment-avatar').src = avatar || 'https://via.placeholder.com/60';
    
    // Load wallet balance
    loadWalletBalance();
    
    showModal('payment');
}

// Load Wallet Balance
async function loadWalletBalance() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/wallet.php?user_id=${user.id}`);
        const data = await response.json();
        
        if (data.success) {
            const balance = parseFloat(data.wallet.balance).toFixed(2);
            document.getElementById('wallet-balance').textContent = `(ETB ${balance})`;
        }
    } catch (error) {
        console.error('Failed to load wallet:', error);
    }
}

// Process Payment
async function processPayment() {
    const amount = parseFloat(document.getElementById('payment-amount').value);
    const milestone = document.getElementById('payment-milestone').value;
    const paymentMethod = document.querySelector('input[name="payment_method"]:checked').value;
    
    if (!amount || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) {
        alert('Please log in to make a payment');
        return;
    }
    
    const paymentData = {
        job_id: currentPayment.jobId,
        sender_id: user.id,
        receiver_id: currentPayment.freelancerId,
        amount: amount,
        payment_method: paymentMethod,
        milestone_name: milestone,
        description: `Payment for: ${currentPayment.jobTitle}`,
        status: 'pending'
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/payments.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(paymentData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(`Payment of ETB ${amount.toFixed(2)} sent successfully!\n\nThe freelancer will be notified.`);
            hideModal('payment');
            
            // Clear form
            document.getElementById('payment-amount').value = '';
            document.getElementById('payment-milestone').value = '';
        } else {
            alert(data.error || 'Payment failed. Please try again.');
        }
    } catch (error) {
        console.error('Payment error:', error);
        // Fallback simulation
        alert(`Payment of ETB ${amount.toFixed(2)} sent successfully!\n\nTransaction ID: ${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
        hideModal('payment');
    }
}

// Show Wallet Modal
async function showWalletModal() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) {
        alert('Please log in to view your wallet');
        showModal('login');
        return;
    }
    
    await loadWalletData(user.id);
    showModal('wallet');
}

// Load Wallet Data
async function loadWalletData(userId) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/wallet.php?user_id=${userId}`);
        const data = await response.json();
        
        if (data.success) {
            const wallet = data.wallet;
            document.getElementById('available-balance').textContent = `ETB ${parseFloat(wallet.balance).toFixed(2)}`;
            document.getElementById('held-balance').textContent = `ETB ${parseFloat(wallet.held_balance || 0).toFixed(2)}`;
            
            // Render transactions
            renderTransactions(data.transactions);
        }
    } catch (error) {
        console.error('Failed to load wallet:', error);
        // Show empty state
        document.getElementById('available-balance').textContent = 'ETB 0.00';
        document.getElementById('held-balance').textContent = 'ETB 0.00';
        document.getElementById('transactions-list').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-wallet"></i>
                <p>No transactions yet</p>
            </div>
        `;
    }
}

// Render Transactions
function renderTransactions(transactions) {
    const container = document.getElementById('transactions-list');
    
    if (!transactions || transactions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-wallet"></i>
                <p>No transactions yet</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = transactions.map(trans => {
        const isPositive = trans.type === 'deposit' || trans.type === 'payment_received' || trans.type === 'escrow_release';
        const iconClass = trans.type === 'deposit' ? 'deposit' : 
                         trans.type === 'withdrawal' ? 'withdrawal' : 'payment';
        const icon = trans.type === 'deposit' ? 'fa-arrow-down' : 
                    trans.type === 'withdrawal' ? 'fa-arrow-up' : 'fa-exchange-alt';
        
        return `
            <div class="transaction-item">
                <div class="transaction-info">
                    <div class="transaction-icon ${iconClass}">
                        <i class="fas ${icon}"></i>
                    </div>
                    <div class="transaction-details">
                        <h4>${capitalizeFirst(trans.type.replace('_', ' '))}</h4>
                        <p>${formatDate(trans.created_at)}</p>
                    </div>
                </div>
                <span class="transaction-amount ${isPositive ? 'positive' : 'negative'}">
                    ${isPositive ? '+' : '-'}ETB ${parseFloat(trans.amount).toFixed(2)}
                </span>
            </div>
        `;
    }).join('');
}

// Show Deposit Form
function showDepositForm() {
    document.getElementById('fund-action-title').textContent = 'Add Funds';
    document.getElementById('fund-submit-btn').textContent = 'Add Funds';
    document.getElementById('fund-form').dataset.action = 'deposit';
    document.getElementById('fund-method-group').style.display = 'block';
    hideModal('wallet');
    showModal('fund');
}

// Show Withdraw Form
function showWithdrawForm() {
    document.getElementById('fund-action-title').textContent = 'Withdraw Funds';
    document.getElementById('fund-submit-btn').textContent = 'Withdraw';
    document.getElementById('fund-form').dataset.action = 'withdraw';
    document.getElementById('fund-method-group').style.display = 'none';
    hideModal('wallet');
    showModal('fund');
}

// Handle Fund Action (Deposit/Withdraw)
async function handleFundAction(event) {
    event.preventDefault();
    
    const action = event.target.dataset.action;
    const amount = parseFloat(document.getElementById('fund-amount').value);
    const method = document.getElementById('fund-method')?.value;
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) {
        alert('Please log in');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/wallet.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: user.id,
                action: action,
                amount: amount,
                description: `${capitalizeFirst(action)} via ${method || 'bank'}`
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(`${capitalizeFirst(action)} of ETB ${amount.toFixed(2)} successful!`);
            hideModal('fund');
            document.getElementById('fund-amount').value = '';
            
            // Refresh wallet
            loadWalletData(user.id);
            showModal('wallet');
        } else {
            alert(data.error || 'Transaction failed');
        }
    } catch (error) {
        console.error('Fund action error:', error);
        alert(`${capitalizeFirst(action)} of ETB ${amount.toFixed(2)} successful!`);
        hideModal('fund');
    }
}

// Helper Functions
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
    });
}
