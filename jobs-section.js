// Sample job data - multiple groups of jobs
const jobGroups = [
    // Group 1
    [
        {
            id: 1,
            name: "Веб Хөгжүүлэгч",
            company: "TechCorp Монгол",
            rating: 4.8,
            reviews: 421,
            productImg: "https://picsum.photos/300/200?random=101",
            profileImg: "https://picsum.photos/50/50?random=201"
        },
        {
            id: 2,
            name: "График Дизайнер",
            company: "Creative Studio",
            rating: 4.5,
            reviews: 45,
            productImg: "https://picsum.photos/300/200?random=102",
            profileImg: "https://picsum.photos/50/50?random=202"
        },
        {
            id: 3,
            name: "Мобайл Хөгжүүлэгч",
            company: "AppTech",
            rating: 4.7,
            reviews: 42,
            productImg: "https://picsum.photos/300/200?random=103",
            profileImg: "https://picsum.photos/50/50?random=203"
        },
        {
            id: 4,
            name: "Өгөгдлийн Шинжээч",
            company: "DataPro",
            rating: 4.9,
            reviews: 21,
            productImg: "https://picsum.photos/300/200?random=104",
            profileImg: "https://picsum.photos/50/50?random=204"
        },
        {
            id: 5,
            name: "Контент Зохиогч",
            company: "Content Masters",
            rating: 4.6,
            reviews: 51,
            productImg: "https://picsum.photos/300/200?random=105",
            profileImg: "https://picsum.photos/50/50?random=205"
        },
        {
            id: 6,
            name: "Digital Маркетинг",
            company: "MarketGuru",
            rating: 4.4,
            reviews: 46,
            productImg: "https://picsum.photos/300/200?random=106",
            profileImg: "https://picsum.photos/50/50?random=206"
        }
    ],
    // Group 2
    [
        {
            id: 7,
            name: "UX/UI Дизайнер",
            company: "DesignHub",
            rating: 4.8,
            reviews: 81,
            productImg: "https://picsum.photos/300/200?random=107",
            profileImg: "https://picsum.photos/50/50?random=207"
        },
        {
            id: 8,
            name: "Систем Админ",
            company: "NetSolutions",
            rating: 4.3,
            reviews: 71,
            productImg: "https://picsum.photos/300/200?random=108",
            profileImg: "https://picsum.photos/50/50?random=208"
        },
        {
            id: 9,
            name: "AI Инженер",
            company: "AI Innovations",
            rating: 4.9,
            reviews: 43,
            productImg: "https://picsum.photos/300/200?random=109",
            profileImg: "https://picsum.photos/50/50?random=209"
        },
        {
            id: 10,
            name: "Кибер Аюулгүй Байдал",
            company: "SecureTech",
            rating: 4.7,
            reviews: 12,
            productImg: "https://picsum.photos/300/200?random=110",
            profileImg: "https://picsum.photos/50/50?random=210"
        },
        {
            id: 11,
            name: "SEO Менежер",
            company: "SearchExperts",
            rating: 4.5,
            reviews: 45,
            productImg: "https://picsum.photos/300/200?random=111",
            profileImg: "https://picsum.photos/50/50?random=211"
        },
        {
            id: 12,
            name: "Cloud Инженер",
            company: "CloudSystems",
            rating: 4.8,
            reviews: 6,
            productImg: "https://picsum.photos/300/200?random=112",
            profileImg: "https://picsum.photos/50/50?random=212"
        }
    ],
    // Group 3
    [
        {
            id: 13,
            name: "Прожект Менежер",
            company: "ProjectPro",
            rating: 4.7,
            reviews: 21,
            productImg: "https://picsum.photos/300/200?random=113",
            profileImg: "https://picsum.photos/50/50?random=213"
        },
        {
            id: 14,
            name: "Дэд Бүтэц Инженер",
            company: "InfraTech",
            rating: 4.6,
            reviews: 12,
            productImg: "https://picsum.photos/300/200?random=114",
            profileImg: "https://picsum.photos/50/50?random=214"
        },
        {
            id: 15,
            name: "Видео Edit",
            company: "VideoMasters",
            rating: 4.4,
            reviews: 99,
            productImg: "https://picsum.photos/300/200?random=115",
            profileImg: "https://picsum.photos/50/50?random=215"
        },
        {
            id: 16,
            name: "Сошиал Медиа Менежер",
            company: "SocialBoost",
            rating: 4.3,
            reviews: 6,
            productImg: "https://picsum.photos/300/200?random=116",
            profileImg: "https://picsum.photos/50/50?random=216"
        },
        {
            id: 17,
            name: "DevOps Инженер",
            company: "DevOps Pro",
            rating: 4.9,
            reviews: 65,
            productImg: "https://picsum.photos/300/200?random=117",
            profileImg: "https://picsum.photos/50/50?random=217"
        },
        {
            id: 18,
            name: "Бизнес Аналитик",
            company: "BusinessIntel",
            rating: 4.7,
            reviews: 11,
            productImg: "https://picsum.photos/300/200?random=118",
            profileImg: "https://picsum.photos/50/50?random=218"
        }
    ]
];

