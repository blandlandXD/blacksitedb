// Main JavaScript functionality for CompTIA A+ Tutorial Website
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initializeSearch();
    initializeVideoMode();
    initializeVideoPrompts();
    initializeNavigation();
    initializeResponsiveFeatures();
    
    // Search functionality
    function initializeSearch() {
        const searchToggle = document.getElementById('searchToggle');
        const searchBar = document.getElementById('searchBar');
        const searchInput = document.getElementById('searchInput');
        
        if (searchToggle && searchBar) {
            searchToggle.addEventListener('click', function() {
                searchBar.classList.toggle('active');
                if (searchBar.classList.contains('active')) {
                    searchInput.focus();
                }
            });
            
            // Close search when clicking outside
            document.addEventListener('click', function(e) {
                if (!searchBar.contains(e.target) && !searchToggle.contains(e.target)) {
                    searchBar.classList.remove('active');
                }
            });
            
            // Search functionality
            if (searchInput) {
                searchInput.addEventListener('input', function() {
                    const query = this.value.toLowerCase().trim();
                    performSearch(query);
                });
                
                searchInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        const query = this.value.toLowerCase().trim();
                        if (query) {
                            performSearch(query);
                        }
                    }
                });
            }
        }
    }
    
    // Perform search across the website
    function performSearch(query) {
        if (!query) return;
        
        // Search terms mapping to pages
        const searchMapping = {
            'troubleshooting': '/chapter/001/index.html',
            'problem solving': '/chapter/001/index.html',
            'it support': '/chapter/001/index.html',
            'support professional': '/chapter/001/index.html',
            'hardware': '/chapter/002/index.html',
            'motherboard': '/chapter/002/index.html',
            'connectors': '/chapter/002/index.html',
            'usb': '/chapter/002/index.html',
            'sata': '/chapter/002/index.html',
            'pci': '/chapter/002/index.html',
            'pcie': '/chapter/002/index.html',
            'display': '/chapter/002/index.html',
            'hdmi': '/chapter/002/index.html',
            'displayport': '/chapter/002/index.html',
            'thunderbolt': '/chapter/002/index.html',
            'installation': '/chapter/002/index.html',
            'graphics': '/chapter/002/index.html',
            'power': '/chapter/002/index.html',
            'memory': '/chapter/002/index.html',
            'cpu': '/chapter/002/index.html',
            'socket': '/chapter/002/index.html'
        };
        
        // Find matching pages
        const matches = [];
        for (const [term, page] of Object.entries(searchMapping)) {
            if (term.includes(query) || query.includes(term)) {
                matches.push({ term, page });
            }
        }
        
        if (matches.length > 0) {
            // Navigate to the first match
            const basePath = window.location.pathname.includes('/chapter/') ? '../..' : '.';
            window.location.href = basePath + matches[0].page;
        } else {
            // Show search results modal or alert
            showSearchResults(query);
        }
    }
    
    // Show search results
    function showSearchResults(query) {
        alert(`No specific results found for "${query}". Try searching for terms like "troubleshooting", "hardware", "motherboard", "USB", "SATA", or "PCI".`);
    }
    
    // Video mode functionality
    function initializeVideoMode() {
        const videoModeToggle = document.getElementById('videoModeToggle');
        const body = document.body;
        
        if (videoModeToggle) {
            // Check for saved video mode preference
            const isVideoMode = localStorage.getItem('videoMode') === 'true';
            if (isVideoMode) {
                body.classList.add('video-mode');
                videoModeToggle.innerHTML = '<i class="fas fa-video"></i> Exit Video Mode';
            }
            
            videoModeToggle.addEventListener('click', function() {
                body.classList.toggle('video-mode');
                const isActive = body.classList.contains('video-mode');
                
                // Update button text
                this.innerHTML = isActive ? 
                    '<i class="fas fa-video"></i> Exit Video Mode' : 
                    '<i class="fas fa-video"></i> Video Mode';
                
                // Save preference
                localStorage.setItem('videoMode', isActive);
                
                // Show notification
                showNotification(isActive ? 
                    'Video mode enabled - Enhanced formatting for video recording' : 
                    'Video mode disabled - Normal reading view restored'
                );
            });
        }
    }
    
    // Video prompts functionality
    function initializeVideoPrompts() {
        const videoPromptBtns = document.querySelectorAll('.video-prompt-btn');
        const modal = document.getElementById('videoPromptModal');
        const modalClose = document.getElementById('modalClose');
        const modalBody = document.getElementById('modalBody');
        
        if (videoPromptBtns.length > 0 && modal) {
            videoPromptBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const chapter = this.getAttribute('data-chapter');
                    showVideoPrompts(chapter, modalBody);
                    modal.classList.add('active');
                });
            });
            
            // Close modal
            if (modalClose) {
                modalClose.addEventListener('click', function() {
                    modal.classList.remove('active');
                });
            }
            
            // Close modal when clicking outside
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
            
            // Close modal with Escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && modal.classList.contains('active')) {
                    modal.classList.remove('active');
                }
            });
        }
    }
    
    // Show video prompts for specific chapter
    function showVideoPrompts(chapter, container) {
        const prompts = getVideoPrompts(chapter);
        
        let html = `
            <div class="video-prompt-content">
                <h4><i class="fas fa-video"></i> Chapter ${chapter} Video Content Guide</h4>
                <div class="prompt-sections">
        `;
        
        prompts.forEach(section => {
            html += `
                <div class="prompt-section">
                    <h5>${section.title}</h5>
                    <ul>
            `;
            section.items.forEach(item => {
                html += `<li>${item}</li>`;
            });
            html += `
                    </ul>
                </div>
            `;
        });
        
        html += `
                </div>
                <div class="prompt-footer">
                    <p><strong>Tip:</strong> Use Video Mode for optimized formatting when recording content.</p>
                </div>
            </div>
        `;
        
        container.innerHTML = html;
    }
    
    // Get video prompts for specific chapters
    function getVideoPrompts(chapter) {
        const prompts = {
            '1': [
                {
                    title: 'Introduction & Overview',
                    items: [
                        'Welcome viewers and introduce the importance of IT support roles',
                        'Explain the variety and challenges in IT support work',
                        'Set expectations for systematic problem-solving approach'
                    ]
                },
                {
                    title: 'IT Support Professional Role',
                    items: [
                        'Describe daily responsibilities and variety of tasks',
                        'Use the server installation example to illustrate hands-on work',
                        'Emphasize the problem-solving and user interaction aspects'
                    ]
                },
                {
                    title: 'Essential Skills',
                    items: [
                        'Demonstrate analytical thinking with the power outage scenario',
                        'Show importance of communication through written proposal example',
                        'Discuss organization and tool management'
                    ]
                },
                {
                    title: 'Troubleshooting Framework',
                    items: [
                        'Walk through the 6-step CompTIA methodology',
                        'Emphasize problem identification and user questioning',
                        'Show theory development and testing process'
                    ]
                },
                {
                    title: 'Documentation & Best Practices',
                    items: [
                        'Stress importance of proper documentation',
                        'Explain preventive measures and follow-up',
                        'Summarize key takeaways for IT support success'
                    ]
                }
            ],
            '2': [
                {
                    title: 'Hardware Overview',
                    items: [
                        'Show desktop computer components and case access',
                        'Demonstrate proper ESD safety procedures',
                        'Explain internal vs external components'
                    ]
                },
                {
                    title: 'Connection Technologies',
                    items: [
                        'Show various USB connector types and evolution',
                        'Demonstrate SATA and power connections',
                        'Compare data transfer rates and capabilities'
                    ]
                },
                {
                    title: 'Display Technologies',
                    items: [
                        'Compare LCD, OLED, and Mini-LED technologies',
                        'Show HDMI vs DisplayPort capabilities',
                        'Explain resolution standards and refresh rates'
                    ]
                },
                {
                    title: 'Motherboard Components',
                    items: [
                        'Identify CPU sockets and memory slots',
                        'Show PCIe slots and expansion capabilities',
                        'Demonstrate proper motherboard installation'
                    ]
                },
                {
                    title: 'Expansion Cards',
                    items: [
                        'Show graphics card installation and features',
                        'Demonstrate sound and network card installation',
                        'Explain header connections and power requirements'
                    ]
                }
            ],
            '3': [
                {
                    title: 'Coming Soon',
                    items: [
                        'This chapter is under development',
                        'Future content will include comprehensive A+ topics',
                        'Check back for updates and additional materials'
                    ]
                }
            ]
        };
        
        return prompts[chapter] || [];
    }
    
    // Navigation enhancements
    function initializeNavigation() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Highlight current section in navigation
        highlightCurrentSection();
    }
    
    // Highlight current section
    function highlightCurrentSection() {
        const sections = document.querySelectorAll('.content-section');
        const navLinks = document.querySelectorAll('.chapter-nav a');
        
        function updateActiveSection() {
            let currentSection = '';
            
            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    currentSection = section.id;
                }
            });
            
            // Update navigation highlighting if needed
            navLinks.forEach(link => {
                if (link.getAttribute('href').includes(currentSection)) {
                    link.style.fontWeight = '600';
                } else {
                    link.style.fontWeight = '500';
                }
            });
        }
        
        // Update on scroll
        window.addEventListener('scroll', updateActiveSection);
        updateActiveSection(); // Initial call
    }
    
    // Responsive features
    function initializeResponsiveFeatures() {
        // Mobile menu handling
        handleMobileNavigation();
        
        // Table responsiveness
        makeTablesResponsive();
        
        // Image lazy loading
        implementLazyLoading();
    }
    
    // Mobile navigation
    function handleMobileNavigation() {
        const nav = document.querySelector('.nav');
        if (window.innerWidth <= 768 && nav) {
            nav.classList.add('mobile-nav');
        }
        
        window.addEventListener('resize', function() {
            const nav = document.querySelector('.nav');
            if (nav) {
                if (window.innerWidth <= 768) {
                    nav.classList.add('mobile-nav');
                } else {
                    nav.classList.remove('mobile-nav');
                }
            }
        });
    }
    
    // Make tables responsive
    function makeTablesResponsive() {
        const tables = document.querySelectorAll('table');
        tables.forEach(table => {
            const wrapper = document.createElement('div');
            wrapper.className = 'table-wrapper';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        });
    }
    
    // Lazy loading for images
    function implementLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // Show notification
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-info-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #48bb78;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            animation: slideInRight 0.3s ease;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .table-wrapper {
            overflow-x: auto;
            margin: 1rem 0;
        }
        
        .table-wrapper table {
            min-width: 100%;
        }
        
        .prompt-section {
            margin-bottom: 2rem;
        }
        
        .prompt-section h5 {
            color: #667eea;
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 0.5rem;
        }
        
        .prompt-section ul {
            list-style-type: none;
            padding: 0;
        }
        
        .prompt-section li {
            padding: 0.5rem 0;
            padding-left: 1.5rem;
            position: relative;
            color: #4a5568;
            line-height: 1.5;
        }
        
        .prompt-section li:before {
            content: "▶";
            color: #667eea;
            position: absolute;
            left: 0;
        }
        
        .prompt-footer {
            margin-top: 2rem;
            padding-top: 1rem;
            border-top: 1px solid #e2e8f0;
            background: #f7fafc;
            padding: 1rem;
            border-radius: 6px;
        }
        
        .video-prompt-content h4 {
            color: #1a202c;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
    `;
    document.head.appendChild(style);
    
    // Print functionality
    window.printChapter = function() {
        window.print();
    };
    
    // Export functionality (future enhancement)
    window.exportChapter = function(format) {
        showNotification(`Export to ${format} feature coming soon!`);
    };
    
    // Progress tracking (future enhancement)
    function trackProgress() {
        const currentPage = window.location.pathname;
        const visitedPages = JSON.parse(localStorage.getItem('visitedPages') || '[]');
        
        if (!visitedPages.includes(currentPage)) {
            visitedPages.push(currentPage);
            localStorage.setItem('visitedPages', JSON.stringify(visitedPages));
        }
    }
    
    trackProgress();
    
    console.log('CompTIA A+ Tutorial - Website loaded successfully!');
});