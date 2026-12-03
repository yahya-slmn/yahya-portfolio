document.documentElement.classList.add("js");

/* ---------- Mobile Menu ---------- */
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");

function closeMenu() {
    navbar.classList.remove("active");
    menuIcon.classList.remove("bx-x");
}

menuIcon.addEventListener("click", event => {
    event.stopPropagation();
    const isOpen = navbar.classList.toggle("active");
    menuIcon.classList.toggle("bx-x", isOpen);
});

navLinks.forEach(link => link.addEventListener("click", closeMenu));

document.addEventListener("click", event => {
    if (!event.target.closest(".navbar")) {
        closeMenu();
    }
});

/* ---------- Active Nav Link ---------- */
const sections = document.querySelectorAll("main section");

function updateActiveNavLink() {
    const position = window.scrollY + 150;

    sections.forEach(section => {
        if (position >= section.offsetTop && position < section.offsetTop + section.offsetHeight) {
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === `#${section.id}`);
            });
        }
    });
}

window.addEventListener("scroll", updateActiveNavLink, { passive: true });
updateActiveNavLink();

/* ---------- Section Fade-in ---------- */
const revealSections = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealSections.forEach(section => revealObserver.observe(section));
} else {
    revealSections.forEach(section => section.classList.add("visible"));
}

