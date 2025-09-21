// Enhanced LoveVerse Application - Fixed Version
let currentUser = null;
let currentSection = 'landing';
let profileStep = 1;
let selectedInterests = [];
let selectedAvatarColor = '#e91e63';
let currentChatUser = null;
let isAuthMode = 'signup';
let navigationHistory = [];
let filteredUsers = [];

// Enhanced user data with complete profile information
const userData = {
  "users": [
    {"id": 1, "name": "Priya", "age": 25, "gender": "Female", "interests": ["Photography", "Hiking", "Coffee"], "avatar_color": "#f8d7da", "online": true, "bio": "Adventure seeker with a camera from Mumbai", "location": "Mumbai", "height": "5'5\"", "education": "Bachelor's Degree", "occupation": "Photographer", "relationship_goal": "Serious relationship"},
    {"id": 2, "name": "Arjun", "age": 28, "gender": "Male", "interests": ["Gaming", "Tech", "Music"], "avatar_color": "#f1c0e8", "online": true, "bio": "Full-stack developer and music lover from Bangalore", "location": "Bangalore", "height": "5'10\"", "education": "Master's Degree", "occupation": "Software Developer", "relationship_goal": "Casual dating"},
    {"id": 3, "name": "Ananya", "age": 24, "gender": "Female", "interests": ["Art", "Travel", "Yoga"], "avatar_color": "#ffd3e0", "online": false, "bio": "Digital artist exploring the world from Delhi", "location": "Delhi", "height": "5'3\"", "education": "Bachelor's Degree", "occupation": "Digital Artist", "relationship_goal": "Friendship"},
    {"id": 4, "name": "Vikram", "age": 30, "gender": "Male", "interests": ["Fitness", "Cooking", "Books"], "avatar_color": "#ffb3c1", "online": true, "bio": "Chef by day, bookworm by night from Chennai", "location": "Chennai", "height": "6'0\"", "education": "Diploma", "occupation": "Chef", "relationship_goal": "Marriage"},
    {"id": 5, "name": "Kavya", "age": 26, "gender": "Female", "interests": ["Music", "Dancing", "Fashion"], "avatar_color": "#ff9bb5", "online": true, "bio": "Classical dance instructor from Kochi", "location": "Kochi", "height": "5'4\"", "education": "Master's Degree", "occupation": "Dance Instructor", "relationship_goal": "Serious relationship"},
    {"id": 6, "name": "Rohan", "age": 29, "gender": "Male", "interests": ["Photography", "Nature", "Cycling"], "avatar_color": "#ffc1cc", "online": false, "bio": "Wildlife photographer from Pune", "location": "Pune", "height": "5'8\"", "education": "Bachelor's Degree", "occupation": "Photographer", "relationship_goal": "Casual dating"},
    {"id": 7, "name": "Ishita", "age": 23, "gender": "Female", "interests": ["Writing", "Coffee", "Books"], "avatar_color": "#ffadb7", "online": true, "bio": "Writer and literature enthusiast from Kolkata", "location": "Kolkata", "height": "5'2\"", "education": "Master's Degree", "occupation": "Writer", "relationship_goal": "Friendship"},
    {"id": 8, "name": "Aarav", "age": 31, "gender": "Male", "interests": ["Gaming", "Movies", "Tech"], "avatar_color": "#ff8fa3", "online": true, "bio": "Game developer and film enthusiast from Hyderabad", "location": "Hyderabad", "height": "5'11\"", "education": "Master's Degree", "occupation": "Game Developer", "relationship_goal": "Marriage"},
    {"id": 9, "name": "Meera", "age": 27, "gender": "Female", "interests": ["Yoga", "Health", "Meditation"], "avatar_color": "#f5c6cb", "online": false, "bio": "Wellness coach from Rishikesh", "location": "Rishikesh", "height": "5'6\"", "education": "Certification", "occupation": "Wellness Coach", "relationship_goal": "Serious relationship"},
    {"id": 10, "name": "Karan", "age": 25, "gender": "Male", "interests": ["Sports", "Travel", "Food"], "avatar_color": "#f7b2bd", "online": true, "bio": "Sports enthusiast and food blogger from Jaipur", "location": "Jaipur", "height": "5'9\"", "education": "Bachelor's Degree", "occupation": "Sports Blogger", "relationship_goal": "Casual dating"},
    {"id": 11, "name": "Shreya", "age": 26, "gender": "Female", "interests": ["Music", "Art", "Photography"], "avatar_color": "#f9c2cc", "online": true, "bio": "Singer and visual artist from Ahmedabad", "location": "Ahmedabad", "height": "5'5\"", "education": "Bachelor's Degree", "occupation": "Artist", "relationship_goal": "Friendship"},
    {"id": 12, "name": "Aditya", "age": 29, "gender": "Male", "interests": ["Tech", "Startups", "Cricket"], "avatar_color": "#fcd5da", "online": true, "bio": "Entrepreneur and cricket enthusiast from Gurgaon", "location": "Gurgaon", "height": "6'1\"", "education": "MBA", "occupation": "Entrepreneur", "relationship_goal": "Marriage"}
  ],
  "interests": ["Photography", "Hiking", "Coffee", "Gaming", "Tech", "Music", "Art", "Travel", "Yoga", "Fitness", "Cooking", "Books", "Dancing", "Fashion", "Nature", "Cycling", "Writing", "Movies", "Health", "Meditation", "Sports", "Food", "Cricket", "Startups", "Classical Music", "Bollywood"],
  "chat_messages": [
    {"from": "Priya", "to": "current_user", "message": "Hey! I noticed you're also into photography. What's your favorite subject to shoot?", "timestamp": "2 min ago"},
    {"from": "Arjun", "to": "current_user", "message": "Cool profile! Are you new to LoveVerse?", "timestamp": "5 min ago"},
    {"from": "Kavya", "to": "current_user", "message": "Love your interests! Do you enjoy classical dance?", "timestamp": "1 hour ago"},
    {"from": "Shreya", "to": "current_user", "message": "I see we have similar interests in music and art. Would love to chat!", "timestamp": "30 min ago"}
  ]
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Enhanced LoveVerse initializing...');
    
    // Small delay to ensure DOM is fully ready
    setTimeout(() => {
        setupEventListeners();
        populateInterests();
        updateNavigationVisibility();
        hideLoadingOverlay();
        console.log('Enhanced LoveVerse fully loaded');
    }, 200);
});