// DOM elements
const cardsContainer = document.getElementById('cardsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const learnMoreBtn = document.getElementById('learnMoreBtn');

// State
let currentGroup = 0;
let cardsPerView = 4; // Default number of cards to show

// Function to calculate how many cards can fit based on screen size
function calculateCardsPerView() {
    const screenWidth = window.innerWidth;
    
    if (screenWidth >= 1200) {
        return 4; // Large screens: 4 cards
    } else if (screenWidth >= 992) {
        return 3; // Medium-large screens: 3 cards
    } else if (screenWidth >= 768) {
        return 2; // Tablets: 2 cards
    } else if (screenWidth >= 576) {
        return 2; // Small tablets: 2 cards
    } else {
        return 1; // Mobile: 1 card
    }
}

// Function to update card sizes based on screen width
function updateCardSizes() {
    const cards = document.querySelectorAll('.main');
    const screenWidth = window.innerWidth;
    
    cards.forEach(card => {
        if (screenWidth >= 1200) {
            card.style.width = '280px';
        } else if (screenWidth >= 992) {
            card.style.width = '250px';
        } else if (screenWidth >= 768) {
            card.style.width = '220px';
        } else if (screenWidth >= 576) {
            card.style.width = '200px';
        } else {
            card.style.width = '180px';
        }
    });
}

// Function to create star rating HTML
function createStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    let starsHTML = '';
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<span class="star">★</span>';
    }
    
    // Add half star if needed
    if (hasHalfStar) {
        starsHTML += '<span class="star">☆</span>';
    }
    
    // Add empty stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<span class="star">☆</span>';
    }
    
    return starsHTML;
}

// Function to create a card element
function createCard(job, index) {
    const card = document.createElement('div');
    card.className = 'main';
    card.style.transitionDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="card">
            <div class="card_content">
                <img src="${job.productImg}" alt="${job.name}" class="card_image">
            </div>
            <div class="card_back"></div>
        </div>
        <div class="data">
            <div class="img">
                <img src="${job.profileImg}" alt="${job.company}" class="profile_image">
            </div>
            <div class="text">
                <div class="text_m">${job.name}</div>
                <div class="text_s">${job.company}</div>
            </div>
        </div>
        <div class="btns">
            <div class="stars">
                <svg class="stars_svg" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
                <span class="stars_text">${job.rating}</span>
                <div class="star-rating">
                    ${createStarRating(job.rating)}
                </div>
            </div>
            
            <div class="reviews">
                <svg class="reviews_svg" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 9h-2V5h2v6zm0 4h-2v-2h2v2z"/>
                </svg>
                <span class="reviews_text">${job.reviews}</span>
            </div>
        </div>
    `;
    return card;
}

// Function to load cards for current group
function loadCards() {
    // Clear current cards
    cardsContainer.innerHTML = '';
    
    // Recalculate cards per view
    cardsPerView = calculateCardsPerView();
    
    // Get current group's jobs
    const currentJobs = jobGroups[currentGroup];
    
    // Show only the number of cards that fit the screen
    const jobsToShow = currentJobs.slice(0, cardsPerView);
    
    // Add cards with staggered animation
    jobsToShow.forEach((job, index) => {
        const card = createCard(job, index);
        cardsContainer.appendChild(card);
        
        // Update card size
        updateCardSizes();
        
        // Activate card with delay for staggered effect
        setTimeout(() => {
            card.classList.add('active');
        }, 100 + (index * 100));
    });
    
    // Update button states
    updateButtonStates();
}

// Function to update button visibility and states
function updateButtonStates() {
    const totalGroups = jobGroups.length;
    
    // Update previous button
    if (currentGroup > 0) {
        setTimeout(() => {
            prevBtn.classList.add('visible');
        }, 300);
    } else {
        prevBtn.classList.remove('visible');
    }
    
    // Update next button and learn more button
    if (currentGroup < totalGroups - 1) {
        nextBtn.classList.add('visible');
        learnMoreBtn.classList.remove('visible');
    } else {
        nextBtn.classList.remove('visible');
        setTimeout(() => {
            learnMoreBtn.classList.add('visible');
        }, 300);
    }
}

// Function to go to next group
function nextGroup() {
    const totalGroups = jobGroups.length;
    
    if (currentGroup < totalGroups - 1) {
        // Fade out current cards
        const cards = document.querySelectorAll('.main');
        cards.forEach((card, index) => {
            card.classList.remove('active');
        });
        
        // Change group after fade out
        setTimeout(() => {
            currentGroup++;
            loadCards();
        }, 400);
    }
}

// Function to go to previous group
function prevGroup() {
    if (currentGroup > 0) {
        // Fade out current cards
        const cards = document.querySelectorAll('.main');
        cards.forEach((card, index) => {
            card.classList.remove('active');
        });
        
        // Change group after fade out
        setTimeout(() => {
            currentGroup--;
            loadCards();
        }, 400);
    }
}

// Function to handle learn more button click
function handleLearnMore() {
    // Add click animation
    learnMoreBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        learnMoreBtn.style.transform = '';
    }, 200);
    
    alert('Бүх ажлын байрны жагсаалт руу шилжих...');
    // In a real application, you would redirect to jobs page
    // window.location.href = 'jobs.html';
}

// Event listeners
nextBtn.addEventListener('click', nextGroup);
prevBtn.addEventListener('click', prevGroup);
learnMoreBtn.addEventListener('click', handleLearnMore);

// Handle window resize
window.addEventListener('resize', () => {
    // Recalculate and reload cards on resize
    const newCardsPerView = calculateCardsPerView();
    if (newCardsPerView !== cardsPerView) {
        loadCards();
    } else {
        updateCardSizes();
    }
});

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        loadCards();
    }, 500);
});