/* ---------- Project Data ---------- */
const projects = {
    bi360: {
        title: "Business Insights 360",
        category: "Power BI Project",
        domain: "Domain/Function: Sales, Finance, Marketing, Supply Chain",
        description: "End-to-end executive Power BI solution for AtliQ Hardware, built on a star schema model and 1.8M+ rows to analyze revenue, profitability, customers, and operational performance across business functions.",
        imageCaption: "Executive BI dashboard covering revenue, profit, customers, and cross-functional business performance.",
        linkedin: "https://www.linkedin.com/posts/yahya-sleiman-6b742a356_microsoft-power-bi-activity-7422237379362508800-ToqG?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFiyOWsBlh38B-7ZHRHA01mOhGSoxoDz5tA",
        github: "https://github.com/yahya-slmn/business-insights-360",
        badges: ["Power BI", "Power Query", "DAX", "Star Schema", "1.8M+ Rows", "Executive Dashboard"],
        gallery: [
            "Bi projects/business-insights-360/Screenshots/Home_view.png",
            "Bi projects/business-insights-360/Screenshots/Executive_view.png",
            "Bi projects/business-insights-360/Screenshots/Finance_view.png",
            "Bi projects/business-insights-360/Screenshots/Sales_view.png",
            "Bi projects/business-insights-360/Screenshots/Marketing_view.png",
            "Bi projects/business-insights-360/Screenshots/Supply_Chain_view.png",
            "Bi projects/business-insights-360/Screenshots/Data_Model.png"
        ],
        skills: [
            "Modeled 1.8M+ rows using a clean star schema for scalable Power BI reporting.",
            "Built executive, finance, sales, marketing, and supply-chain dashboard pages.",
            "Created DAX measures for revenue, profitability, growth, and performance tracking.",
            "Used Power Query to clean, transform, and prepare business-ready datasets.",
            "Designed a stakeholder-ready analytics experience with slicers, navigation, and visual storytelling."
        ],
        link: "https://app.powerbi.com/view?r=eyJrIjoiYjRlYzdiNDMtZTM1Ny00ZGU3LWEwZjEtMjZlNDI3MWRjZmM3IiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9&pageName=12b8d28d202d035ab977"
    },

    hotel: {
        title: "AtliQ Grands Hospitality Analytics",
        category: "Power BI Project",
        domain: "Domain/Function: Hospitality, Revenue Management, Hotel Operations",
        description: "Power BI hospitality dashboard analyzing ADR, RevPAR, occupancy, realization, cancellations, booking platforms, and property performance across operational hotel datasets.",
        imageCaption: "Hospitality executive view focused on hotel performance, booking trends, revenue metrics, and operational KPIs.",
        linkedin: "https://www.linkedin.com/posts/yahya-sleiman-6b742a356_microsoft-power-bi-activity-7425879582286974976-lNZl?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFiyOWsBlh38B-7ZHRHA01mOhGSoxoDz5tA",
        github: "https://github.com/yahya-slmn/atliq-hospitality-analytics",
        badges: ["Power BI", "Hospitality Analytics", "ADR", "RevPAR", "DAX", "Revenue KPIs"],
        gallery: [
            "Bi projects/atliq-hospitality-analytics/Screenshots/Home_Page.jpeg",
            "Bi projects/atliq-hospitality-analytics/Screenshots/Executive_view.png",
            "Bi projects/atliq-hospitality-analytics/Screenshots/Data_Model.png"
        ],
        skills: [
            "Built hospitality dashboards for ADR, RevPAR, occupancy %, realization %, and cancellation analysis.",
            "Analyzed hotel and platform performance to identify revenue and booking patterns.",
            "Created DAX KPIs for operational hospitality performance tracking.",
            "Designed an executive view with clean KPI cards, trends, and interactive filters.",
            "Structured visuals to support revenue-management and hotel-operations decisions."
        ],
        link: "https://app.powerbi.com/view?r=eyJrIjoiOTRkYmI0ZjUtMzZmNy00ZGU2LWI5NzgtODEzMmMxNmI4NjYzIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9&pageName=c65bd517f429678dc156"
    },

    shield: {
        title: "Shield Insurance Analytics",
        category: "Power BI Project",
        domain: "Domain/Function: Insurance, Customer Analysis, Revenue & Claims Analytics",
        description: "Insurance analytics dashboard focused on customer segmentation, premium revenue, expected settlement, sales-mode performance, city analysis, and age-group insights.",
        imageCaption: "Insurance analytics dashboard covering customer growth, revenue trends, age groups, settlements, and sales channels.",
        linkedin: "https://www.linkedin.com/posts/yahya-sleiman-6b742a356_dataanalytics-powerbi-businessintelligence-ugcPost-7460694479088271362-NRFZ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFiyOWsBlh38B-7ZHRHA01mOhGSoxoDz5tA",
        github: "https://github.com/yahya-slmn/shield-insurance-analytics",
        badges: ["Power BI", "Insurance Analytics", "Advanced DAX", "Customer Segmentation", "Revenue", "Sales Mode"],
        gallery: [
            "Bi projects/shield-insurance-analytics/Screenshots/Home_View.png",
            "Bi projects/shield-insurance-analytics/Screenshots/General_view.png",
            "Bi projects/shield-insurance-analytics/Screenshots/Sales_Mode_analysis.png",
            "Bi projects/shield-insurance-analytics/Screenshots/Age_Group_analysis.png",
            "Bi projects/shield-insurance-analytics/Screenshots/Data_Model.png"
        ],
        skills: [
            "Analyzed 26.84K customers and 989.25M INR premium revenue across insurance segments.",
            "Created dynamic age-group, city, policy, month, and sales-mode analysis pages.",
            "Built DAX measures for customer growth, revenue growth, and expected settlement tracking.",
            "Compared online and offline sales channels to highlight performance differences.",
            "Designed a final presentation-ready Power BI report with modern dark visual storytelling."
        ],
        link: "https://app.powerbi.com/view?r=eyJrIjoiYjNkOGU2NGUtNTAwYy00YjEyLTk5YTQtOGIzM2MyNGRlYzA3IiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9&pageName=272372f9a00609542007"
    },

    pythonExpense: {
        title: "Expense Tracking Analytics System",
        category: "Python + FastAPI Project",
        domain: "Domain/Function: Expense Tracking, Financial Analytics, API Development",
        description: "Full-stack expense tracking analytics application built with Python, FastAPI, Streamlit, and MySQL to manage expenses, connect a REST API, and visualize category and monthly spending patterns.",
        imageCaption: "Expense analytics system with dashboard overview, monthly trends, and category-level spending analysis.",
        github: "https://github.com/yahya-slmn/expense-tracking-analytics-system",
        demo: "https://expense-tracking-analytics.streamlit.app",
        badges: ["Python", "FastAPI", "Streamlit", "MySQL", "REST API", "Analytics Dashboard"],
        gallery: [
            "python projects/expense-tracking-analytics-system/screenshots/dashboard_overview.png",
            "python projects/expense-tracking-analytics-system/screenshots/monthly_analytics.png",
            "python projects/expense-tracking-analytics-system/screenshots/category_analysis.png"
        ],
        skills: [
            "Built a FastAPI backend to create, update, retrieve, and analyze expense records.",
            "Connected Streamlit frontend pages to backend endpoints using REST API requests.",
            "Used MySQL for persistent expense storage and SQL-based data retrieval.",
            "Created monthly and category analytics views for financial tracking.",
            "Structured the project like a real analytics product with separated frontend, backend, and database layers."
        ]
    },

    pythonAnalytics: {
        title: "AI-Powered Business Analytics Dashboard",
        category: "Python + Streamlit Project",
        domain: "Domain/Function: Automated Data Analysis, Business Insights, Dashboarding",
        description: "Python analytics dashboard that accepts business datasets, generates KPI summaries, trend analysis, category performance views, anomaly detection, and business insights through an interactive Streamlit interface.",
        imageCaption: "AI-powered business analytics dashboard showing KPIs, trends, category analysis, anomaly detection, and insight sections.",
        github: "https://github.com/yahya-slmn/ai-business-analytics-dashboard",
        demo: "https://ai-business-analytics-dashboard-fsvu2gr6odbjshe5bdvsgu.streamlit.app",
        badges: ["Python", "Streamlit", "Pandas", "Matplotlib", "Anomaly Detection", "Business Insights"],
        gallery: [
            "python projects/ai-business-analytics-dashboard/screenshots/01_dashboard_overview.png",
            "python projects/ai-business-analytics-dashboard/screenshots/02_kpi_section.png",
            "python projects/ai-business-analytics-dashboard/screenshots/03_trend_analysis.png",
            "python projects/ai-business-analytics-dashboard/screenshots/04_category_analysis.png",
            "python projects/ai-business-analytics-dashboard/screenshots/05_anomaly_detection.png",
            "python projects/ai-business-analytics-dashboard/screenshots/06_business_insights.png"
        ],
        skills: [
            "Built an interactive Streamlit dashboard for uploaded or prepared business datasets.",
            "Generated KPI cards, trend analysis, category analysis, and anomaly-detection outputs.",
            "Used pandas for data preparation, aggregation, and analytical calculations.",
            "Improved dashboard readability with formatted numbers, clean charts, and business-friendly sections.",
            "Designed the project to show how coding skills can automate the first layer of data analysis."
        ]
    },

    sqlSales: {
        title: "Sales Order SQL Analysis",
        category: "SQL Project",
        domain: "Domain/Function: Orders, Cities, Products, Delivery Performance",
        description: "SQL sales-order analysis project using MySQL to answer business questions about top products, city performance, monthly trends, delivery performance, and schema design.",
        imageCaption: "SQL workbench overview with query outputs for products, cities, monthly trends, and delivery performance.",
        github: "https://github.com/yahya-slmn/sql-sales-order-analysis",
        badges: ["SQL", "MySQL", "Joins", "Aggregations", "Schema Design", "Business Queries"],
        gallery: [
            "SQL projects/sql-sales-order-analysis/screenshots/sql_workbench_overview.png",
            "SQL projects/sql-sales-order-analysis/screenshots/schema_design.png",
            "SQL projects/sql-sales-order-analysis/screenshots/query_1_top_products.png",
            "SQL projects/sql-sales-order-analysis/screenshots/query_2_city_analysis.png",
            "SQL projects/sql-sales-order-analysis/screenshots/query_3_monthly_trend.png",
            "SQL projects/sql-sales-order-analysis/screenshots/query_4_delivery_performance.png"
        ],
        skills: [
            "Designed a clean SQL schema for sales-order analysis.",
            "Wrote queries to identify top products and city-level sales performance.",
            "Built monthly trend outputs using date-based aggregation.",
            "Analyzed delivery performance through SQL grouping and business filters.",
            "Converted raw order tables into clear, reporting-ready business answers."
        ]
    },

    sqlCustomer: {
        title: "Retail Sales SQL Analytics",
        category: "SQL Project",
        domain: "Domain/Function: Retail Revenue, Product Ranking, Profit Margin, Stored Procedures",
        description: "Retail SQL analytics project using MySQL to analyze revenue growth, sales volume, product revenue ranking, profit margin logic, and reusable SQL procedures/functions.",
        imageCaption: "Retail SQL analytics case study with ERD, database volume, revenue growth, ranking, functions, and procedures.",
        github: "https://github.com/yahya-slmn/retail-sales-sql-analytics",
        badges: ["SQL", "MySQL", "ERD", "Stored Procedures", "Functions", "Revenue Analysis"],
        gallery: [
            "SQL projects/retail-sales-sql-analytics/screenshots/erd_diagram.png",
            "SQL projects/retail-sales-sql-analytics/screenshots/database_volume.png",
            "SQL projects/retail-sales-sql-analytics/screenshots/monthly_revenue_growth.png",
            "SQL projects/retail-sales-sql-analytics/screenshots/monthly_sales_view_output.png",
            "SQL projects/retail-sales-sql-analytics/screenshots/product_revenue_ranking.png",
            "SQL projects/retail-sales-sql-analytics/screenshots/profit_margin_function.png",
            "SQL projects/retail-sales-sql-analytics/screenshots/store_sales_procedure_output.png"
        ],
        skills: [
            "Designed a retail database structure and documented the ERD for the project.",
            "Analyzed monthly revenue growth and sales-volume patterns using SQL queries.",
            "Ranked products by revenue to identify strongest retail performers.",
            "Created reusable SQL functions for profit-margin logic.",
            "Built stored procedures and reporting-ready outputs for repeatable business analysis."
        ]
    }
};

