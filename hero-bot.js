
/**
 * Hero Bot v2 - AI Assistant for fovndX
 * Features: Bot-shaped UI, Custom Scrollbar, Context Awareness, Multi-lingual
 */

(function() {
    // 1. Knowledge Base
    const KB = {
        greetings: {
            keywords: ['hi', 'hello', 'hey', 'namaste', 'halo', 'hero', 'start'],
            responses: {
                en: "Hello! I'm Hero, your fovndX assistant. How can I help you today?",
                hi: "Namaste! Main Hero hoon, aapka fovndX assistant. Main aapki kya madad kar sakta hoon?",
                hn: "Hey! Main Hero hoon, fovndX assistant. Batao, kya help chahiye?"
            }
        },
        about: {
            keywords: ['what is fovndx', 'fovndx kya hai', 'about', 'platform', 'startup os', 'kaise kaam karta hai'],
            responses: {
                en: "fovndX is India's first Startup Operating System. It replaces resumes with verified 'Proof of Work' and helps founders prove their execution to investors.",
                hi: "fovndX India ka pehla Startup Operating System hai. Yeh resumes ki jagah 'Proof of Work' use karta hai aur founders ko unka kaam investors ko dikhane mein madad karta hai.",
                hn: "fovndX ek startup operating system hai jo resumes ko 'Proof of Work' se replace karta hai. Isse founders apna execution investors ko prove kar sakte hain."
            }
        },
        buildfellows: {
            keywords: ['buildfellows', 'internship', 'program', 'student', 'course', 'training', 'fellowship'],
            responses: {
                en: "BuildFellows is an industry-oriented internship program across 21 domains. You build real projects, get mentor reviews, and earn a verified certificate.",
                hi: "BuildFellows ek industry-oriented internship program hai 21 domains mein. Aap real projects banate hain, mentors se feedback lete hain aur verified certificate pate hain.",
                hn: "BuildFellows 21 domains mein industry internship hai. Yahan aap real projects banate ho, mentors aapka kaam review karte hain aur aapko verified certificate milta hai."
            }
        },
        gritscore: {
            keywords: ['grit score', 'score', 'metric', 'points', 'grit', 'velocity'],
            responses: {
                en: "Grit Score is an AI-driven metric (0-100) that analyzes your execution velocity. High scores unlock direct connections to Tier-1 investors.",
                hi: "Grit Score ek AI-driven metric hai jo aapke kaam ki speed aur quality check karta hai. High score hone par aapko bade investors se connect kiya jata hai.",
                hn: "Grit Score aapka execution velocity batata hai. Agar score achha hai toh top investors se direct connection milta hai."
            }
        },
        protection: {
            keywords: ['protect', 'idea', 'vault', 'security', 'theft', 'safe', 'nda'],
            responses: {
                en: "We use a 2-Tier Protection System: a public teaser for interest and a 'Vault' for core IP. Access requires a 1-click digital NDA.",
                hi: "Hum 2-Tier Protection use karte hain: public teaser interest ke liye aur 'Vault' core idea ke liye. Access ke liye digital NDA sign karna zaroori hai.",
                hn: "Idea safe rakhne ke liye 'Vault' aur public teaser ka system hai. Bina digital NDA ke core IP koi nahi dekh sakta."
            }
        },
        domains: {
            keywords: ['domains', 'fields', 'subjects', 'python', 'java', 'react', 'design', 'ai', 'ml', 'cybersecurity', 'full stack', 'devops'],
            responses: {
                en: "We offer 21 domains including Full Stack, AI/ML, UI/UX, CyberSecurity, Cloud/DevOps, and Business Analytics.",
                hi: "Hum 21 domains offer karte hain jaise Full Stack, AI/ML, UI/UX, aur CyberSecurity.",
                hn: "Total 21 domains hain - Full Stack, Python, AI/ML, UI/UX, CyberSecurity, etc. Sabme real projects milenge."
            }
        },
        interview: {
            keywords: ['interview', 'selection', 'grit check', 'process', 'hiring', 'audit'],
            responses: {
                en: "We do 'Grit Checks', not HR interviews. It's an execution audit where you show live code or design files instead of PowerPoints.",
                hi: "Hum normal HR interview nahi, 'Grit Check' karte hain. Ismein aapko apna live code ya kaam dikhana hota hai.",
                hn: "Yahan HR interview nahi 'Grit Check' hota hai. Aapko apna real kaam dikhana padega, baaton se kaam nahi chalega."
            }
        },
        apply: {
            keywords: ['apply', 'join', 'register', 'form', 'waitlist', 'how to', 'registration', 'kaise apply karu'],
            responses: {
                en: "Apply by clicking 'Join Waitlist' on the homepage or fill the Google Form in the BuildFellows section.",
                hi: "Aap homepage par 'Join Waitlist' button par click karke ya BuildFellows section mein Google Form bhar kar apply kar sakte hain.",
                hn: "Apply karne ke liye homepage par 'Join Waitlist' ya BuildFellows page par jaake form bhar do."
            }
        },
        contact: {
            keywords: ['contact', 'email', 'whatsapp', 'support', 'help', 'phone', 'number'],
            responses: {
                en: "Email us at buildfellows.official@gmail.com or Join our WhatsApp Community: https://chat.whatsapp.com/IYz6LKbTQZJ9n6iEL6lnp0?s=cl&p=a&iam=2",
                hi: "Humein buildfellows.official@gmail.com par mail karein ya humari WhatsApp Community join karein: https://chat.whatsapp.com/IYz6LKbTQZJ9n6iEL6lnp0?s=cl&p=a&iam=2",
                hn: "Mail kar do buildfellows.official@gmail.com par ya WhatsApp Community join kar lo: https://chat.whatsapp.com/IYz6LKbTQZJ9n6iEL6lnp0?s=cl&p=a&iam=2"
            }
        }
    };

    const DEFAULT_RESPONSE = {
        en: "I'm still learning! Can you ask specifically about fovndX, BuildFellows, or the registration process?",
        hi: "Main abhi seekh raha hoon. Kya aap fovndX, BuildFellows ya registration ke baare mein puch sakte hain?",
        hn: "Abhi seekh raha hoon bro. fovndX, BuildFellows ya application process ke baare mein pucho toh sahi bata paunga."
    };

    let chatHistory = [];

    function initBot() {
        // Inject Custom CSS for Scrollbar and UI
        const style = document.createElement('style');
        style.textContent = `
            #chat-messages {
                scrollbar-width: thin;
                scrollbar-color: rgba(249, 115, 22, 0.3) transparent;
            }
            #chat-messages::-webkit-scrollbar {
                width: 5px;
            }
            #chat-messages::-webkit-scrollbar-track {
                background: rgba(255, 255, 255, 0.02);
            }
            #chat-messages::-webkit-scrollbar-thumb {
                background: rgba(249, 115, 22, 0.3);
                border-radius: 10px;
            }
            #chat-messages::-webkit-scrollbar-thumb:hover {
                background: rgba(249, 115, 22, 0.5);
            }
            .bot-msg {
                animation: slideInLeft 0.3s ease forwards;
            }
            .user-msg {
                animation: slideInRight 0.3s ease forwards;
            }
            @keyframes slideInLeft {
                from { opacity: 0; transform: translateX(-10px); }
                to { opacity: 1; transform: translateX(0); }
            }
            @keyframes slideInRight {
                from { opacity: 0; transform: translateX(10px); }
                to { opacity: 1; transform: translateX(0); }
            }
        `;
        document.head.appendChild(style);

        const botHtml = `
            <div id="hero-bot-container" style="position: fixed; bottom: 25px; right: 25px; z-index: 10000; font-family: 'Inter', sans-serif;">
                <div id="hero-chat-window" style="display: none; width: 360px; height: 520px; background: rgba(10, 10, 10, 0.95); border: 1px solid rgba(255,255,255,0.08); border-radius: 24px; flex-direction: column; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7); margin-bottom: 20px; backdrop-filter: blur(15px); transition: all 0.3s ease; opacity: 0; transform: translateY(20px);">
                    <!-- Header -->
                    <div style="background: rgba(255,255,255,0.03); padding: 18px 24px; border-bottom: 1px solid rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: space-between;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div style="position: relative;">
                                <div style="width: 40px; height: 40px; border-radius: 12px; overflow: hidden; border: 1.5px solid #f97316; background: #111; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 15px rgba(249, 115, 22, 0.3);">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg>
                                </div>
                                <div style="position: absolute; bottom: -2px; right: -2px; width: 10px; height: 10px; background: #22c55e; border-radius: 50%; border: 2px solid #0a0a0a;"></div>
                            </div>
                            <div>
                                <div style="color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.02em;">HERO AI</div>
                                <div style="color: #22c55e; font-size: 10px; font-weight: 600; letter-spacing: 0.05em;">SYSTEM ACTIVE</div>
                            </div>
                        </div>
                        <button id="close-chat" style="background: none; border: none; color: #71717a; cursor: pointer; font-size: 20px; transition: color 0.2s;">&times;</button>
                    </div>

                    <!-- Quick Actions -->
                    <div style="display: flex; gap: 8px; padding: 10px 20px; background: rgba(255,255,255,0.02); border-bottom: 1px solid rgba(255,255,255,0.05);">
                        <a href="https://docs.google.com/forms/d/e/1FAIpQLSegeZS39MNhQiISNUKhLSF5TE5Z_0-4sixBwqYFHhFXjynSFg/viewform?usp=publish-editor" target="_blank" style="flex: 1; background: #f97316; color: #fff; text-decoration: none; font-size: 11px; font-weight: 700; padding: 8px; border-radius: 8px; text-align: center; display: flex; align-items: center; justify-content: center; gap: 5px; transition: all 0.3s ease;">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>
                            APPLY NOW
                        </a>
                        <a href="https://chat.whatsapp.com/IYz6LKbTQZJ9n6iEL6lnp0?s=cl&p=a&iam=2" target="_blank" style="flex: 1; background: #22c55e; color: #fff; text-decoration: none; font-size: 11px; font-weight: 700; padding: 8px; border-radius: 8px; text-align: center; display: flex; align-items: center; justify-content: center; gap: 5px; transition: all 0.3s ease;">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                            COMMUNITY
                        </a>
                    </div>
                    
                    <!-- Messages Area -->
                    <div id="chat-messages" style="flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; scroll-behavior: smooth;">
                        <div class="bot-msg" style="background: rgba(255,255,255,0.04); padding: 14px 18px; border-radius: 18px 18px 18px 4px; color: #d4d4d8; font-size: 13.5px; max-width: 85%; line-height: 1.6; border: 1px solid rgba(255,255,255,0.05); shadow: 0 4px 6px rgba(0,0,0,0.1);">
                            Namaste! I'm <strong>Hero</strong>, your execution assistant. <br><br>Puchiye, main fovndX ya BuildFellows ke baare mein kaise help kar sakta hoon? (English/Hindi/Hinglish)
                        </div>
                    </div>

                    <!-- Input Area -->
                    <div style="padding: 18px; border-top: 1px solid rgba(255,255,255,0.08); background: rgba(255,255,255,0.02);">
                        <div style="display: flex; gap: 10px; background: #000; padding: 6px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.1);">
                            <input type="text" id="chat-input" placeholder="Type your query here..." style="flex: 1; background: transparent; border: none; padding: 8px 12px; color: #fff; font-size: 13.5px; outline: none;">
                            <button id="send-chat" style="background: #f97316; color: #fff; border: none; border-radius: 10px; padding: 0 16px; cursor: pointer; font-weight: 700; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); display: flex; align-items: center; justify-content: center;">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Floating Trigger -->
                <button id="hero-chat-trigger" style="width: 65px; height: 65px; background: #f97316; border: none; border-radius: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 15px 30px rgba(249, 115, 22, 0.35); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); position: relative; overflow: hidden; padding: 0;">
                    <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #f97316;">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 8V4H8"></path>
                            <rect width="16" height="12" x="4" y="8" rx="2"></rect>
                            <path d="M2 14h2"></path>
                            <path d="M20 14h2"></path>
                            <path d="M15 13v2"></path>
                            <path d="M9 13v2"></path>
                        </svg>
                    </div>
                </button>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', botHtml);

        const trigger = document.getElementById('hero-chat-trigger');
        const chatWindow = document.getElementById('hero-chat-window');
        const closeBtn = document.getElementById('close-chat');
        const input = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-chat');
        const messagesContainer = document.getElementById('chat-messages');

        trigger.addEventListener('click', () => {
            const isOpen = chatWindow.style.display !== 'flex';
            if (isOpen) {
                chatWindow.style.display = 'flex';
                setTimeout(() => {
                    chatWindow.style.opacity = '1';
                    chatWindow.style.transform = 'translateY(0)';
                }, 10);
                trigger.style.transform = 'scale(0.9) rotate(5deg)';
                input.focus();
            } else {
                chatWindow.style.opacity = '0';
                chatWindow.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    chatWindow.style.display = 'none';
                }, 300);
                trigger.style.transform = 'scale(1) rotate(0deg)';
            }
        });

        closeBtn.addEventListener('click', () => {
            chatWindow.style.opacity = '0';
            chatWindow.style.transform = 'translateY(20px)';
            setTimeout(() => {
                chatWindow.style.display = 'none';
            }, 300);
            trigger.style.transform = 'scale(1) rotate(0deg)';
        });

        const sendMessage = () => {
            const text = input.value.trim();
            if (!text) return;

            // User Message
            addMessage(text, 'user');
            input.value = '';

            // Bot Thinking
            setTimeout(() => {
                const response = getResponse(text);
                addMessage(response, 'bot');
            }, 650);
        };

        sendBtn.addEventListener('click', sendMessage);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });

        function addMessage(text, sender) {
            const msgDiv = document.createElement('div');
            msgDiv.className = sender === 'user' ? 'user-msg' : 'bot-msg';
            
            if (sender === 'user') {
                msgDiv.style.cssText = "background: #f97316; padding: 14px 18px; border-radius: 18px 18px 4px 18px; color: #fff; font-size: 13.5px; max-width: 85%; line-height: 1.5; align-self: flex-end; box-shadow: 0 8px 16px -4px rgba(249, 115, 22, 0.3); font-weight: 500;";
                msgDiv.textContent = text;
            } else {
                msgDiv.style.cssText = "background: rgba(255,255,255,0.05); padding: 14px 18px; border-radius: 18px 18px 18px 4px; color: #d4d4d8; font-size: 13.5px; max-width: 85%; line-height: 1.6; border: 1px solid rgba(255,255,255,0.08); align-self: flex-start;";
                // For bot messages, we allow safe HTML like <br> and <strong> from our KB
                msgDiv.innerHTML = text.replace(/\n/g, '<br>');
            }
            
            messagesContainer.appendChild(msgDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            // Track history
            chatHistory.push({ sender, text });
            if (chatHistory.length > 10) chatHistory.shift(); // Keep last 10 messages
        }

        function getResponse(userInput) {
            const inputLower = userInput.toLowerCase();
            
            // 1. Language Detection
            let lang = 'hn';
            if (inputLower.match(/(kya|kaise|hai|hu|batao|pucho|yaar|nahi|kyu|kab)/)) lang = 'hn';
            if (inputLower.match(/(what|is|how|tell|me|about|why|when|where)/)) lang = 'en';

            // 2. Direct Keyword Match
            for (const category in KB) {
                const item = KB[category];
                if (item.keywords.some(k => inputLower.includes(k))) {
                    return item.responses[lang] || item.responses['en'];
                }
            }

            // 3. Context Awareness (Simple History Check)
            if (chatHistory.length > 0) {
                const lastMsg = chatHistory[chatHistory.length - 2]?.text?.toLowerCase() || "";
                
                // If last bot response was about "About" and user asks "Kaise apply kare?"
                if (lastMsg.includes("fovndx") && inputLower.match(/(kaise|how|apply|join)/)) {
                    return KB.apply.responses[lang];
                }
                
                // If user asks "Aur?" or "Toh?" or "More?"
                if (inputLower.match(/(aur|more|toh|fir|then|and)/) && chatHistory.length >= 2) {
                    return lang === 'hn' ? "Aap specific domains, Grit Score ya Idea Vault ke baare mein puch sakte hain." : "You can ask specifically about Grit Score, Idea Vault, or the 21 domains.";
                }
            }

            // 4. Default
            return DEFAULT_RESPONSE[lang] || DEFAULT_RESPONSE['en'];
        }
    }

    // Initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBot);
    } else {
        initBot();
    }
})();
