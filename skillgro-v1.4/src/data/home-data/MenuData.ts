interface MenuItem {
    id: number;
    title: string;
    link: string;
    course_sub_menu?: {
        menu_details: {
            link: string;
            title: string;
            badge?: string;
            badge_class?: string;
        }[];
    }[];
    sub_menus?: {
        link: string;
        title: string;
        dropdown?: boolean;
        mega_menus?: {
            link: string;
            title: string;
        }[];
    }[];
}

const menu_data: MenuItem[] = [
    {
        id: 1,
        title: "Home",
        link: "/",
    },
    {
        id: 2,
        title: "Courses",
        link: "/courses",
        course_sub_menu: [
            {
                menu_details: [
                    { link: "/course-details/java-full-stack-developer-course-in-mumbai", title: "Java Full Stack", badge_class: "tg-badge", badge: "Hot" },
                    { link: "/course-details/mern-stack-developer-course-in-mumbai", title: "MERN Stack", badge_class: "tg-badge", badge: "Hot" },
                    { link: "/course-details/flutter-app-development-course-in-mumbai", title: "Flutter App Development", badge_class: "tg-badge", badge: "Hot" },
                    { link: "/course-details/data-science-ai-ml-course-in-mumbai", title: "Data Science & AI/ML", badge_class: "tg-badge", badge: "Hot" },
                    { link: "/course-details/digital-marketing-course-in-mumbai", title: "Digital Marketing", badge_class: "tg-badge", badge: "Hot" },
                ]
            },
            {
                menu_details: [
                    { link: "/course-details/wordpress-shopify-web-development-course-in-mumbai", title: "WordPress & Shopify" },
                    { link: "/course-details/seo-course-in-mumbai", title: "Advanced SEO" },
                    { link: "/course-details/marketplace-management-course-in-mumbai", title: "Marketplace Management" },
                    { link: "/course-details/graphic-design-course-in-mumbai", title: "Graphic Design" },
                    { link: "/course-details/social-media-marketing-course-in-mumbai", title: "Social Media Management" },
                ]
            },
        ],
    },
    // {
    //     id: 3,
    //     title: "Pages",
    //     link: "#",
    //     sub_menus: [
    //         { link: "/about-us", title: "About Us" },
    //         { link: "/faq", title: "FAQ" },
    //         { link: "/contact", title: "Contact" },
    //     ],
    // },
    {
        id: 4,
        title: "About Us",
        link: "/about-us",
       
    },
    {
        id: 5,
        title: "Contact",
        link: "/contact",
        
    },
];

export default menu_data;