/* ---------- Project Modal + Gallery ---------- */
const projectModal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const galleryCounter = document.getElementById("galleryCounter");
const galleryThumbnails = document.getElementById("galleryThumbnails");
const galleryButtons = document.querySelectorAll(".gallery-btn");

let currentGallery = [];
let currentGalleryIndex = 0;

function setProjectLink(id, url) {
    const link = document.getElementById(id);
    const hasUrl = Boolean(url) && url !== "#";

    link.href = hasUrl ? url : "#";
    link.hidden = !hasUrl;
}

function renderList(id, tagName, items) {
    const box = document.getElementById(id);
    box.innerHTML = "";

    items.forEach(text => {
        const item = document.createElement(tagName);
        item.textContent = text;
        box.appendChild(item);
    });
}

function showGalleryImage() {
    modalImage.src = currentGallery[currentGalleryIndex];
    galleryCounter.textContent = `${currentGalleryIndex + 1} / ${currentGallery.length}`;

    galleryThumbnails.querySelectorAll(".gallery-thumb").forEach((thumb, index) => {
        thumb.classList.toggle("active", index === currentGalleryIndex);
    });
}

function renderGalleryThumbnails() {
    const hasMany = currentGallery.length > 1;

    galleryThumbnails.innerHTML = "";
    galleryThumbnails.hidden = !hasMany;
    galleryCounter.hidden = !hasMany;
    galleryButtons.forEach(button => {
        button.hidden = !hasMany;
    });

    if (!hasMany) return;

    currentGallery.forEach((image, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-thumb";
        button.setAttribute("aria-label", `Show image ${index + 1}`);
        button.addEventListener("click", () => {
            currentGalleryIndex = index;
            showGalleryImage();
        });

        const img = document.createElement("img");
        img.src = image;
        img.alt = "";
        img.loading = "lazy";

        button.appendChild(img);
        galleryThumbnails.appendChild(button);
    });
}