// Enhanced Navigation System with History
function showSection(sectionId) {
    console.log('Navigating to section:', sectionId);
    
    // Add current section to history (if not already there)
    if (currentSection !== sectionId && currentSection !== 'landing') {
        if (navigationHistory[navigationHistory.length - 1] !== currentSection) {
            navigationHistory.push(currentSection);
        }
    }
    
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section with animation
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
        
        // Update navigation visibility
        updateNavigationVisibility();
        
        // Initialize section-specific content
        setTimeout(() => {
            if (sectionId === 'discovery') {
                populateDiscovery();
            } else if (sectionId === 'chat') {
                populateChat();
            } else if (sectionId === 'profile') {
                populateProfile();
            }
        }, 100);
        
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        console.error('Section not found:', sectionId);
    }
}

function goBack() {
    console.log('Going back, history:', navigationHistory);
    
    if (navigationHistory.length > 0) {
        const previousSection = navigationHistory.pop();
        console.log('Going back to:', previousSection);
        
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show previous section
        const targetSection = document.getElementById(previousSection);
        if (targetSection) {
            targetSection.classList.add('active');
            currentSection = previousSection;
            updateNavigationVisibility();
            
            // Re-initialize section content if needed
            setTimeout(() => {
                if (previousSection === 'discovery') {
                    populateDiscovery();
                } else if (previousSection === 'chat') {
                    populateChat();
                } else if (previousSection === 'profile') {
                    populateProfile();
                }
            }, 100);
        }
        
        // Add pop animation to back button
        const backBtn = document.getElementById('back-btn');
        if (backBtn) {
            backBtn.style.animation = 'popBounce 0.3s ease-out';
            setTimeout(() => {
                backBtn.style.animation = '';
            }, 300);
        }
    }
}

function updateNavigationVisibility() {
    const backBtn = document.getElementById('back-btn');
    const navMenu = document.getElementById('navigation-menu');
    
    if (backBtn) {
        if (currentSection !== 'landing' && currentSection !== 'auth') {
            backBtn.classList.remove('hidden');
        } else {
            backBtn.classList.add('hidden');
        }
    }
    
    if (navMenu) {
        if (currentSection === 'discovery' || currentSection === 'chat' || currentSection === 'profile') {
            navMenu.style.display = 'flex';
        } else {
            navMenu.style.display = 'none';
        }
    }
}

