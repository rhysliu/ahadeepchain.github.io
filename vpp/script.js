// 网站交互脚本
document.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 导航栏滚动效果
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'var(--background-color)';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });

    // 数字动画
    function animateNumbers() {
        const stats = document.querySelectorAll('.stat-number');
        
        stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            const increment = target / 50;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current);
            }, 30);
        });
    }

    // 观察者API - 数字动画触发
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        observer.observe(heroStats);
    }

    // 卡片悬停效果增强
    const cards = document.querySelectorAll('.overview-card, .document-card, .agent-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 智能体交互演示
    class AgentDemo {
        constructor() {
            this.plannerAgent = {
                name: 'Planner Agent',
                model: 'DeepSeek Reasoner',
                role: '任务规划与分析',
                capabilities: ['高层次分析', '任务分解', '成功标准定义', '质量控制']
            };
            
            this.executorAgent = {
                name: 'Executor Agent', 
                model: 'DeepSeek Chat',
                role: '任务执行与数据收集',
                capabilities: ['搜索执行', '数据收集', '报告生成', '工具集成']
            };
        }
        
        simulateInteraction() {
            console.log('🤖 智能体协作系统启动...');
            console.log('🧠 Planner Agent:', this.plannerAgent.name);
            console.log('⚡ Executor Agent:', this.executorAgent.name);
            console.log('📊 开始协作研究任务...');
        }
        
        showCapabilities() {
            console.log('Planner Agent 能力:', this.plannerAgent.capabilities);
            console.log('Executor Agent 能力:', this.executorAgent.capabilities);
        }
    }

    // 初始化智能体演示
    const demo = new AgentDemo();
    demo.simulateInteraction();

    // 添加控制台欢迎信息
    console.log(`
    🎉 欢迎访问VPP计算不可约性研究项目网站！
    
    📚 项目信息:
    - 研究主题: 虚拟电厂计算不可约性
    - 技术栈: Python, DeepSeek API, GridLAB-D
    - 智能体系统: Planner + Executor 协作
    
    🔍 可用功能:
    - 输入 demo.showCapabilities() 查看智能体能力
    - 输入 demo.simulateInteraction() 模拟协作过程
    
    📖 研究报告:
    - 综合研究报告已生成
    - 包含完整的理论分析和实证证据
    - 智能体协作过程详细记录
    
    🌐 部署信息:
    - 推荐使用阿里云OSS + CDN
    - 月成本约15元
    - 支持HTTPS和全球加速
    `);

    // 页面加载动画
    function addLoadingAnimation() {
        const sections = document.querySelectorAll('.section');
        
        const sectionObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            sectionObserver.observe(section);
        });
    }

    addLoadingAnimation();

    // 返回顶部按钮
    function createBackToTopButton() {
        const backToTop = document.createElement('button');
        backToTop.innerHTML = '↑';
        backToTop.className = 'back-to-top';
        backToTop.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--primary-color);
            color: white;
            border: none;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        `;
        
        document.body.appendChild(backToTop);
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.style.opacity = '1';
                backToTop.style.visibility = 'visible';
            } else {
                backToTop.style.opacity = '0';
                backToTop.style.visibility = 'hidden';
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        backToTop.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        backToTop.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    createBackToTopButton();

    // 文档下载统计
    function trackDownloads() {
        const downloadButtons = document.querySelectorAll('.btn-download');
        
        downloadButtons.forEach(button => {
            button.addEventListener('click', function() {
                const documentName = this.closest('.document-card').querySelector('h3').textContent;
                console.log(`📥 下载文档: ${documentName}`);
                
                // 这里可以添加实际的下载统计代码
                // 例如发送到Google Analytics或其他统计服务
            });
        });
    }

    trackDownloads();

    // 性能监控
    function monitorPerformance() {
        window.addEventListener('load', function() {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`⚡ 页面加载时间: ${loadTime}ms`);
            
            if (loadTime > 3000) {
                console.warn('⚠️ 页面加载时间较长，建议优化');
            }
        });
    }

    monitorPerformance();
});

// 全局函数供控制台调用
window.VPPResearch = {
    showProjectInfo: function() {
        console.log(`
        📋 VPP研究项目信息:
        
        🎯 研究目标:
        - 验证虚拟电厂计算不可约性假说
        - 确定关键阈值参数
        - 收集实证证据
        
        🤖 智能体系统:
        - Planner Agent (DeepSeek Reasoner)
        - Executor Agent (DeepSeek Chat)
        
        📊 研究成果:
        - 8篇核心文献分析
        - 5个欧盟项目案例
        - 3个关键阈值参数
        - 完整的仿真设计
        
        💰 部署成本:
        - 静态网站托管: ~15元/月
        - 云服务器部署: ~150元/月
        
        🌐 推荐方案:
        - 阿里云OSS + CDN
        - 支持HTTPS和全球加速
        - 易于维护和更新
        `);
    },
    
    showDeploymentGuide: function() {
        console.log(`
        🚀 部署指南:
        
        1. 创建阿里云OSS存储桶
        2. 上传网站文件到OSS
        3. 配置静态网站托管
        4. 开通CDN加速服务
        5. 配置域名解析
        6. 申请SSL证书
        
        详细步骤请查看: web_deployment_guide.md
        `);
    }
}; 