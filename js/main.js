/**
 * PropManage Pro - Next.js Aesthetic + Real Estate Cinematic Integration
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Floating Pill Navbar Scroll
    const initNavbar = () => {
        const navbar = document.querySelector('.navbar-geist');
        if (!navbar) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    };

    // 2. Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out',
            once: true,
            offset: 50
        });
    }

    // 3. Cinematic Hero Background Swiper
    if (typeof Swiper !== 'undefined' && document.querySelector('.background-swiper')) {
        new Swiper('.background-swiper', {
            loop: true,
            effect: 'fade', // beautiful cinema fade
            speed: 2000,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            allowTouchMove: false // it's just a background
        });
    }

    // 4. Initialize Swiper for Property Showcase
    if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-geist')) {
        new Swiper('.swiper-geist', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            speed: 600,
            breakpoints: {
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            }
        });
    }

    // 5. Functional Interactive Tabs (Features)
    const initFeatureTabs = () => {
        const buttons = document.querySelectorAll('.feature-nav-btn');
        const panes = document.querySelectorAll('.feature-pane');
        
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active from all
                buttons.forEach(b => b.classList.remove('active'));
                panes.forEach(p => p.classList.remove('active'));
                
                // Add active to current
                btn.classList.add('active');
                const targetId = btn.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });
    };

    // 6. Initialize ApexCharts (Imperial Navy Style)
    const initCharts = () => {
        const chartElement = document.querySelector("#investmentChart");
        if (chartElement && typeof ApexCharts !== 'undefined') {
            const options = {
                series: [{
                    name: 'Property Value',
                    data: [100, 115, 135, 148, 170, 195, 210]
                }],
                chart: {
                    height: 300,
                    type: 'area',
                    fontFamily: 'Inter, sans-serif',
                    toolbar: { show: false },
                    zoom: { enabled: false },
                    animations: {
                        enabled: true,
                        easing: 'easeinout',
                        speed: 800
                    }
                },
                colors: ['#1E3A5F'], // Navy theme
                dataLabels: { enabled: false },
                stroke: { curve: 'smooth', width: 2 },
                fill: {
                    type: 'gradient',
                    gradient: {
                        shadeIntensity: 1,
                        opacityFrom: 0.4,
                        opacityTo: 0.0,
                        stops: [0, 90]
                    }
                },
                xaxis: {
                    categories: ['2020', '2021', '2022', '2023', '2024', '2025', '2026'],
                    axisBorder: { show: false },
                    axisTicks: { show: false },
                    labels: { style: { colors: '#64748b', fontSize: '13px', fontWeight: 500 } }
                },
                yaxis: {
                    labels: { 
                        style: { colors: '#64748b', fontSize: '13px', fontWeight: 500 },
                        formatter: (value) => "$" + value + "k" 
                    }
                },
                grid: {
                    borderColor: '#f1f5f9',
                    strokeDashArray: 4,
                }
            };
            
            const chart = new ApexCharts(chartElement, options);
            chart.render();
        }
    };

    // 8. Stats Counter Up Animation
    const initCounters = () => {
        const counters = document.querySelectorAll('.counter');
        const speed = 200;

        const startCounter = (counter) => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        };

        // Trigger when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    };

    // 7. Smart Home Toggles interactivity
    const initSmartHomeToggles = () => {
        const toggles = document.querySelectorAll('.geist-switch input');
        toggles.forEach(toggle => {
            toggle.addEventListener('change', (e) => {
                // Short pulse visual feedback
                const parentBox = e.target.closest('.bento-card');
                if(parentBox) {
                    parentBox.style.opacity = '0.6';
                    setTimeout(() => { 
                        parentBox.style.opacity = '1'; 
                        parentBox.style.transition = 'opacity 0.3s ease';
                    }, 150);
                }
            });
        });
    };

    // Run Initializers
    initNavbar();
    initFeatureTabs();
    initCharts();
    initSmartHomeToggles();
    initCounters();
});