// Enhanced Event Listeners Setup - Fixed
function setupEventListeners() {
    console.log('Setting up enhanced event listeners');
    
    // Back button
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', function(e) {
            e.preventDefault();
            goBack();
        });
        console.log('✓ Back button listener attached');
    }
    
    // Logo animation
    const logoContainer = document.getElementById('logo-container');
    if (logoContainer) {
        logoContainer.addEventListener('click', function(e) {
            e.preventDefault();
            showLogoAnimation();
        });
        console.log('✓ Logo animation listener attached');
    }
    
    // Landing page buttons
    const startBtn = document.getElementById('start-journey-btn');
    if (startBtn) {
        startBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Start Journey clicked');
            showSection('auth');
        });
        console.log('✓ Start journey button listener attached');
    }
    
    const demoBtn = document.getElementById('demo-btn');
    if (demoBtn) {
        demoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showDemo();
        });
        console.log('✓ Demo button listener attached');
    }
    
    // Authentication form
    const authForm = document.getElementById('auth-form');
    if (authForm) {
        authForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Auth form submitted');
            handleAuth(e);
        });
        console.log('✓ Auth form listener attached');
    }
    
    // Auth toggle - use event delegation
    document.addEventListener('click', function(e) {
        if (e.target && e.target.id === 'auth-toggle-link') {
            e.preventDefault();
            toggleAuthMode();
        }
    });
    
    // Social login buttons
    const googleBtn = document.getElementById('google-login');
    if (googleBtn) {
        googleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Google login clicked');
            socialLogin('google');
        });
        console.log('✓ Google login listener attached');
    }
    
    const facebookBtn = document.getElementById('facebook-login');
    if (facebookBtn) {
        facebookBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Facebook login clicked');
            socialLogin('facebook');
        });
        console.log('✓ Facebook login listener attached');
    }
    
    // Profile setup navigation
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            nextStep();
        });
        console.log('✓ Next button listener attached');
    }
    
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            prevStep();
        });
        console.log('✓ Previous button listener attached');
    }
    
    // Height slider
    const heightSlider = document.getElementById('height-slider');
    if (heightSlider) {
        heightSlider.addEventListener('input', updateHeightDisplay);
        console.log('✓ Height slider listener attached');
    }
    
    // Navigation menu buttons
    const navDiscovery = document.getElementById('nav-discovery');
    if (navDiscovery) {
        navDiscovery.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('discovery');
        });
        console.log('✓ Nav discovery listener attached');
    }
    
    const navChat = document.getElementById('nav-chat');
    if (navChat) {
        navChat.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('chat');
        });
        console.log('✓ Nav chat listener attached');
    }
    
    const navProfile = document.getElementById('nav-profile');
    if (navProfile) {
        navProfile.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('profile');
        });
        console.log('✓ Nav profile listener attached');
    }
    
    // Chat functionality
    const sendBtn = document.getElementById('send-message-btn');
    if (sendBtn) {
        sendBtn.addEventListener('click', function(e) {
            e.preventDefault();
            sendMessage();
        });
        console.log('✓ Send message button listener attached');
    }
    
    const messageInput = document.getElementById('message-input');
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
        console.log('✓ Message input listener attached');
    }
    
    // Match modal buttons
    const startChatBtn = document.getElementById('start-chatting-btn');
    if (startChatBtn) {
        startChatBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openChatWithMatch();
        });
        console.log('✓ Start chatting button listener attached');
    }
    
    const keepExploringBtn = document.getElementById('keep-exploring-btn');
    if (keepExploringBtn) {
        keepExploringBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeMatchModal();
        });
        console.log('✓ Keep exploring button listener attached');
    }
    
    // Profile management
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
        console.log('✓ Logout button listener attached');
    }
    
    // Discovery filters
    const genderFilter = document.getElementById('gender-filter');
    if (genderFilter) {
        genderFilter.addEventListener('change', filterProfiles);
        console.log('✓ Gender filter listener attached');
    }
    
    // Avatar color selection (delegation)
    document.addEventListener('click', function(e) {
        if (e.target && e.target.classList.contains('color-option')) {
            document.querySelectorAll('.color-option').forEach(o => o.classList.remove('selected'));
            e.target.classList.add('selected');
            selectedAvatarColor = e.target.dataset.color;
            console.log('Selected avatar color:', selectedAvatarColor);
            updateAvatarPreview();
        }
    });
    
    // Logo animation overlay click to close
    const logoOverlay = document.getElementById('logo-animation-overlay');
    if (logoOverlay) {
        logoOverlay.addEventListener('click', function(e) {
            if (e.target === logoOverlay) {
                hideLogoAnimation();
            }
        });
        console.log('✓ Logo overlay listener attached');
    }
    
    console.log('All enhanced event listeners setup complete');
}