function changeProjectImage(direction) {
    if (currentGallery.length <= 1) return;

    currentGalleryIndex = (currentGalleryIndex + direction + currentGallery.length) % currentGallery.length;
    showGalleryImage();
}

function openProjectModal(projectKey) {
    const project = projects[projectKey];
    if (!project) return;

    document.getElementById("modalCategory").textContent = project.category;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDomain").textContent = project.domain;
    document.getElementById("modalDescription").textContent = project.description;
    document.getElementById("modalImageCaption").textContent = project.imageCaption;

    setProjectLink("dashboardBtn", project.link);
    setProjectLink("demoBtn", project.demo);
    setProjectLink("githubBtn", project.github);
    setProjectLink("linkedinBtn", project.linkedin);

    renderList("modalBadges", "span", project.badges);
    renderList("modalSkills", "li", project.skills);

    currentGallery = project.gallery;
    currentGalleryIndex = 0;
    modalImage.alt = `${project.title} screenshot`;
    renderGalleryThumbnails();
    showGalleryImage();

    projectModal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeProjectModal() {
    if (projectModal.style.display !== "flex") return;

    projectModal.style.display = "none";
    document.body.style.overflow = "";
}

document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            card.click();
        }
    });
});

/* ---------- Certificate Modal ---------- */
const certModal = document.getElementById("certModal");
const certFrame = document.getElementById("certFrame");
const certModalTitle = document.getElementById("certModalTitle");
const certPdfStage = document.getElementById("certPdfStage");
const certZoomLabel = document.getElementById("certZoomLabel");

let currentCertPath = "";
let certZoomLevel = 1;

function updateCertZoom() {
    certPdfStage.style.transform = `scale(${certZoomLevel})`;
    certZoomLabel.textContent = `${Math.round(certZoomLevel * 100)}%`;
}

function openCertModal(pdfPath, title) {
    currentCertPath = pdfPath;
    certZoomLevel = 1;
    certModalTitle.textContent = title;
    certFrame.src = pdfPath;
    updateCertZoom();

    certModal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeCertModal() {
    if (certModal.style.display !== "flex") return;

    certModal.style.display = "none";
    certFrame.src = "";
    currentCertPath = "";
    certZoomLevel = 1;
    updateCertZoom();
    document.body.style.overflow = "";
}

document.getElementById("certZoomIn").addEventListener("click", () => {
    certZoomLevel = Math.min(certZoomLevel + 0.15, 2.2);
    updateCertZoom();
});

document.getElementById("certZoomOut").addEventListener("click", () => {
    certZoomLevel = Math.max(certZoomLevel - 0.15, 0.75);
    updateCertZoom();
});

document.getElementById("certOpenPdf").addEventListener("click", () => {
    window.open(currentCertPath, "_blank", "noopener,noreferrer");
});

/* ---------- Modal Close + Keyboard ---------- */
window.addEventListener("click", event => {
    if (event.target === projectModal) closeProjectModal();
    if (event.target === certModal) closeCertModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeProjectModal();
        closeCertModal();
        return;
    }

    if (projectModal.style.display !== "flex") return;

    if (event.key === "ArrowRight") changeProjectImage(1);
    if (event.key === "ArrowLeft") changeProjectImage(-1);
});
