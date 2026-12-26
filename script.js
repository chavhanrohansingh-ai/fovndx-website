
document.addEventListener('DOMContentLoaded', function() {
    // Role tabs functionality
    const roleTabs = document.querySelectorAll('.role-tab');
    const navRoleBtns = document.querySelectorAll('.nav-role-btn');
    let selectedRole = 'founder';

    // Function to update all role buttons/tabs
    const updateRoleSelection = (role) => {
        selectedRole = role;
        
        // Update hero tabs
        roleTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.role === role) {
                tab.classList.add('active');
            }
        });
        
        // Update nav buttons
        navRoleBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.role === role) {
                btn.classList.add('active');
            }
        });
    };

    // Hero tab click handlers
    roleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            updateRoleSelection(tab.dataset.role);
        });
    });

    // Nav role button click handlers
    navRoleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            updateRoleSelection(btn.dataset.role);
            // Also scroll to hero section
            const hero = document.getElementById('hero');
            if (hero) {
                const navbarHeight = 80;
                const targetPosition = hero.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Enhanced smooth scroll for nav links with offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navbarHeight = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // List of common disposable email domains
    const disposableEmailDomains = [
        'temp-mail.org', 'tempmail.com', 'tempmail.net', 'tempmail.io',
        'throwawayemail.com', 'throwawaymail.com', 'throwaway-email.com',
        'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org',
        '10minutemail.com', '10minutemail.net', '10minutemail.org',
        'mailinator.com', 'mailinator.net', 'mailinator.org',
        'temp-mail.ru', 'tempmail.fr', 'tempmail.de',
        'temp-mail.info', 'tempmail.xyz', 'tempmail.top',
        'getnada.com', 'getnada.net', 'getnada.org',
        'sharklasers.com', 'guerrillamailblock.com',
        'dispostable.com', 'tempemail.com', 'temp-email.com',
        'fakemailgenerator.com', 'fakemail.net', 'fakeinbox.com',
        'spamgourmet.com', 'spamgourmet.net', 'spamgourmet.org',
        'burnermail.io', 'burnermail.com',
        'anonaddy.com', 'simplelogin.io',
        'emailondeck.com', 'trashmail.com',
        'yopmail.com', 'yopmail.net', 'yopmail.fr', 'yopmail.org',
        'moakt.com', 'moakt.net',
        'tempinbox.com', 'tempmail.fr',
        'temp-mail.fr',
        'tempmail.email',
        'emailtemp.com',
        'tempr.email',
        'temp-mail.us',
        'temp-mail.uk',
        'temp-mail.ca',
        'temp-mail.de',
        'temp-mail.es',
        'temp-mail.it',
        'temp-mail.nl',
        'temp-mail.pl',
        'temp-mail.pt',
        'temp-mail.se',
        'temp-mail.no',
        'temp-mail.dk',
        'temp-mail.fi',
        'temp-mail.gr',
        'temp-mail.hu',
        'temp-mail.ro',
        'temp-mail.bg',
        'temp-mail.hr',
        'temp-mail.si',
        'temp-mail.lt',
        'temp-mail.lv',
        'temp-mail.ee',
        'temp-mail.sk',
        'temp-mail.cz',
        'temp-mail.sk',
        'temp-mail.rs',
        'temp-mail.me',
        'temp-mail.ba',
        'temp-mail.al',
        'temp-mail.mk',
        'temp-mail.ge',
        'temp-mail.am',
        'temp-mail.az',
        'temp-mail.kz',
        'temp-mail.uz',
        'temp-mail.tj',
        'temp-mail.kg',
        'temp-mail.tm',
        'temp-mail.mn',
        'temp-mail.jo',
        'temp-mail.lb',
        'temp-mail.sy',
        'temp-mail.iq',
        'temp-mail.ir',
        'temp-mail.sa',
        'temp-mail.ae',
        'temp-mail.qa',
        'temp-mail.bh',
        'temp-mail.kw',
        'temp-mail.om',
        'temp-mail.ye',
        'temp-mail.il',
        'temp-mail.ps',
        'temp-mail.eg',
        'temp-mail.ly',
        'temp-mail.tn',
        'temp-mail.dz',
        'temp-mail.ma',
        'temp-mail.mr',
        'temp-mail.sn',
        'temp-mail.gm',
        'temp-mail.sl',
        'temp-mail.lr',
        'temp-mail.ci',
        'temp-mail.gh',
        'temp-mail.tg',
        'temp-mail.bj',
        'temp-mail.ne',
        'temp-mail.ng',
        'temp-mail.cm',
        'temp-mail.ga',
        'temp-mail.cg',
        'temp-mail.cd',
        'temp-mail.ao',
        'temp-mail.mw',
        'temp-mail.mz',
        'temp-mail.zm',
        'temp-mail.zw',
        'temp-mail.bw',
        'temp-mail.na',
        'temp-mail.sz',
        'tempmail.co.uk',
        'tempmail.co.in',
        'tempmail.com.au',
        'tempmail.ca',
        'tempmail.co.nz',
        'tempmail.co.za',
        'tempmail.com.br',
        'tempmail.com.mx',
        'tempmail.com.ar',
        'tempmail.com.co',
        'tempmail.com.pe',
        'tempmail.com.ec',
        'tempmail.com.ve',
        'tempmail.com.py',
        'tempmail.com.uy',
        'tempmail.com.bo',
        'tempmail.com.cl',
        'tempmail.com.sv',
        'tempmail.com.gt',
        'tempmail.com.hn',
        'tempmail.com.ni',
        'tempmail.com.cr',
        'tempmail.com.pa',
        'tempmail.com.do',
        'tempmail.com.pr',
        'tempmail.com.vi',
        'tempmail.com.jm',
        'tempmail.com.ht',
        'tempmail.com.tt',
        'tempmail.com.bb',
        'tempmail.com.lc',
        'tempmail.com.vc',
        'tempmail.com.gd',
        'tempmail.com.ag',
        'tempmail.com.dm',
        'tempmail.com.kn',
        'tempmail.com.ai',
        'tempmail.com.ms',
        'tempmail.com.tc',
        'tempmail.com.ky',
        'tempmail.com.bm',
        'tempmail.com.gi',
        'tempmail.com.fo',
        'tempmail.com.gl',
        'tempmail.com.pm',
        'tempmail.com.re',
        'tempmail.com.mf',
        'tempmail.com.bl',
        'tempmail.com.gp',
        'tempmail.com.mq',
        'tempmail.com.gf',
        'tempmail.com.pf',
        'tempmail.com.nc',
        'tempmail.com.wf',
        'tempmail.com.pn',
        'tempmail.com.ck',
        'tempmail.com.nu',
        'tempmail.com.nf',
        'tempmail.com.cx',
        'tempmail.com.cc',
        'tempmail.com.tv',
        'tempmail.com.nr',
        'tempmail.com.fj',
        'tempmail.com.ws',
        'tempmail.com.to',
        'tempmail.com.sb',
        'tempmail.com.vu',
        'tempmail.com.pg',
        'tempmail.com.fm',
        'tempmail.com.mh',
        'tempmail.com.pw',
        'tempmail.com.gu',
        'tempmail.com.mp',
        'tempmail.com.as',
        'tempmail.com.pr',
        'tempmail.com.vi',
        'tempmail.com.mo',
        'tempmail.com.hk',
        'tempmail.com.tw',
        'tempmail.com.mn',
        'tempmail.com.kp',
        'tempmail.com.kr',
        'tempmail.com.jp',
        'tempmail.com.vn',
        'tempmail.com.la',
        'tempmail.com.kh',
        'tempmail.com.th',
        'tempmail.com.my',
        'tempmail.com.sg',
        'tempmail.com.id',
        'tempmail.com.tl',
        'tempmail.com.bn',
        'tempmail.com.ph',
        'tempmail.com.pk',
        'tempmail.com.af',
        'tempmail.com.uz',
        'tempmail.com.tj',
        'tempmail.com.kg',
        'tempmail.com.tm',
        'tempmail.com.kz',
        'tempmail.com.ge',
        'tempmail.com.am',
        'tempmail.com.az',
        'tempmail.com.iq',
        'tempmail.com.ir',
        'tempmail.com.sy',
        'tempmail.com.lb',
        'tempmail.com.jo',
        'tempmail.com.il',
        'tempmail.com.ps',
        'tempmail.com.eg',
        'tempmail.com.ly',
        'tempmail.com.tn',
        'tempmail.com.dz',
        'tempmail.com.ma',
        'tempmail.com.mr',
        'tempmail.com.sn',
        'tempmail.com.gm',
        'tempmail.com.sl',
        'tempmail.com.lr',
        'tempmail.com.ci',
        'tempmail.com.gh',
        'tempmail.com.tg',
        'tempmail.com.bj',
        'tempmail.com.ne',
        'tempmail.com.ng',
        'tempmail.com.cm',
        'tempmail.com.ga',
        'tempmail.com.cg',
        'tempmail.com.cd',
        'tempmail.com.ao',
        'tempmail.com.mw',
        'tempmail.com.mz',
        'tempmail.com.zm',
        'tempmail.com.zw',
        'tempmail.com.bw',
        'tempmail.com.na',
        'tempmail.com.sz',
        'tempmail.com.za'
    ];

    // Security Helper: Sanitize HTML
    function sanitizeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Waitlist storage functions
    function getWaitlist() {
        const waitlist = localStorage.getItem('fovndx_waitlist');
        return waitlist ? JSON.parse(waitlist) : [];
    }

    function saveToWaitlist(email, role) {
        const waitlist = getWaitlist();
        const newEntry = {
            id: Date.now(),
            email: sanitizeHTML(email), // Sanitize email on save
            role: role,
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleString('en-IN')
        };
        waitlist.push(newEntry);
        localStorage.setItem('fovndx_waitlist', JSON.stringify(waitlist));
        return waitlist;
    }

    // Admin panel - secret access (double-click logo to view)
    let adminPanelVisible = false;
    
    function createAdminPanel() {
        const panel = document.createElement('div');
        panel.id = 'admin-panel';
        panel.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: rgba(10, 10, 10, 0.95);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            padding: 24px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.6);
            z-index: 9999;
            max-width: 400px;
            max-height: 80vh;
            overflow-y: auto;
            display: none;
            backdrop-filter: blur(40px);
        `;
        
        panel.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3 style="font-family: 'Space Grotesk', sans-serif; margin: 0; color: white;">📊 Waitlist Admin</h3>
                <button id="close-admin" style="background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); padding: 8px 12px; border-radius: 12px; cursor: pointer; font-weight: 500;">Close</button>
            </div>
            <div id="waitlist-stats" style="margin-bottom: 16px; padding: 16px; background: rgba(255,255,255,0.04); border-radius: 16px; border: 1px solid rgba(255,255,255,0.06);"></div>
            <div id="waitlist-entries"></div>
            <div style="margin-top: 16px; display: flex; gap: 8px;">
                <button id="clear-waitlist" style="background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.2); padding: 10px 16px; border-radius: 12px; cursor: pointer; font-size: 12px; font-weight: 500;">Clear All Data</button>
                <button id="export-waitlist" style="background: rgba(16, 185, 129, 0.1); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.2); padding: 10px 16px; border-radius: 12px; cursor: pointer; font-size: 12px; font-weight: 500;">Export CSV</button>
            </div>
        `;
        
        document.body.appendChild(panel);
        
        document.getElementById('close-admin').addEventListener('click', () => {
            panel.style.display = 'none';
            adminPanelVisible = false;
        });
        
        document.getElementById('clear-waitlist').addEventListener('click', () => {
            const pass = prompt('Enter Admin Password to clear data:');
            if (pass === 'fovndx2026') { // Basic security check
                localStorage.removeItem('fovndx_waitlist');
                updateAdminPanel();
            } else {
                alert('Unauthorized');
            }
        });
        
        document.getElementById('export-waitlist').addEventListener('click', () => {
            const pass = prompt('Enter Admin Password to export:');
            if (pass === 'fovndx2026') {
                exportWaitlistCSV();
            } else {
                alert('Unauthorized');
            }
        });
        
        return panel;
    }

    function updateAdminPanel() {
        const panel = document.getElementById('admin-panel');
        if (!panel) return;
        
        const waitlist = getWaitlist();
        const statsDiv = document.getElementById('waitlist-stats');
        const entriesDiv = document.getElementById('waitlist-entries');
        
        const roleCounts = waitlist.reduce((acc, entry) => {
            acc[entry.role] = (acc[entry.role] || 0) + 1;
            return acc;
        }, {});
        
        // Define role colors for better UI
        const roleStyles = {
            founder: { bg: 'rgba(22, 163, 74, 0.15)', color: '#22c55e', border: 'rgba(22, 163, 74, 0.3)' },
            builder: { bg: 'rgba(14, 165, 233, 0.15)', color: '#0ea5e9', border: 'rgba(14, 165, 233, 0.3)' },
            investor: { bg: 'rgba(168, 85, 247, 0.15)', color: '#a855f7', border: 'rgba(168, 85, 247, 0.3)' },
            mentor: { bg: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', border: 'rgba(245, 158, 11, 0.3)' }
        };
        
        statsDiv.innerHTML = `
            <div style="font-weight: 700; font-size: 32px; margin-bottom: 4px; color: white;">${waitlist.length}</div>
            <div style="color: #a1a1aa; font-size: 12px; margin-bottom: 16px;">Total Signups</div>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
                <div style="padding: 10px 12px; border-radius: 10px; background: ${roleStyles.founder.bg}; border: 1px solid ${roleStyles.founder.border};">
                    <div style="font-size: 18px; font-weight: 800; color: ${roleStyles.founder.color};">${roleCounts.founder || 0}</div>
                    <div style="font-size: 11px; color: #a1a1aa; text-transform: capitalize;">Founders</div>
                </div>
                <div style="padding: 10px 12px; border-radius: 10px; background: ${roleStyles.builder.bg}; border: 1px solid ${roleStyles.builder.border};">
                    <div style="font-size: 18px; font-weight: 800; color: ${roleStyles.builder.color};">${roleCounts.builder || 0}</div>
                    <div style="font-size: 11px; color: #a1a1aa; text-transform: capitalize;">Builders</div>
                </div>
                <div style="padding: 10px 12px; border-radius: 10px; background: ${roleStyles.investor.bg}; border: 1px solid ${roleStyles.investor.border};">
                    <div style="font-size: 18px; font-weight: 800; color: ${roleStyles.investor.color};">${roleCounts.investor || 0}</div>
                    <div style="font-size: 11px; color: #a1a1aa; text-transform: capitalize;">Investors</div>
                </div>
                <div style="padding: 10px 12px; border-radius: 10px; background: ${roleStyles.mentor.bg}; border: 1px solid ${roleStyles.mentor.border};">
                    <div style="font-size: 18px; font-weight: 800; color: ${roleStyles.mentor.color};">${roleCounts.mentor || 0}</div>
                    <div style="font-size: 11px; color: #a1a1aa; text-transform: capitalize;">Mentors</div>
                </div>
            </div>
        `;
        
        if (waitlist.length === 0) {
            entriesDiv.innerHTML = '<p style="color: #52525b; text-align: center; padding: 24px;">No signups yet</p>';
        } else {
            entriesDiv.innerHTML = waitlist.reverse().map(entry => {
                const style = roleStyles[entry.role] || roleStyles.founder;
                return `
                <div style="padding: 16px; border-bottom: 1px solid rgba(255,255,255,0.06);">
                    <div style="font-weight: 600; color: white;">${sanitizeHTML(entry.email)}</div>
                    <div style="font-size: 12px; color: #a1a1aa; margin-top: 6px; display: flex; align-items: center; gap: 12px;">
                        <span style="background: ${style.bg}; color: ${style.color}; padding: 4px 10px; border-radius: 100px; text-transform: capitalize; font-size: 11px; font-weight: 600; border: 1px solid ${style.border};">${sanitizeHTML(entry.role)}</span>
                        <span>${sanitizeHTML(entry.date)}</span>
                    </div>
                </div>
            `}).join('');
        }
    }

    function exportWaitlistCSV() {
        const waitlist = getWaitlist();
        if (waitlist.length === 0) {
            alert('No data to export');
            return;
        }
        
        const headers = ['ID', 'Email', 'Role', 'Timestamp', 'Date'];
        const csvContent = [
            headers.join(','),
            ...waitlist.map(entry => [
                entry.id,
                `"${entry.email}"`,
                entry.role,
                entry.timestamp,
                `"${entry.date}"`
            ].join(','))
        ].join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `fovndx_waitlist_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    }

    // Create admin panel on load
    const adminPanel = createAdminPanel();

    // Logo double-click to toggle admin panel
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('dblclick', () => {
            adminPanelVisible = !adminPanelVisible;
            adminPanel.style.display = adminPanelVisible ? 'block' : 'none';
            if (adminPanelVisible) {
                updateAdminPanel();
            }
        });
    }

    // New waitlist form handler
    const waitlistForm = document.querySelector('.waitlist-form');
    if (waitlistForm) {
        waitlistForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const nameInput = waitlistForm.querySelector('input[type="text"]');
            const emailInput = waitlistForm.querySelector('input[type="email"]');
            const submitBtn = waitlistForm.querySelector('.submit-btn');
            const name = nameInput?.value.trim() || '';
            const email = emailInput?.value.trim() || '';
            const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

            // Reset UI state
            nameInput?.classList.remove('error', 'success');
            emailInput?.classList.remove('error', 'success');
            submitBtn.disabled = false;
            submitBtn.classList.remove('processing', 'success');
            submitBtn.innerHTML = 'JOIN THE WAITLIST <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

            if (!email) {
                emailInput?.classList.add('error');
                return;
            }

            if (!emailRegex.test(email)) {
                emailInput?.classList.add('error');
                return;
            }

            // Check for disposable email domain
            const domain = email.split('@')[1].toLowerCase();
            if (disposableEmailDomains.includes(domain)) {
                emailInput?.classList.add('error');
                return;
            }

            // Show loading state
            submitBtn.disabled = true;
            submitBtn.classList.add('processing');
            submitBtn.innerHTML = 'PROCESSING...';

            try {
                // Save to local storage
                saveToWaitlist(email, selectedRole);
                
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1500));

                // Success!
                submitBtn.classList.remove('processing');
                submitBtn.classList.add('success');
                emailInput?.classList.add('success');
                nameInput?.classList.add('success');
                emailInput.value = '';
                nameInput.value = '';
                submitBtn.innerHTML = 'SUCCESS!';

                // Reset after 5 seconds
                setTimeout(() => {
                    nameInput?.classList.remove('success');
                    emailInput?.classList.remove('success');
                    submitBtn.classList.remove('success');
                    submitBtn.innerHTML = 'JOIN THE WAITLIST <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
                    submitBtn.disabled = false;
                }, 5000);

            } catch (error) {
                // Error handling
                submitBtn.classList.remove('processing');
                emailInput?.classList.add('error');
                submitBtn.innerHTML = 'JOIN THE WAITLIST <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
                submitBtn.disabled = false;
            }
        });
    }

    // Apply for Waitlist navbar button - scroll to hero if on index or platform, else let link work
    const btnWaitlist = document.querySelector('.btn-waitlist');
    if (btnWaitlist) {
        btnWaitlist.addEventListener('click', function(e) {
            const hero = document.getElementById('hero');
            if (hero && (window.location.pathname.includes('index.html') || window.location.pathname.includes('platform.html') || window.location.pathname === '/')) {
                e.preventDefault();
                console.log('Scrolling to hero section...');
                const navbarHeight = 80;
                const targetPosition = hero.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Focus on email input and add highlight animation
                const emailInput = document.querySelector('.email-input') || document.querySelector('input[type="email"]');
                const interactionMatrix = document.querySelector('.interaction-matrix');
                
                setTimeout(() => {
                    if (emailInput) {
                        emailInput.focus();
                    }
                    if (interactionMatrix) {
                        interactionMatrix.style.transition = 'box-shadow 0.3s ease, transform 0.3s ease';
                        interactionMatrix.style.boxShadow = '0 0 40px rgba(34, 197, 94, 0.4)';
                        interactionMatrix.style.transform = 'scale(1.02)';
                        
                        setTimeout(() => {
                            interactionMatrix.style.boxShadow = '';
                            interactionMatrix.style.transform = '';
                        }, 1000);
                    }
                }, 800);
            }
        });
    }

    // Enhanced navbar animations with smooth transitions
    let lastScrollTop = 0;
    let ticking = false;
    const navbar = document.querySelector('.navbar');
    
    // Initial check
    if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                const scrollDifference = scrollTop - lastScrollTop;
                
                if (navbar) {
                    // Add scrolled class for shadow and height change
                    if (scrollTop > 10) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                    
                    // Hide/show navbar on scroll
                    if (scrollTop > lastScrollTop && scrollTop > 150 && scrollDifference > 5) {
                        // Scrolling down
                        navbar.classList.add('hidden');
                    } else if (scrollTop < lastScrollTop && scrollDifference < -5) {
                        // Scrolling up
                        navbar.classList.remove('hidden');
                    }
                }
                
                lastScrollTop = scrollTop;
                ticking = false;
            });
            ticking = true;
        }
    });

    // Add mouse follow effect to pillar cards
    const pillarCards = document.querySelectorAll('.pillar-card');
    pillarCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Add mouse follow effect to interaction matrix
    const interactionMatrix = document.querySelector('.interaction-matrix');
    if (interactionMatrix) {
        interactionMatrix.addEventListener('mousemove', (e) => {
            const rect = interactionMatrix.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            interactionMatrix.style.setProperty('--mouse-x', `${x}px`);
            interactionMatrix.style.setProperty('--mouse-y', `${y}px`);
        });
    }

    // --- Terminal Decrypt Effect ---
    const CHARS = '!<>-_\\/[]{}—=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

    class DecryptText {
        constructor(element) {
            this.element = element;
            this.originalText = element.getAttribute('data-text') || element.textContent;
            this.interval = null;
            this.queue = [];
            this.frame = 0;
            this.frameRequest = null;
            this.resolve = null;
        }

        setText(newText) {
            const oldText = this.element.textContent;
            const length = Math.max(oldText.length, newText.length);
            
            this.queue = [];
            for (let i = 0; i < length; i++) {
                const from = oldText[i] || '';
                const to = newText[i] || '';
                const start = Math.floor(Math.random() * 40);
                const end = start + Math.floor(Math.random() * 40);
                this.queue.push({ from, to, start, end });
            }

            cancelAnimationFrame(this.frameRequest);
            this.frame = 0;

            return new Promise(resolve => {
                this.resolve = resolve;
                this.update();
            });
        }

        update() {
            let output = '';
            let complete = 0;

            for (let i = 0; i < this.queue.length; i++) {
                let { from, to, start, end, char } = this.queue[i];

                if (this.frame >= end) {
                    complete++;
                    output += to;
                } else if (this.frame >= start) {
                    if (!char || Math.random() < 0.28) {
                        char = this.randomChar();
                        this.queue[i].char = char;
                    }
                    output += `<span style="color: rgba(255,255,255,0.5);">${char}</span>`;
                } else {
                    output += from;
                }
            }

            this.element.innerHTML = output;

            if (complete === this.queue.length) {
                this.resolve();
            } else {
                this.frameRequest = requestAnimationFrame(this.update.bind(this));
                this.frame++;
            }
        }

        randomChar() {
            return CHARS[Math.floor(Math.random() * CHARS.length)];
        }
    }

    // Get all headings with data-text attribute
    const decryptElements = document.querySelectorAll('[data-text]');
    const decryptInstances = [];

    decryptElements.forEach(el => {
        const instance = new DecryptText(el);
        decryptInstances.push({ el, instance, animated: false });
    });

    // Scroll animations with decrypt effect
    const decryptObserverOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };

    const decryptObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const decryptItem = decryptInstances.find(item => item.el === entry.target);
                if (decryptItem && !decryptItem.animated) {
                    decryptItem.instance.setText(decryptItem.instance.originalText);
                    decryptItem.animated = true;
                }
            }
        });
    }, decryptObserverOptions);

    decryptElements.forEach(el => {
        decryptObserver.observe(el);
    });

    // Hero headings - animate immediately with slight delay
    setTimeout(() => {
        const heroHeadings = document.querySelectorAll('.hero-headline [data-text]');
        heroHeadings.forEach((el, index) => {
            const decryptItem = decryptInstances.find(item => item.el === el);
            if (decryptItem) {
                setTimeout(() => {
                    decryptItem.instance.setText(decryptItem.instance.originalText);
                    decryptItem.animated = true;
                }, index * 300);
            }
        });
    }, 800);

    // --- Original Scroll Animations ---
    const scrollObserverOptions = {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5],
        rootMargin: '0px 0px -100px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
                entry.target.classList.add('visible');
            }
        });
    }, scrollObserverOptions);

    // Add staggered delays to scroll-animate elements within the same container
    const containers = document.querySelectorAll('section, .comparison-stats, .careers-benefits, .tracks-grid, .domains-grid, .roadmap-timeline, .deliverables-grid');
    containers.forEach(container => {
        const elements = container.querySelectorAll(':scope > .scroll-animate');
        elements.forEach((el, index) => {
            el.style.transitionDelay = `${index * 0.08}s`;
        });
    });

    const scrollAnimateElements = document.querySelectorAll('.scroll-animate');
    scrollAnimateElements.forEach(el => scrollObserver.observe(el));

    // --- BuildFellows Domain Modal & Filter Logic ---
    const domainData = {
        'full-stack': {
            title: 'Full Stack Web Development',
            learn: 'Frontend architecture, responsive UI, RESTful APIs, authentication, relational/NoSQL databases, Git workflow, and cloud deployment.',
            tools: 'HTML5, CSS3, JavaScript (ES6+), React, Node.js, Express, MongoDB / PostgreSQL, Git & GitHub.',
            mini1: 'Personal Developer Portfolio Website',
            mini2: 'Responsive Business Landing Page with Lead Form',
            capstone: 'Full-Stack Student & Course Management Portal (Role-based auth, admin dashboard, CRUD, search/filter & live deployment)'
        },
        'python': {
            title: 'Python Development',
            learn: 'Core Python, Object-Oriented Programming (OOP), file & exception handling, REST API development, database integration, and task automation.',
            tools: 'Python 3, Flask / FastAPI, SQLite / PostgreSQL, Requests, Pandas, Git.',
            mini1: 'Automated File & Folder Organizer Script',
            mini2: 'CLI / Web Personal Expense Tracker',
            capstone: 'Employee & Task Management API System (Authentication, role permissions, reporting & documentation)'
        },
        'java': {
            title: 'Java Development',
            learn: 'Core Java, OOP principles, Java Collections, exception handling, JDBC database connectivity, and Spring Boot REST APIs.',
            tools: 'Java (JDK 17+), IntelliJ IDEA / Eclipse, Spring Boot, MySQL, Postman, Git.',
            mini1: 'Automated Student Grade & GPA Calculator',
            mini2: 'Console/GUI Library Management System',
            capstone: 'Enterprise Employee & Payroll Management System (Spring Boot backend + MySQL database + API docs)'
        },
        'android': {
            title: 'Android App Development',
            learn: 'Android UI layouts, Activity/Fragment lifecycle, local storage, REST API consumption, state handling, and APK testing.',
            tools: 'Kotlin / Java, Android Studio, XML / Jetpack Compose, Room DB / SQLite, Retrofit.',
            mini1: 'Multi-Function Scientific Calculator App',
            mini2: 'Offline-First Notes & Reminder App',
            capstone: 'Student Productivity & Habit Tracker Mobile App (Local persistence, task scheduler & clean UI)'
        },
        'cpp': {
            title: 'C & C++ Programming',
            learn: 'Memory management, pointers, OOP in C++, Standard Template Library (STL), file streams, and core Data Structures & Algorithms.',
            tools: 'GCC / Clang, C++17, VS Code, STL, Git.',
            mini1: 'Multi-Mode Expression Calculator',
            mini2: 'Curated DSA Problem-Solving & Complexity Suite',
            capstone: 'File-Backed Library & Inventory Management Engine (Custom data structures, search/sort & persistent storage)'
        },
        'ai-ml': {
            title: 'Artificial Intelligence & Machine Learning',
            learn: 'Data preprocessing, exploratory analysis, feature engineering, supervised/unsupervised ML models, evaluation metrics, and model deployment.',
            tools: 'Python, NumPy, Pandas, Scikit-Learn, Matplotlib, Streamlit / FastAPI.',
            mini1: 'Real-World Dataset Exploratory Data Analysis (EDA) Report',
            mini2: 'Text Sentiment Classification Model',
            capstone: 'Customer Feedback Intelligence & Prediction System (Trained ML pipeline + interactive prediction web UI + responsible-use notes)'
        },
        'data-science': {
            title: 'Data Analytics & Data Science',
            learn: 'Data cleaning, statistical summaries, complex SQL querying, Python data wrangling, KPI modeling, and executive dashboard storytelling.',
            tools: 'Microsoft Excel, SQL (PostgreSQL/MySQL), Python (Pandas), Power BI.',
            mini1: 'Multi-Region Retail Sales Analysis in Excel',
            mini2: 'E-Commerce Customer Retention SQL Case Study',
            capstone: 'Interactive Executive Business Intelligence Dashboard (End-to-end data pipeline + Power BI dashboard + business insights deck)'
        },
        'gen-ai': {
            title: 'Generative AI & AI Automation',
            learn: 'LLM API integration, structured prompt engineering, embeddings, Retrieval-Augmented Generation (RAG), workflow automation, and AI guardrails.',
            tools: 'Python / Node.js, OpenAI / Gemini APIs, LangChain / LlamaIndex, Vector Databases (FAISS/Chroma).',
            mini1: 'Automated Prompt Evaluation & Structured Output Extractor',
            mini2: 'Multi-PDF Document Q&A Bot',
            capstone: 'Enterprise AI Knowledge & Workflow Assistant (RAG-powered Q&A with source citations, fallback handling & web interface)'
        },
        'ui-ux': {
            title: 'UI/UX Design',
            learn: 'User research, information architecture, user flows, low/high-fidelity wireframing, typography, color systems, and interactive prototyping.',
            tools: 'Figma, FigJam, Design Tokens, Prototyping & Usability Testing Kits.',
            mini1: 'Low-Fidelity Wireframe Flow for a Mobile Utility App',
            mini2: 'High-Conversion E-Commerce Product Page UI',
            capstone: 'Complete End-to-End Mobile App Prototype & UX Case Study (Research, design system, 15+ interactive screens & handoff specs)'
        },
        'digital-marketing': {
            title: 'Digital Marketing',
            learn: 'On-page & technical SEO, keyword research, content strategy, social media growth funnels, Google Analytics 4, and campaign performance tracking.',
            tools: 'Google Search Console, Google Analytics 4, Meta Business Suite, Keyword Planners, Canva.',
            mini1: 'Complete Technical & On-Page SEO Audit of a Live Website',
            mini2: '30-Day Multi-Channel Social Media Content Calendar',
            capstone: 'Full-Funnel Digital Marketing & Growth Campaign Plan (Audience personas, ad copy, funnel metrics & ROI projection)'
        },
        'graphic-design': {
            title: 'Graphic Design & Branding',
            learn: 'Visual hierarchy, typography pairing, color psychology, logo construction, brand guidelines, and social/print collateral design.',
            tools: 'Figma, Canva Pro, Adobe Photoshop, Adobe Illustrator.',
            mini1: 'Minimalist Brand Logo & Iconography Concept Set',
            mini2: 'High-Impact Social Media Carousel & Ad Creative Pack',
            capstone: 'Complete Startup Brand Identity Kit (Logo suite, color/font guidelines, pitch deck template & marketing assets)'
        },
        'devops': {
            title: 'Cloud Computing & DevOps',
            learn: 'Linux server administration, shell scripting, containerization with Docker, CI/CD pipelines, and cloud hosting fundamentals.',
            tools: 'Linux (Ubuntu), Docker, GitHub Actions, AWS / Render / Railway, Nginx.',
            mini1: 'Secure Linux Web Server & Reverse Proxy Setup',
            mini2: 'Multi-Container Dockerized Web Application',
            capstone: 'Automated CI/CD Pipeline & Cloud Deployment System (Auto-test, Docker build, zero-downtime deploy & monitoring logs)'
        },
        'cybersecurity': {
            title: 'Cybersecurity',
            learn: 'Network fundamentals, Linux security, OWASP Top 10 vulnerabilities, authentication flaws, secure coding practices, and vulnerability reporting.',
            tools: 'Kali / Ubuntu Linux VM, OWASP Juice Shop / DVWA, Burp Suite Community, Nmap.',
            mini1: 'Password Strength & Entropy Analyzer Tool',
            mini2: 'Organizational Phishing & Security Awareness Assessment',
            capstone: 'Authorized Web Application Security Audit Lab (Vulnerability discovery on sandbox app, risk scoring & remediation report)'
        },
        'qa': {
            title: 'Software Testing & QA',
            learn: 'SDLC/STLC, test plan creation, functional & regression test cases, bug lifecycle reporting, REST API testing, and UI test automation.',
            tools: 'Postman, Selenium / Playwright, Trello / Jira, GitHub.',
            mini1: 'Complete Manual Test Case Matrix & Bug Report Log for a Web App',
            mini2: 'Automated REST API Test Collection in Postman',
            capstone: 'End-to-End QA Test Plan & Automated Regression Suite (Automated login/CRUD flows + execution summary report)'
        },
        'business-analytics': {
            title: 'Business Analytics',
            learn: 'Business problem framing, KPI definition, cohort & funnel analysis, competitor benchmarking, and data-backed strategic recommendations.',
            tools: 'Microsoft Excel, SQL, Google Sheets, Looker Studio / Power BI.',
            mini1: 'SaaS / Retail Monthly KPI & Revenue Leakage Report',
            mini2: 'Market Sizing & Competitor Benchmarking Matrix',
            capstone: 'Executive Business Decision Dashboard & Strategy Memo (Interactive metrics + actionable growth recommendations)'
        },
        'hrm': {
            title: 'Human Resource Management (HRM)',
            learn: 'Talent acquisition workflows, role-based job descriptions, structured interview scorecards, onboarding checklists, and performance appraisal rubrics.',
            tools: 'Google Workspace, ATS / Tracker Templates, Competency Matrices.',
            mini1: 'Technical & Non-Technical Role JD + Sourcing Funnel',
            mini2: 'Structured Candidate Evaluation & Bias-Free Scorecard',
            capstone: 'End-to-End Campus & Lateral Recruitment Playbook (Hiring workflow, onboarding SOP & 90-day evaluation framework)'
        },
        'finance': {
            title: 'Finance & Financial Analytics',
            learn: 'Financial statement reading (P&L, Balance Sheet, Cash Flow), budgeting, unit economics, financial ratios, and startup runway modeling.',
            tools: 'Microsoft Excel / Google Sheets, Financial Modeling Templates.',
            mini1: 'Automated Personal / Small-Business Cash Flow & Budget Tracker',
            mini2: 'Listed Company Financial Ratio & Health Analysis',
            capstone: '12-Month Startup Financial Model & Runway Simulator (Revenue projections, burn rate, break-even analysis & sensitivity table)'
        },
        'iot': {
            title: 'Embedded Systems & IoT',
            learn: 'Microcontroller architecture, digital/analog sensor interfacing, GPIO/PWM control, serial communication, and IoT telemetry alerts.',
            tools: 'Embedded C / MicroPython, ESP32 / Arduino, Wokwi / Tinkercad Circuits Simulator.',
            mini1: 'Multi-Sensor Data Acquisition & Calibration System',
            mini2: 'Automated Threshold-Based Actuator & Alert Controller',
            capstone: 'Smart Environment Monitoring & Telemetry System (Simulated IoT sensor node + live dashboard logging & alert logic)'
        },
        'vlsi': {
            title: 'VLSI Design Fundamentals',
            learn: 'Combinational & sequential digital logic, finite state machines (FSM), Verilog HDL coding, testbench writing, and waveform simulation.',
            tools: 'Verilog HDL, EDA Playground / Icarus Verilog, GTKWave.',
            mini1: 'Parameterized ALU & Combinational Logic Blocks in Verilog',
            mini2: 'Synchronous Counter & Clock Divider with Self-Checking Testbench',
            capstone: 'Synthesizable RTL Finite State Machine (FSM) Controller (Traffic/Vending/UART controller + complete waveform verification report)'
        },
        'autocad': {
            title: 'AutoCAD & Technical Design',
            learn: '2D orthographic projections, dimensioning & tolerances, layering standards, isometric views, and 3D part/assembly modeling.',
            tools: 'AutoCAD (Student/Educational License), CAD Drafting Standards.',
            mini1: 'Precision 2D Orthographic Engineering Drawing Set',
            mini2: '3D Mechanical Component Solid Model',
            capstone: 'Complete Industrial Mechanical Assembly Blueprint (Multi-view assembly drawings, bill of materials & dimension sheets)'
        },
        'pm': {
            title: 'Product Management & Business Analysis',
            learn: 'User discovery interviews, persona mapping, user stories & acceptance criteria, wireframe scoping, feature prioritization (RICE/MoSCoW), and PRD writing.',
            tools: 'Notion / Google Docs, Figma / FigJam, Trello / Jira, Product Analytics Frameworks.',
            mini1: 'User Personas, Pain-Point Map & Competitor Feature Matrix',
            mini2: 'Prioritized Agile Backlog with User Stories & Acceptance Criteria',
            capstone: 'Complete 0-to-1 Product Requirements Document (PRD) (Problem statement, user flows, wireframes, success metrics & launch roadmap)'
        }
    };

    const modal = document.getElementById('domain-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-modal');

    // Handle View Details clicks
    document.querySelectorAll('.btn-view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.domain-card');
            const domainId = card.dataset.domainId;
            const data = domainData[domainId];

            if (data) {
                modalBody.innerHTML = `
                    <div class="modal-header">
                        <h2>${data.title}</h2>
                    </div>
                    <div class="modal-section">
                        <h3>What You Will Learn</h3>
                        <p>${data.learn}</p>
                    </div>
                    <div class="modal-section">
                        <h3>Tools & Stack</h3>
                        <p>${data.tools}</p>
                    </div>
                    <div class="modal-section">
                        <h3>Hands-On Assignments & Mini Projects</h3>
                        <ul>
                            <li><strong>Mini Project 1:</strong> ${data.mini1}</li>
                            <li><strong>Mini Project 2:</strong> ${data.mini2}</li>
                        </ul>
                    </div>
                    <div class="modal-section">
                        <h3>Final Capstone Project</h3>
                        <div class="project-box">
                            <span class="project-label">Production-Grade Output</span>
                            <p>${data.capstone}</p>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <a href="https://docs.google.com/forms/d/e/1FAIpQLSegeZS39MNhQiISNUKhLSF5TE5Z_0-4sixBwqYFHhFXjynSFg/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer" class="btn-primary-orange" style="margin:0; width:100%;">Apply for this Domain →</a>
                    </div>
                `;
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    // --- Domain Filtering Logic ---
    const filterTabs = document.querySelectorAll('.filter-tab');
    const domainCards = document.querySelectorAll('.domain-card');

    if (filterTabs.length > 0) {
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const category = tab.dataset.category;
                
                // Update tabs
                filterTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Update cards with a small fade effect
                domainCards.forEach(card => {
                    card.style.opacity = '0';
                    setTimeout(() => {
                        if (category === 'all' || card.dataset.category === category) {
                            card.style.display = 'flex';
                            setTimeout(() => {
                                card.style.opacity = '1';
                                card.classList.add('visible'); // Force visibility for animation
                            }, 10);
                        } else {
                            card.style.display = 'none';
                        }
                    }, 200);
                });
            });
        });
    }

    // --- Certificate Verification Logic ---
    const verifySection = document.getElementById('verify-cert');
    if (verifySection) {
        const input = verifySection.querySelector('input');
        const button = verifySection.querySelector('button');
        
        const verificationData = {
            'FDX-DEMO-2026': {
                name: 'Aryan Sharma',
                domain: 'Full Stack Web Development',
                duration: '8 Weeks (Standard Track)',
                capstone: 'Enterprise CRM Dashboard with Real-time Analytics',
                status: 'Verified Authenticity',
                date: 'January 2026'
            }
        };

        const showVerificationResult = (data) => {
            // Create modal for result
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.style.display = 'block';
            modal.innerHTML = `
                <div class="modal-content" style="max-width: 500px; border: 1px solid #f97316;">
                    <span class="close-modal">&times;</span>
                    <div class="modal-header" style="text-align: center; border-bottom: 1px solid rgba(249, 115, 22, 0.2); padding-bottom: 20px;">
                        <div style="background: rgba(34, 197, 94, 0.1); color: #22c55e; display: inline-block; padding: 4px 12px; border-radius: 100px; font-size: 12px; font-weight: 600; margin-bottom: 12px; border: 1px solid rgba(34, 197, 94, 0.2);">
                            ✓ ${data.status}
                        </div>
                        <h2 style="color: #fff; margin: 0;">Verified Credential</h2>
                    </div>
                    <div style="padding: 24px 0;">
                        <div style="margin-bottom: 20px;">
                            <label style="display: block; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Fellow Name</label>
                            <div style="color: #fff; font-size: 18px; font-weight: 600;">${data.name}</div>
                        </div>
                        <div style="margin-bottom: 20px;">
                            <label style="display: block; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Domain & Track</label>
                            <div style="color: #fff; font-size: 16px;">${data.domain}</div>
                            <div style="color: #94a3b8; font-size: 14px;">${data.duration}</div>
                        </div>
                        <div style="margin-bottom: 20px;">
                            <label style="display: block; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Capstone Project</label>
                            <div style="color: #f97316; font-size: 15px; font-weight: 500; background: rgba(249, 115, 22, 0.05); padding: 12px; border-radius: 12px; border: 1px dashed rgba(249, 115, 22, 0.2);">
                                ${data.capstone}
                            </div>
                        </div>
                        <div>
                            <label style="display: block; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Issue Date</label>
                            <div style="color: #fff; font-size: 14px;">${data.date}</div>
                        </div>
                    </div>
                    <div style="text-align: center; font-size: 11px; color: #475569; margin-top: 10px;">
                        This credential is an official fovndX × BuildFellows verified record.
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            document.body.style.overflow = 'hidden';

            const closeBtn = modal.querySelector('.close-modal');
            closeBtn.onclick = () => {
                modal.remove();
                document.body.style.overflow = 'auto';
            };
            
            window.onclick = (event) => {
                if (event.target == modal) {
                    modal.remove();
                    document.body.style.overflow = 'auto';
                }
            };
        };

        button.addEventListener('click', () => {
            const val = input.value.trim();
            if (!val) {
                input.style.borderColor = '#ef4444';
                setTimeout(() => input.style.borderColor = '', 2000);
                return;
            }

            button.innerHTML = 'VERIFYING...';
            button.disabled = true;

            setTimeout(() => {
                const data = verificationData[val];
                if (data) {
                    showVerificationResult(data);
                } else {
                    alert('Invalid Certificate ID. Please check and try again.');
                }
                button.innerHTML = 'Verify Now';
                button.disabled = false;
            }, 1200);
        });

        // Allow Enter key
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') button.click();
        });
    }

    // --- Honest Positioning / Manifesto Toggle ---
    const manifestoToggle = document.getElementById('manifestoToggle');
    const manifestoContent = document.getElementById('manifestoContent');

    if (manifestoToggle && manifestoContent) {
        manifestoToggle.addEventListener('click', function() {
            const isActive = manifestoContent.classList.contains('active');
            
            if (isActive) {
                manifestoContent.classList.remove('active');
                manifestoToggle.classList.remove('active');
                manifestoToggle.innerHTML = '<span class="icon" style="display: inline-block; font-size: 11px;">+</span> READ OUR HONEST POSITIONING';
            } else {
                manifestoContent.classList.add('active');
                manifestoToggle.classList.add('active');
                manifestoToggle.innerHTML = '<span class="icon" style="display: inline-block; font-size: 11px;">-</span> HIDE POSITIONING';
                
                // Scroll to content if it's not in view
                setTimeout(() => {
                    manifestoContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);
            }
        });
    }
});