// Enhanced Logo Animation
function showLogoAnimation() {
    console.log('Showing logo animation');
    const overlay = document.getElementById('logo-animation-overlay');
    if (overlay) {
        overlay.classList.remove('hidden');
        
        // Auto-hide after 4 seconds
        setTimeout(() => {
            hideLogoAnimation();
        }, 4000);
    }
}

function hideLogoAnimation() {
    console.log('Hiding logo animation');
    const overlay = document.getElementById('logo-animation-overlay');
    if (overlay) {
        overlay.classList.add('hidden');
    }
}

// Enhanced Authentication - Fixed
function handleAuth(e) {
    e.preventDefault();
    console.log('Handling authentication');
    
    showLoadingOverlay();
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value.trim() : '';
    
    console.log('Form data:', { name, email, password, isAuthMode });
    
    // Validation
    if (isAuthMode === 'signup' && !name) {
        alert('Please enter your name');
        hideLoadingOverlay();
        return;
    }
    
    if (!email || !password) {
        alert('Please fill in all fields');
        hideLoadingOverlay();
        return;
    }
    
    // Simulate authentication
    setTimeout(() => {
        currentUser = {
            name: name || 'User',
            email: email,
            age: 26,
            gender: '',
            looking_for: '',
            interests: [],
            avatar_color: selectedAvatarColor,
            bio: '',
            location: '',
            height: "5'8\"",
            education: '',
            occupation: '',
            relationship_goal: '',
            lifestyle: {
                smoking: 'Never',
                drinking: 'Never',
                exercise: 'Sometimes'
            }
        };
        
        console.log('User authenticated:', currentUser);
        hideLoadingOverlay();
        showSection('profile-setup');
    }, 2000);
}

function toggleAuthMode() {
    console.log('Toggling auth mode from:', isAuthMode);
    
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const btnText = document.querySelector('.btn-text');
    const toggleText = document.querySelector('.auth-toggle p');
    const nameGroup = document.getElementById('name-group');
    
    if (isAuthMode === 'signup') {
        isAuthMode = 'signin';
        if (title) title.textContent = 'Welcome Back';
        if (subtitle) subtitle.textContent = 'Sign in to continue your journey';
        if (btnText) btnText.textContent = 'Sign In';
        if (toggleText) {
            toggleText.innerHTML = 'Don\'t have an account? <a href="#" id="auth-toggle-link">Sign up</a>';
        }
        if (nameGroup) nameGroup.style.display = 'none';
    } else {
        isAuthMode = 'signup';
        if (title) title.textContent = 'Join LoveVerse';
        if (subtitle) subtitle.textContent = 'Create your account to enter the virtual dating world';
        if (btnText) btnText.textContent = 'Create Account';
        if (toggleText) {
            toggleText.innerHTML = 'Already have an account? <a href="#" id="auth-toggle-link">Sign in</a>';
        }
        if (nameGroup) nameGroup.style.display = 'block';
    }
    
    console.log('Auth mode toggled to:', isAuthMode);
}

function socialLogin(provider) {
    console.log('Social login with:', provider);
    showLoadingOverlay();
    
    setTimeout(() => {
        currentUser = {
            name: 'Social User',
            email: `user@${provider}.com`,
            age: 26,
            gender: '',
            looking_for: '',
            interests: [],
            avatar_color: selectedAvatarColor,
            bio: '',
            location: '',
            height: "5'8\"",
            education: '',
            occupation: '',
            relationship_goal: '',
            lifestyle: {
                smoking: 'Never',
                drinking: 'Never',
                exercise: 'Sometimes'
            }
        };
        
        hideLoadingOverlay();
        showSection('profile-setup');
    }, 1500);
}

// Enhanced Profile Setup with 5 Steps
function populateInterests() {
    const grid = document.getElementById('interests-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    userData.interests.forEach(interest => {
        const tag = document.createElement('div');
        tag.className = 'interest-tag';
        tag.textContent = interest;
        tag.addEventListener('click', () => toggleInterest(tag, interest));
        grid.appendChild(tag);
    });
    console.log('Interests populated');
}

function toggleInterest(element, interest) {
    if (element.classList.contains('selected')) {
        element.classList.remove('selected');
        selectedInterests = selectedInterests.filter(i => i !== interest);
    } else {
        element.classList.add('selected');
        selectedInterests.push(interest);
    }
    console.log('Selected interests:', selectedInterests);
    updateCompletionPercentage();
}

