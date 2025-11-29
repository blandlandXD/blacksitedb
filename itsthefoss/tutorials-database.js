// tutorials-database.js - Tutorial Database Structure
// This would typically be replaced with a real database (MongoDB, PostgreSQL, etc.)

const tutorialsDatabase = {
    // Database Schema Definition
    schema: {
        tutorial: {
            id: "string (unique identifier)",
            title: "string (tutorial title with emoji)",
            slug: "string (URL-friendly version of title)",
            category: "string (main category)",
            subcategory: "string (optional subcategory)",
            difficulty: "string (🟢 Beginner, 🟡 Intermediate, 🔴 Advanced, ⚫ Expert)",
            difficultyLevel: "string (beginner|intermediate|advanced|expert)",
            readTime: "string (estimated reading time)",
            viewCount: "number (total views)",
            likeCount: "number (total likes)",
            author: {
                name: "string",
                avatar: "string (URL to avatar image)",
                bio: "string (short author bio)",
                socialLinks: "object (Twitter, GitHub, etc.)"
            },
            publishedDate: "date",
            lastUpdated: "date",
            description: "string (short description for cards and SEO)",
            metaDescription: "string (SEO meta description)",
            keywords: "array (SEO keywords)",
            tags: "array (technology tags)",
            featured: "boolean (featured tutorial)",
            status: "string (draft|published|archived)",
            content: "string (HTML content)",
            tableOfContents: "array (auto-generated from headings)",
            estimatedCompletionTime: "string (time to complete tutorial)",
            prerequisites: "array (required knowledge/tools)",
            learningObjectives: "array (what readers will learn)",
            relatedTutorials: "array (related tutorial IDs)",
            codeRepository: "string (GitHub repo URL if applicable)",
            downloadableResources: "array (files, templates, etc.)",
            comments: "array (user comments - if implementing)",
            ratings: "object (user ratings summary)"
        }
    },

    // Sample Tutorial Entries
    tutorials: {
        'android-app-kotlin': {
            id: 'android-app-kotlin',
            title: '🤖 Build Your First Android App with Kotlin',
            slug: 'build-first-android-app-kotlin',
            category: 'Android Development',
            subcategory: 'Mobile Apps',
            difficulty: '🟢 Beginner',
            difficultyLevel: 'beginner',
            readTime: '45 min read',
            viewCount: 12547,
            likeCount: 892,
            author: {
                name: 'Alex Chen',
                avatar: '/images/authors/alex-chen.jpg',
                bio: 'Senior Android Developer with 8+ years experience',
                socialLinks: {
                    twitter: '@alexchen_dev',
                    github: 'alexchen-dev',
                    linkedin: 'alexchen-android'
                }
            },
            publishedDate: '2025-10-15',
            lastUpdated: '2025-10-29',
            description: 'Complete beginner\'s guide to creating an Android app from scratch using Android Studio and Kotlin. Includes UI design, basic functionality, and publishing tips.',
            metaDescription: 'Learn Android development with Kotlin. Step-by-step tutorial for beginners to build their first Android app using Android Studio.',
            keywords: ['Android development', 'Kotlin tutorial', 'Android Studio', 'mobile app development', 'beginner Android'],
            tags: ['Kotlin', 'Android Studio', 'Mobile Development', 'Beginner Friendly'],
            featured: true,
            status: 'published',
            estimatedCompletionTime: '2-3 hours',
            prerequisites: [
                'Basic programming knowledge (any language)',
                'Computer with 8GB+ RAM',
                'Stable internet connection'
            ],
            learningObjectives: [
                'Set up Android Studio development environment',
                'Create your first Android project',
                'Understand Android project structure',
                'Build basic UI with XML layouts',
                'Write Kotlin code for app functionality',
                'Run app on emulator or device'
            ],
            codeRepository: 'https://github.com/itsjustfoss/tutorials/android-kotlin-first-app',
            downloadableResources: [
                {
                    name: 'Complete Project Files',
                    url: '/downloads/android-kotlin-first-app.zip',
                    size: '2.3 MB'
                },
                {
                    name: 'Android Studio Setup Guide PDF',
                    url: '/downloads/android-studio-setup.pdf',
                    size: '1.8 MB'
                }
            ],
            relatedTutorials: ['react-typescript', 'linux-commands', 'vscode-setup'],
            content: `<!-- HTML content would go here -->`,
            ratings: {
                average: 4.8,
                totalRatings: 234,
                breakdown: {
                    5: 180,
                    4: 35,
                    3: 12,
                    2: 4,
                    1: 3
                }
            }
        },

        'react-typescript': {
            id: 'react-typescript',
            title: '⚛️ React + TypeScript: Modern Web App Development',
            slug: 'react-typescript-modern-web-development',
            category: 'Web Development',
            subcategory: 'Frontend Frameworks',
            difficulty: '🟡 Intermediate',
            difficultyLevel: 'intermediate',
            readTime: '1h 20min read',
            viewCount: 8234,
            likeCount: 567,
            author: {
                name: 'Sarah Johnson',
                avatar: '/images/authors/sarah-johnson.jpg',
                bio: 'Full-stack developer and React specialist',
                socialLinks: {
                    twitter: '@sarahcodes',
                    github: 'sarah-codes',
                    website: 'https://sarahcodes.dev'
                }
            },
            publishedDate: '2025-10-22',
            lastUpdated: '2025-10-25',
            description: 'Learn to build scalable web applications using React with TypeScript, including state management, API integration, and deployment strategies.',
            metaDescription: 'Master React with TypeScript in this comprehensive tutorial. Learn state management, API integration, and modern deployment strategies.',
            keywords: ['React TypeScript', 'React tutorial', 'TypeScript web development', 'modern JavaScript', 'frontend development'],
            tags: ['React', 'TypeScript', 'API Integration', 'State Management'],
            featured: false,
            status: 'published',
            estimatedCompletionTime: '4-5 hours',
            prerequisites: [
                'JavaScript ES6+ knowledge',
                'Basic React understanding',
                'HTML/CSS proficiency',
                'Node.js installed'
            ],
            learningObjectives: [
                'Set up React project with TypeScript',
                'Create type-safe React components',
                'Implement proper state management',
                'Integrate with REST APIs',
                'Deploy to production'
            ],
            codeRepository: 'https://github.com/itsjustfoss/tutorials/react-typescript-app',
            downloadableResources: [
                {
                    name: 'Starter Template',
                    url: '/downloads/react-ts-starter.zip',
                    size: '245 KB'
                },
                {
                    name: 'TypeScript Cheat Sheet',
                    url: '/downloads/typescript-cheatsheet.pdf',
                    size: '892 KB'
                }
            ],
            relatedTutorials: ['android-app-kotlin', 'linux-commands', 'microservices-docker'],
            content: `<!-- HTML content would go here -->`,
            ratings: {
                average: 4.6,
                totalRatings: 156,
                breakdown: {
                    5: 98,
                    4: 42,
                    3: 12,
                    2: 3,
                    1: 1
                }
            }
        },

        'linux-commands': {
            id: 'linux-commands',
            title: '🐧 Linux Terminal Mastery: Essential Commands',
            slug: 'linux-terminal-mastery-essential-commands',
            category: 'Linux',
            subcategory: 'System Administration',
            difficulty: '🟢 Beginner',
            difficultyLevel: 'beginner',
            readTime: '35 min read',
            viewCount: 15723,
            likeCount: 1204,
            author: {
                name: 'Marcus Rodriguez',
                avatar: '/images/authors/marcus-rodriguez.jpg',
                bio: 'Linux system administrator and DevOps engineer',
                socialLinks: {
                    twitter: '@linuxmarcus',
                    github: 'marcus-linux',
                    blog: 'https://linuxmastery.dev'
                }
            },
            publishedDate: '2025-10-20',
            lastUpdated: '2025-10-27',
            description: 'Master the Linux command line with this comprehensive guide covering file operations, text processing, system monitoring, and productivity tips.',
            metaDescription: 'Complete Linux terminal tutorial for beginners. Learn essential commands, file operations, and system administration basics.',
            keywords: ['Linux commands', 'terminal tutorial', 'bash commands', 'Linux beginner', 'command line'],
            tags: ['Command Line', 'File Operations', 'System Admin', 'Productivity'],
            featured: false,
            status: 'published',
            estimatedCompletionTime: '1-2 hours',
            prerequisites: [
                'Basic computer knowledge',
                'Access to Linux system or WSL',
                'Basic understanding of file systems'
            ],
            learningObjectives: [
                'Navigate Linux file system efficiently',
                'Perform file and directory operations',
                'Use text processing commands',
                'Monitor system resources',
                'Create and manage shell scripts'
            ],
            codeRepository: 'https://github.com/itsjustfoss/tutorials/linux-commands',
            downloadableResources: [
                {
                    name: 'Linux Commands Reference Card',
                    url: '/downloads/linux-commands-reference.pdf',
                    size: '1.2 MB'
                },
                {
                    name: 'Practice Scripts Collection',
                    url: '/downloads/linux-practice-scripts.zip',
                    size: '156 KB'
                }
            ],
            relatedTutorials: ['vscode-setup', 'microservices-docker', 'android-app-kotlin'],
            content: `<!-- HTML content would go here -->`,
            ratings: {
                average: 4.9,
                totalRatings: 445,
                breakdown: {
                    5: 378,
                    4: 52,
                    3: 11,
                    2: 3,
                    1: 1
                }
            }
        },

        'microservices-docker': {
            id: 'microservices-docker',
            title: '🚀 Microservices Architecture with Docker & Kubernetes',
            slug: 'microservices-architecture-docker-kubernetes',
            category: 'Programming',
            subcategory: 'DevOps & Architecture',
            difficulty: '🔴 Advanced',
            difficultyLevel: 'advanced',
            readTime: '2h 15min read',
            viewCount: 4321,
            likeCount: 298,
            author: {
                name: 'Jennifer Liu',
                avatar: '/images/authors/jennifer-liu.jpg',
                bio: 'Cloud architect and microservices expert',
                socialLinks: {
                    twitter: '@jenliu_cloud',
                    github: 'jenliu-cloud',
                    linkedin: 'jennifer-liu-cloud'
                }
            },
            publishedDate: '2025-10-18',
            lastUpdated: '2025-10-25',
            description: 'Design and deploy scalable microservices using containerization, orchestration, service mesh, and monitoring in production environments.',
            metaDescription: 'Advanced tutorial on microservices architecture using Docker and Kubernetes. Learn containerization, orchestration, and production deployment.',
            keywords: ['microservices', 'Docker tutorial', 'Kubernetes', 'containerization', 'cloud architecture'],
            tags: ['Docker', 'Kubernetes', 'Microservices', 'DevOps'],
            featured: false,
            status: 'published',
            estimatedCompletionTime: '6-8 hours',
            prerequisites: [
                'Strong programming background',
                'Understanding of web services',
                'Basic Docker knowledge',
                'Linux command line proficiency',
                'API design experience'
            ],
            learningObjectives: [
                'Design microservices architecture',
                'Containerize applications with Docker',
                'Deploy with Kubernetes',
                'Implement service mesh',
                'Set up monitoring and logging',
                'Handle service communication'
            ],
            codeRepository: 'https://github.com/itsjustfoss/tutorials/microservices-k8s',
            downloadableResources: [
                {
                    name: 'Microservices Architecture Diagrams',
                    url: '/downloads/microservices-diagrams.zip',
                    size: '3.4 MB'
                },
                {
                    name: 'Kubernetes Configuration Files',
                    url: '/downloads/k8s-configs.zip',
                    size: '567 KB'
                },
                {
                    name: 'Docker Compose Examples',
                    url: '/downloads/docker-compose-examples.zip',
                    size: '234 KB'
                }
            ],
            relatedTutorials: ['linux-commands', 'react-typescript', 'security-web-app'],
            content: `<!-- HTML content would go here -->`,
            ratings: {
                average: 4.7,
                totalRatings: 89,
                breakdown: {
                    5: 62,
                    4: 21,
                    3: 4,
                    2: 1,
                    1: 1
                }
            }
        }
    },

    // Database Operations (would be replaced with real database queries)
    operations: {
        // Get all tutorials
        getAllTutorials: () => {
            return Object.values(tutorialsDatabase.tutorials);
        },

        // Get tutorial by ID
        getTutorialById: (id) => {
            return tutorialsDatabase.tutorials[id] || null;
        },

        // Get tutorials by category
        getTutorialsByCategory: (category) => {
            return Object.values(tutorialsDatabase.tutorials)
                .filter(tutorial => tutorial.category === category);
        },

        // Get tutorials by difficulty
        getTutorialsByDifficulty: (difficulty) => {
            return Object.values(tutorialsDatabase.tutorials)
                .filter(tutorial => tutorial.difficultyLevel === difficulty);
        },

        // Get featured tutorials
        getFeaturedTutorials: () => {
            return Object.values(tutorialsDatabase.tutorials)
                .filter(tutorial => tutorial.featured);
        },

        // Search tutorials
        searchTutorials: (query) => {
            const searchTerm = query.toLowerCase();
            return Object.values(tutorialsDatabase.tutorials)
                .filter(tutorial => 
                    tutorial.title.toLowerCase().includes(searchTerm) ||
                    tutorial.description.toLowerCase().includes(searchTerm) ||
                    tutorial.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                    tutorial.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm))
                );
        },

        // Get related tutorials
        getRelatedTutorials: (tutorialId) => {
            const tutorial = tutorialsDatabase.tutorials[tutorialId];
            if (!tutorial) return [];
            
            return tutorial.relatedTutorials.map(id => 
                tutorialsDatabase.tutorials[id]
            ).filter(Boolean);
        },

        // Increment view count
        incrementViewCount: (tutorialId) => {
            if (tutorialsDatabase.tutorials[tutorialId]) {
                tutorialsDatabase.tutorials[tutorialId].viewCount++;
            }
        },

        // Add rating
        addRating: (tutorialId, rating) => {
            const tutorial = tutorialsDatabase.tutorials[tutorialId];
            if (tutorial && rating >= 1 && rating <= 5) {
                tutorial.ratings.breakdown[rating]++;
                tutorial.ratings.totalRatings++;
                
                // Recalculate average
                const total = Object.entries(tutorial.ratings.breakdown)
                    .reduce((sum, [stars, count]) => sum + (parseInt(stars) * count), 0);
                tutorial.ratings.average = (total / tutorial.ratings.totalRatings).toFixed(1);
            }
        }
    },

    // API Endpoints (for reference)
    apiEndpoints: {
        GET: {
            '/api/tutorials': 'Get all tutorials',
            '/api/tutorials/:id': 'Get specific tutorial',
            '/api/tutorials/category/:category': 'Get tutorials by category',
            '/api/tutorials/difficulty/:level': 'Get tutorials by difficulty',
            '/api/tutorials/featured': 'Get featured tutorials',
            '/api/tutorials/search?q=:query': 'Search tutorials'
        },
        POST: {
            '/api/tutorials': 'Create new tutorial (admin only)',
            '/api/tutorials/:id/view': 'Increment view count',
            '/api/tutorials/:id/rate': 'Add rating'
        },
        PUT: {
            '/api/tutorials/:id': 'Update tutorial (admin only)'
        },
        DELETE: {
            '/api/tutorials/:id': 'Delete tutorial (admin only)'
        }
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = tutorialsDatabase;
}