/**
 * BioTools - Global UI Scripts
 * Handles scrolling effects and common components
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Scroll Effect
    const header = document.querySelector('.main-header');
    
    if (header) {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();
    }

    // 2. Mobile Menu
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.main-nav');

    if (mobileBtn && nav) {
        mobileBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = mobileBtn.querySelector('ion-icon');
            if (icon) {
                icon.name = nav.classList.contains('active') ? 'close-outline' : 'menu-outline';
            }
        });
    }

    // 3. Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                if (nav) nav.classList.remove('active');
                
                const offset = 80; 
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. FAQ Accordion Toggle
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other items
                faqItems.forEach(otherItem => otherItem.classList.remove('active'));
                
                // Toggle current
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // 5. Global Sharing Functionality
    window.sharePage = function(platform) {
        const url = window.location.href;
        const title = document.title;
        
        // Dynamic message based on page type
        let text = `Confira esta ferramenta no BioTools: ${title}`;
        
        if (url.includes('calculadora-')) {
            text = `Calculei meus dados no BioTools e o resultado foi incrível! Confira esta calculadora: ${title}`;
        } else if (url.includes('artigo-')) {
            text = `Leitura muito importante sobre saúde e performance que encontrei no BioTools: ${title}`;
        }

        let shareUrl = '';

        switch (platform) {
            case 'whatsapp':
                shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + ' ' + url)}`;
                break;
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
                break;
            case 'instagram':
                // Instagram doesn't support direct URL sharing for posts/stories via web
                // Strategy: Copy link and alert the user with a "How to post" guide
                navigator.clipboard.writeText(url).then(() => {
                    alert('Link copiado! 📸\n\nPara compartilhar no Instagram:\n1. Abra seus Stories\n2. Tire uma foto ou print do seu resultado\n3. Use a figurinha de "LINK" e cole este endereço!');
                });
                return;
            case 'native':
                if (navigator.share) {
                    navigator.share({
                        title: title,
                        text: text,
                        url: url
                    }).catch(console.error);
                } else {
                    navigator.clipboard.writeText(url).then(() => {
                        alert('Link copiado para a área de transferência!');
                    });
                }
                return;
        }

        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    };
});