function nextStep() {
    console.log('Next step clicked, current step:', profileStep);
    
    if (profileStep === 1) {
        // Validate step 1
        const name = document.getElementById('profile-name')?.value?.trim();
        const age = document.getElementById('age')?.value;
        const location = document.getElementById('location')?.value?.trim();
        const bio = document.getElementById('bio')?.value?.trim();
        
        if (!name || !age || !location || !bio) {
            alert('Please fill in all fields');
            return;
        }
        
        if (currentUser) {
            currentUser.name = name;
            currentUser.age = parseInt(age);
            currentUser.location = location;
            currentUser.bio = bio;
        }
        
        profileStep = 2;
        updateProfileStep();
    } else if (profileStep === 2) {
        // Validate step 2
        const gender = document.getElementById('gender')?.value;
        const lookingFor = document.getElementById('looking-for')?.value;
        const relationshipGoal = document.getElementById('relationship-goal')?.value;
        
        if (!gender || !lookingFor || !relationshipGoal) {
            alert('Please complete all fields');
            return;
        }
        
        if (currentUser) {
            currentUser.gender = gender;
            currentUser.looking_for = lookingFor;
            currentUser.relationship_goal = relationshipGoal;
        }
        
        profileStep = 3;
        updateProfileStep();
    } else if (profileStep === 3) {
        // Validate step 3
        const education = document.getElementById('education')?.value;
        const occupation = document.getElementById('occupation')?.value?.trim();
        
        if (!education || !occupation) {
            alert('Please complete your profile details');
            return;
        }
        
        if (currentUser) {
            currentUser.education = education;
            currentUser.occupation = occupation;
            const heightSlider = document.getElementById('height-slider');
            if (heightSlider) {
                currentUser.height = formatHeight(heightSlider.value);
            }
            
            // Get lifestyle preferences
            const lifestyle = {};
            document.querySelectorAll('.preference-item select').forEach(select => {
                lifestyle[select.name] = select.value;
            });
            currentUser.lifestyle = lifestyle;
        }
        
        profileStep = 4;
        updateProfileStep();
    } else if (profileStep === 4) {
        if (selectedInterests.length < 3) {
            alert('Please select at least 3 interests');
            return;
        }
        
        if (currentUser) {
            currentUser.interests = selectedInterests;
        }
        
        profileStep = 5;
        updateProfileStep();
    } else if (profileStep === 5) {
        if (currentUser) {
            currentUser.avatar_color = selectedAvatarColor;
        }
        completeProfile();
    }
}

function prevStep() {
    if (profileStep > 1) {
        profileStep--;
        updateProfileStep();
    }
}

function updateProfileStep() {
    console.log('Updating profile step to:', profileStep);
    
    // Hide all steps
    document.querySelectorAll('.profile-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step
    const currentStepElement = document.getElementById(`step-${profileStep}`);
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    // Update progress
    const progressFill = document.getElementById('progress-fill');
    const currentStepText = document.getElementById('current-step');
    
    if (progressFill) {
        progressFill.style.width = `${(profileStep / 5) * 100}%`;
    }
    if (currentStepText) {
        currentStepText.textContent = profileStep;
    }
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) {
        prevBtn.style.display = profileStep === 1 ? 'none' : 'inline-flex';
    }
    if (nextBtn) {
        nextBtn.innerHTML = profileStep === 5 
            ? 'Complete <i class="fas fa-check"></i>' 
            : 'Next <i class="fas fa-arrow-right"></i>';
    }
    
    updateCompletionPercentage();
    
    // Initialize avatar preview for step 5
    if (profileStep === 5) {
        updateAvatarPreview();
    }
}

function updateCompletionPercentage() {
    const completionEl = document.getElementById('completion-percentage');
    if (completionEl) {
        const percentage = (profileStep / 5) * 100;
        completionEl.textContent = `${Math.round(percentage)}% Complete`;
    }
}

function updateHeightDisplay() {
    const slider = document.getElementById('height-slider');
    const display = document.getElementById('height-value');
    
    if (slider && display) {
        const inches = parseInt(slider.value);
        const formatted = formatHeight(inches);
        display.textContent = formatted;
    }
}

function formatHeight(inches) {
    const feet = Math.floor(inches / 12);
    const remainingInches = inches % 12;
    return `${feet}'${remainingInches}"`;
}

function updateAvatarPreview() {
    const avatarDisplay = document.getElementById('avatar-display');
    const avatarCharacter = document.getElementById('avatar-character');
    
    if (avatarDisplay && avatarCharacter && currentUser) {
        avatarDisplay.style.background = selectedAvatarColor;
        avatarCharacter.textContent = currentUser.name.charAt(0).toUpperCase();
        avatarCharacter.style.color = 'white';
    }
}

