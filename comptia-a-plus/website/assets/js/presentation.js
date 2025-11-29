// Presentation Mode JavaScript - Full Screen PowerPoint Style
class PresentationMode {
    constructor() {
        this.slides = [];
        this.currentSlide = 0;
        this.isActive = false;
        this.chapterData = null;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.isActive) return;
            
            switch(e.key) {
                case 'ArrowRight':
                case ' ':
                case 'PageDown':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                case 'PageUp':
                    e.preventDefault();
                    this.prevSlide();
                    break;
                case 'Escape':
                    e.preventDefault();
                    this.exitPresentation();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.slides.length - 1);
                    break;
            }
        });
        
        // Prevent context menu in presentation mode
        document.addEventListener('contextmenu', (e) => {
            if (this.isActive) {
                e.preventDefault();
            }
        });
    }
    
    async startPresentation(chapterNumber) {
        try {
            this.showLoading();
            
            // Parse chapter content
            await this.parseChapterContent(chapterNumber);
            
            // Create presentation UI
            this.createPresentationUI();
            
            // Show first slide
            this.currentSlide = 0;
            this.displaySlide();
            
            this.isActive = true;
            this.hideLoading();
            
        } catch (error) {
            console.error('Error starting presentation:', error);
            this.hideLoading();
            alert('Error loading presentation. Please try again.');
        }
    }
    
    showLoading() {
        const loading = document.createElement('div');
        loading.className = 'presentation-loading';
        loading.id = 'presentationLoading';
        loading.innerHTML = `
            <div class="loading-spinner"></div>
            <div class="loading-text">Loading Presentation...</div>
        `;
        document.body.appendChild(loading);
    }
    
    hideLoading() {
        const loading = document.getElementById('presentationLoading');
        if (loading) {
            loading.remove();
        }
    }
    
    async parseChapterContent(chapterNumber) {
        // Get chapter content from the current page or fetch it
        let content;
        
        if (window.location.pathname.includes(`/chapter/${chapterNumber.toString().padStart(3, '0')}/`)) {
            // We're on the chapter page, parse current content
            content = this.parseCurrentPageContent();
        } else {
            // Need to fetch the chapter content
            content = await this.fetchChapterContent(chapterNumber);
        }
        
        this.chapterData = content;
        this.slides = this.createSlidesFromContent(content);
    }
    
    parseCurrentPageContent() {
        const chapterPage = document.querySelector('.chapter-page');
        if (!chapterPage) return null;
        
        const title = chapterPage.querySelector('.chapter-title')?.textContent || 'Chapter';
        const subtitle = chapterPage.querySelector('.chapter-subtitle')?.textContent || '';
        
        const sections = [];
        // Look for both .content-section and .content-block patterns
        const contentSections = chapterPage.querySelectorAll('.content-section, .content-block');
        
        contentSections.forEach(section => {
            const sectionTitle = section.querySelector('h2, .section-title')?.textContent || '';
            const subsections = [];
            
            // Check if this section uses .subsection divs (Chapter 17 style)
            const subsectionDivs = section.querySelectorAll('.subsection');
            
            if (subsectionDivs.length > 0) {
                // Handle Chapter 17 style with .subsection divs
                subsectionDivs.forEach(subsectionDiv => {
                    const subsectionTitle = subsectionDiv.querySelector('h3')?.textContent || '';
                    const content = [];
                    
                    // Parse content within each subsection
                    const elements = Array.from(subsectionDiv.children);
                    elements.forEach(element => {
                        this.parseContentElement(element, content);
                    });
                    
                    subsections.push({
                        title: subsectionTitle,
                        content: content
                    });
                });
            } else {
                // Handle traditional style (other chapters)
                const elements = Array.from(section.children);
                let currentSubsection = null;
                
                elements.forEach(element => {
                    const tagName = element.tagName.toLowerCase();
                    
                    if (tagName === 'h2') {
                        // Skip, already got this as section title
                        return;
                    } else if (tagName === 'h3') {
                        // New subsection
                        if (currentSubsection) {
                            subsections.push(currentSubsection);
                        }
                        currentSubsection = {
                            title: element.textContent,
                            content: []
                        };
                    } else {
                        // Parse other content elements
                        if (!currentSubsection) {
                            currentSubsection = { title: '', content: [] };
                        }
                        this.parseContentElement(element, currentSubsection.content);
                    }
                });
                
                // Add the last subsection
                if (currentSubsection) {
                    subsections.push(currentSubsection);
                }
            }
            
            sections.push({
                title: sectionTitle,
                subsections: subsections
            });
        });
        
        return {
            title,
            subtitle,
            sections
        };
    }

    parseContentElement(element, contentArray) {
        const tagName = element.tagName.toLowerCase();
        
        if (tagName === 'h3') {
            // Skip h3 as it's handled as subsection title
            return;
        } else if (tagName === 'h4') {
            // Heading within content
            contentArray.push({
                type: 'heading',
                text: element.textContent
            });
        } else if (tagName === 'p') {
            // Paragraph
            contentArray.push({
                type: 'paragraph',
                text: element.textContent
            });
        } else if (tagName === 'ul' || tagName === 'ol') {
            // List
            const listItems = Array.from(element.querySelectorAll('li')).map(li => li.textContent);
            contentArray.push({
                type: 'list',
                items: listItems,
                ordered: tagName === 'ol'
            });
        } else if (element.classList.contains('highlight-box')) {
            // Highlight box
            contentArray.push({
                type: 'highlight',
                text: element.textContent
            });
        } else if (element.classList.contains('example-box')) {
            // Example box
            contentArray.push({
                type: 'example',
                text: element.textContent
            });
        } else if (element.classList.contains('warning-box')) {
            // Warning box
            contentArray.push({
                type: 'warning',
                text: element.textContent
            });
        } else if (element.classList.contains('info-box')) {
            // Info box
            contentArray.push({
                type: 'info',
                text: element.textContent
            });
        } else if (tagName === 'table') {
            // Table
            contentArray.push({
                type: 'table',
                html: element.outerHTML
            });
        }
    }
    
    async fetchChapterContent(chapterNumber) {
        // This would fetch content from another chapter if needed
        // For now, we'll work with current page content
        return this.parseCurrentPageContent();
    }
    
    createSlidesFromContent(content) {
        const slides = [];
        
        // Title slide
        slides.push({
            type: 'title',
            title: content.title,
            subtitle: content.subtitle
        });
        
        // Process each section
        content.sections.forEach(section => {
            // Section title slide
            slides.push({
                type: 'section-title',
                title: section.title,
                subsections: section.subsections.map(sub => sub.title).filter(title => title)
            });
            
            // Process each subsection
            section.subsections.forEach(subsection => {
                if (subsection.title) {
                    // Subsection title slide
                    slides.push({
                        type: 'subsection-title',
                        title: subsection.title
                    });
                }
                
                // Group content into slides (3-4 items per slide)
                const contentGroups = this.groupContent(subsection.content);
                contentGroups.forEach(group => {
                    slides.push({
                        type: 'content',
                        items: group
                    });
                });
            });
        });
        
        return slides;
    }
    
    groupContent(content) {
        const groups = [];
        let currentGroup = [];
        
        content.forEach(item => {
            currentGroup.push(item);
            
            // Start new group after 3-4 items or after certain types
            if (currentGroup.length >= 4 || 
                item.type === 'highlight' || 
                item.type === 'example' ||
                (item.type === 'list' && item.items.length > 5)) {
                groups.push([...currentGroup]);
                currentGroup = [];
            }
        });
        
        // Add remaining items
        if (currentGroup.length > 0) {
            groups.push(currentGroup);
        }
        
        return groups;
    }
    
    createPresentationUI() {
        const presentation = document.createElement('div');
        presentation.className = 'presentation-mode';
        presentation.id = 'presentationMode';
        
        presentation.innerHTML = `
            <div class="presentation-header">
                <div class="presentation-title">${this.chapterData.title}</div>
                <div class="presentation-controls">
                    <div class="presentation-progress">
                        <span id="currentSlideNum">1</span> / <span id="totalSlides">${this.slides.length}</span>
                    </div>
                    <button class="presentation-exit" onclick="presentationMode.exitPresentation()">
                        <i class="fas fa-times"></i> Exit
                    </button>
                </div>
            </div>
            
            <div class="presentation-content">
                <div class="presentation-navigation presentation-nav-left" onclick="presentationMode.prevSlide()">
                    <i class="fas fa-chevron-left"></i>
                </div>
                
                <div class="presentation-slide" id="presentationSlide">
                    <!-- Slide content will be inserted here -->
                </div>
                
                <div class="presentation-navigation presentation-nav-right" onclick="presentationMode.nextSlide()">
                    <i class="fas fa-chevron-right"></i>
                </div>
            </div>
            
            <div class="presentation-footer">
                <div class="presentation-help">
                    <kbd>←</kbd> <kbd>→</kbd> Navigate | <kbd>Space</kbd> Next | <kbd>Esc</kbd> Exit | <kbd>Home</kbd> First | <kbd>End</kbd> Last
                </div>
            </div>
        `;
        
        document.body.appendChild(presentation);
        
        // Disable scrolling on body
        document.body.style.overflow = 'hidden';
    }
    
    displaySlide() {
        const slideContainer = document.getElementById('presentationSlide');
        const slide = this.slides[this.currentSlide];
        
        // Add transition out animation
        slideContainer.classList.add('slide-transition-out');
        
        setTimeout(() => {
            slideContainer.innerHTML = this.renderSlide(slide);
            slideContainer.classList.remove('slide-transition-out');
            
            // Update progress
            document.getElementById('currentSlideNum').textContent = this.currentSlide + 1;
        }, 200);
    }
    
    renderSlide(slide) {
        switch (slide.type) {
            case 'title':
                return `
                    <div class="section-transition-slide">
                        <div class="slide-section-title">${slide.title}</div>
                        <div class="section-subtitle">${slide.subtitle}</div>
                    </div>
                `;
                
            case 'section-title':
                const overviewItems = slide.subsections.map(sub => 
                    `<div class="overview-item">${sub}</div>`
                ).join('');
                
                return `
                    <div class="section-transition-slide">
                        <div class="slide-section-title">${slide.title}</div>
                        <div class="section-overview">
                            ${overviewItems}
                        </div>
                    </div>
                `;
                
            case 'subsection-title':
                return `
                    <div class="section-transition-slide">
                        <div class="slide-subsection-title">${slide.title}</div>
                    </div>
                `;
                
            case 'content':
                return this.renderContentSlide(slide.items);
                
            default:
                return '<div class="slide-paragraph">Unknown slide type</div>';
        }
    }
    
    renderContentSlide(items) {
        let html = '';
        
        items.forEach(item => {
            switch (item.type) {
                case 'heading':
                    html += `<div class="slide-heading">${this.formatText(item.text)}</div>`;
                    break;
                    
                case 'paragraph':
                    html += `<div class="slide-paragraph">${this.formatText(item.text)}</div>`;
                    break;
                    
                case 'list':
                    const listTag = item.ordered ? 'ol' : 'ul';
                    const listItems = item.items.map(listItem => 
                        `<li>${this.formatText(listItem)}</li>`
                    ).join('');
                    html += `
                        <div class="slide-list">
                            <${listTag}>${listItems}</${listTag}>
                        </div>
                    `;
                    break;
                    
                case 'highlight':
                    html += `<div class="slide-highlight">${this.formatText(item.text)}</div>`;
                    break;
                    
                case 'example':
                    html += `<div class="slide-example">${this.formatText(item.text)}</div>`;
                    break;
            }
        });
        
        return html;
    }
    
    formatText(text) {
        // Bold text
        text = text.replace(/\*\*(.*?)\*\*/g, '<span class="slide-strong">$1</span>');
        text = text.replace(/__(.*?)__/g, '<span class="slide-strong">$1</span>');
        
        // Handle "Strong:" patterns
        text = text.replace(/^([^:]+:)/gm, '<span class="slide-strong">$1</span>');
        
        return text;
    }
    
    nextSlide() {
        if (this.currentSlide < this.slides.length - 1) {
            this.currentSlide++;
            this.displaySlide();
        }
    }
    
    prevSlide() {
        if (this.currentSlide > 0) {
            this.currentSlide--;
            this.displaySlide();
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber >= 0 && slideNumber < this.slides.length) {
            this.currentSlide = slideNumber;
            this.displaySlide();
        }
    }
    
    exitPresentation() {
        const presentation = document.getElementById('presentationMode');
        if (presentation) {
            presentation.remove();
        }
        
        // Re-enable scrolling
        document.body.style.overflow = '';
        
        this.isActive = false;
        this.slides = [];
        this.currentSlide = 0;
        this.chapterData = null;
    }
}

// Global presentation mode instance
let presentationMode;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    presentationMode = new PresentationMode();
});

// Global function to start presentation
function startChapterPresentation(chapterNumber) {
    if (presentationMode) {
        presentationMode.startPresentation(chapterNumber);
    }
}