function completeProfile() {
    console.log('Completing profile for user:', currentUser);
    showLoadingOverlay();
    
    setTimeout(() => {
        hideLoadingOverlay();
        showCelebration();
        setTimeout(() => {
            showSection('discovery');
        }, 3000);
    }, 2000);
}

function showCelebration() {
    const celebration = document.createElement('div');
    celebration.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(233, 30, 99, 0.1);
        backdrop-filter: blur(20px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: celebrationFade 0.5s ease-out;
    `;
    
    celebration.innerHTML = `
        <div style="text-align: center; color: #e91e63;">
            <div style="font-size: 6rem; margin-bottom: 20px; animation: bounce 1s ease-in-out infinite;">🎉</div>
            <h2 style="font-size: 3rem; margin-bottom: 10px; background: linear-gradient(135deg, #e91e63, #f06292); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Welcome to LoveVerse!</h2>
            <p style="font-size: 1.5rem; font-weight: 600;">Your profile is complete. Let's find your perfect match!</p>
        </div>
    `;
    
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        celebration.remove();
    }, 3000);
}

// Enhanced Discovery with Gender Filtering
function populateDiscovery() {
    console.log('Populating discovery section');
    filterProfiles();
}

function filterProfiles() {
    const genderFilter = document.getElementById('gender-filter');
    const selectedGender = genderFilter ? genderFilter.value : 'all';
    
    console.log('Filtering profiles for gender:', selectedGender);
    
    // Filter based on current user's preferences and selected filter
    filteredUsers = userData.users.filter(user => {
        // Apply gender filter
        if (selectedGender !== 'all' && user.gender !== selectedGender) {
            return false;
        }
        
        // Apply user preference filter if current user has preferences
        if (currentUser && currentUser.looking_for && currentUser.looking_for !== 'Everyone') {
            if (user.gender !== currentUser.looking_for) {
                return false;
            }
        }
        
        return true;
    });
    
    console.log('Filtered users:', filteredUsers.length);
    renderProfileCards();
}

function renderProfileCards() {
    const profilesGrid = document.getElementById('profiles-grid');
    if (!profilesGrid) return;
    
    profilesGrid.innerHTML = '';
    
    // Show loading animation
    profilesGrid.style.opacity = '0.5';
    
    setTimeout(() => {
        filteredUsers.forEach((user, index) => {
            const profileCard = document.createElement('div');
            profileCard.className = 'profile-card';
            profileCard.style.animationDelay = `${index * 0.1}s`;
            
            const interestsHTML = user.interests.map(interest => 
                `<span class="interest-badge">${interest}</span>`
            ).join('');
            
            const onlineStatus = user.online ? '<span style="color: #4caf50; font-size: 12px;">● Online</span>' : '';
            
            profileCard.innerHTML = `
                <div class="profile-card-header">
                    <div class="profile-card-avatar" style="background: ${user.avatar_color}">
                        ${user.name.charAt(0).toUpperCase()}
                    </div>
                    <h3>${user.name} ${onlineStatus}</h3>
                    <div class="profile-card-age">${user.age} years old • ${user.location}</div>
                    <div class="profile-card-bio">${user.bio}</div>
                    <div class="profile-card-interests">
                        ${interestsHTML}
                    </div>
                    <div style="margin-top: 12px; color: #666; font-size: 14px;">
                        <div>${user.height} • ${user.education}</div>
                        <div>Looking for: ${user.relationship_goal}</div>
                    </div>
                </div>
                <div class="profile-card-actions">
                    <button class="action-btn pass" data-user-id="${user.id}">
                        <i class="fas fa-times"></i>
                        Pass
                    </button>
                    <button class="action-btn like" data-user-id="${user.id}">
                        <i class="fas fa-heart"></i>
                        Like
                    </button>
                </div>
            `;
            
            // Add event listeners
            const passBtn = profileCard.querySelector('.action-btn.pass');
            const likeBtn = profileCard.querySelector('.action-btn.like');
            
            passBtn.addEventListener('click', () => passUser(user.id));
            likeBtn.addEventListener('click', () => likeUser(user.id));
            
            profilesGrid.appendChild(profileCard);
        });
        
        profilesGrid.style.opacity = '1';
    }, 300);
}

function likeUser(userId) {
    console.log('User liked:', userId);
    const user = userData.users.find(u => u.id === userId);
    if (user) {
        // Higher chance of match based on mutual interests
        const mutualInterests = user.interests.filter(interest => 
            selectedInterests.includes(interest)
        ).length;
        
        const matchChance = 0.3 + (mutualInterests * 0.15);
        
        if (Math.random() < matchChance) {
            showMatchModal(user);
        } else {
            showLikeAnimation();
            removeProfileCard(userId);
        }
    }
}

function passUser(userId) {
    console.log('User passed:', userId);
    removeProfileCard(userId);
}

function removeProfileCard(userId) {
    const profileCards = document.querySelectorAll('.profile-card');
    const userCard = Array.from(profileCards).find(card => {
        const btn = card.querySelector(`[data-user-id="${userId}"]`);
        return btn !== null;
    });
    
    if (userCard) {
        userCard.style.transform = 'translateX(-100%) rotate(-10deg)';
        userCard.style.opacity = '0';
        setTimeout(() => {
            userCard.remove();
        }, 300);
    }
}

// Enhanced Chat System
function populateChat() {
    console.log('Populating chat section');
    const chatList = document.getElementById('chat-list');
    if (!chatList) return;
    
    chatList.innerHTML = '';
    
    userData.chat_messages.forEach(message => {
        const user = userData.users.find(u => u.name === message.from);
        if (user) {
            const chatItem = document.createElement('div');
            chatItem.className = 'chat-item';
            chatItem.onclick = () => selectChatUser(user);
            
            chatItem.innerHTML = `
                <div class="chat-avatar" style="background: ${user.avatar_color}">
                    ${user.name.charAt(0).toUpperCase()}
                </div>
                <div class="chat-info">
                    <h4>${user.name}</h4>
                    <div class="chat-preview">${message.message.substring(0, 35)}...</div>
                </div>
                <div class="chat-time">${message.timestamp}</div>
            `;
            
            chatList.appendChild(chatItem);
        }
    });
}

function selectChatUser(user) {
    console.log('Selected chat user:', user.name);
    currentChatUser = user;
    
    document.querySelectorAll('.chat-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeItem = Array.from(document.querySelectorAll('.chat-item')).find(item => 
        item.querySelector('h4').textContent === user.name
    );
    if (activeItem) {
        activeItem.classList.add('active');
    }
    
    loadConversation(user);
}

function loadConversation(user) {
    const conversation = document.getElementById('chat-conversation');
    const inputArea = document.getElementById('chat-input-area');
    
    if (!conversation || !inputArea) return;
    
    conversation.innerHTML = '';
    inputArea.style.display = 'block';
    
    const userMessages = userData.chat_messages.filter(msg => 
        msg.from === user.name || msg.to === user.name
    );
    
    userMessages.forEach(msg => {
        const messageEl = document.createElement('div');
        messageEl.className = `message ${msg.from === 'current_user' ? 'own' : ''}`;
        
        messageEl.innerHTML = `
            <div class="message-content">
                ${msg.message}
                <div class="message-time">${msg.timestamp}</div>
            </div>
        `;
        
        conversation.appendChild(messageEl);
    });
    
    conversation.scrollTop = conversation.scrollHeight;
}

function sendMessage() {
    const messageInput = document.getElementById('message-input');
    const conversation = document.getElementById('chat-conversation');
    
    if (!messageInput || !conversation || !currentChatUser) return;
    
    const message = messageInput.value.trim();
    if (!message) return;
    
    const messageEl = document.createElement('div');
    messageEl.className = 'message own';
    
    messageEl.innerHTML = `
        <div class="message-content">
            ${message}
            <div class="message-time">just now</div>
        </div>
    `;
    
    conversation.appendChild(messageEl);
    conversation.scrollTop = conversation.scrollHeight;
    
    messageInput.value = '';
    
    // Auto-response simulation
    const responses = [
        "That's really interesting! Tell me more about it.",
        "I'd love to hear your thoughts on that! 😊",
        "Sounds amazing! We should explore that together.",
        "I completely agree with you on that!",
        "That's such a unique perspective!",
        "I've always wanted to try something like that!",
        "You have such great taste! 🌟",
        "That reminds me of something similar I experienced.",
        "I'd love to learn more about your interests!",
        "Your enthusiasm is really contagious! ✨"
    ];
    
    setTimeout(() => {
        const responseEl = document.createElement('div');
        responseEl.className = 'message';
        
        responseEl.innerHTML = `
            <div class="message-content">
                ${responses[Math.floor(Math.random() * responses.length)]}
                <div class="message-time">just now</div>
            </div>
        `;
        
        conversation.appendChild(responseEl);
        conversation.scrollTop = conversation.scrollHeight;
    }, 1200 + Math.random() * 2000);
}

// Enhanced Profile Management
function populateProfile() {
    console.log('Populating profile section');
    if (!currentUser) return;
    
    const previewAvatar = document.getElementById('profile-preview-avatar');
    const previewName = document.getElementById('profile-preview-name');
    const previewAge = document.getElementById('profile-preview-age');
    const previewBio = document.getElementById('profile-preview-bio');
    const previewInterests = document.getElementById('profile-preview-interests');
    
    if (previewAvatar) {
        previewAvatar.style.background = currentUser.avatar_color;
        previewAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
    }
    
    if (previewName) previewName.textContent = currentUser.name;
    if (previewAge) previewAge.textContent = `${currentUser.age} years old`;
    if (previewBio) previewBio.textContent = currentUser.bio;
    
    if (previewInterests && currentUser.interests) {
        previewInterests.innerHTML = currentUser.interests.map(interest => 
            `<span class="interest-badge">${interest}</span>`
        ).join('');
    }
}

// Enhanced Match System
function showMatchModal(user) {
    console.log('Showing match modal for:', user.name);
    const modal = document.getElementById('match-modal');
    const matchAvatar2 = document.getElementById('match-avatar-2');
    const matchName2 = document.getElementById('match-name-2');
    const matchAvatar1 = document.getElementById('match-avatar-1');
    const matchName1 = document.getElementById('match-name-1');
    
    if (modal && currentUser) {
        matchAvatar1.style.background = currentUser.avatar_color;
        matchAvatar1.textContent = currentUser.name.charAt(0).toUpperCase();
        matchName1.textContent = currentUser.name;
        
        matchAvatar2.style.background = user.avatar_color;
        matchAvatar2.textContent = user.name.charAt(0).toUpperCase();
        matchName2.textContent = user.name;
        
        modal.classList.remove('hidden');
        currentChatUser = user;
        
        // Add celebration effects
        createConfetti();
    }
}

function closeMatchModal() {
    const modal = document.getElementById('match-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function openChatWithMatch() {
    closeMatchModal();
    showSection('chat');
    if (currentChatUser) {
        setTimeout(() => {
            selectChatUser(currentChatUser);
        }, 100);
    }
}

function createConfetti() {
    const colors = ['#e91e63', '#f06292', '#ec407a', '#ff4081'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                top: -10px;
                left: ${Math.random() * 100}%;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                transform: rotate(${Math.random() * 360}deg);
                animation: confettiFall 3s ease-out forwards;
                z-index: 10001;
                pointer-events: none;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 50);
    }
}

function showLikeAnimation() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #4caf50, #66bb6a);
        color: white;
        padding: 16px 32px;
        border-radius: 12px;
        z-index: 10000;
        font-weight: 600;
        font-size: 16px;
        box-shadow: 0 8px 25px rgba(76, 175, 80, 0.4);
        animation: slideInRight 0.4s ease-out;
        border: 2px solid white;
    `;
    notification.innerHTML = '<i class="fas fa-heart"></i> Like sent!';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

// Utility Functions
function showDemo() {
    const demoModal = document.createElement('div');
    demoModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(20px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: modalFadeIn 0.3s ease;
    `;
    
    demoModal.innerHTML = `
        <div style="
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(25px);
            border: 2px solid rgba(233, 30, 99, 0.2);
            border-radius: 12px;
            padding: 40px;
            text-align: center;
            color: #333;
            max-width: 500px;
            box-shadow: 0 25px 60px rgba(233, 30, 99, 0.3);
        ">
            <h2 style="font-size: 32px; margin-bottom: 20px; background: linear-gradient(135deg, #e91e63, #f06292); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">🎬 Demo Coming Soon!</h2>
            <p style="font-size: 18px; margin-bottom: 30px; color: #666;">Experience the future of virtual dating in our interactive demo!</p>
            <button onclick="this.closest('[style*=fixed]').remove()" style="
                background: linear-gradient(135deg, #e91e63, #f06292);
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                font-size: 16px;
                box-shadow: 0 8px 25px rgba(233, 30, 99, 0.3);
            ">Close</button>
        </div>
    `;
    
    document.body.appendChild(demoModal);
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        currentSection = 'landing';
        profileStep = 1;
        selectedInterests = [];
        navigationHistory = [];
        showSection('landing');
    }
}

function showLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.classList.remove('hidden');
    }
}

function hideLoadingOverlay() {
    setTimeout(() => {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }
    }, 1000);
}

// Add dynamic CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes celebrationFade {
        from {
            opacity: 0;
            transform: scale(0.8);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);