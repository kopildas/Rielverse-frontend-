
export const navLinks = [
  { label: 'PERSONAL', type: 'dropdown', href: 'personal' },
  { label: 'BUSINESS', type: 'dropdown', href: 'business' },
  { label: 'ABOUT', type: 'link', href: '/about' },
  { label: 'BLOG', type: 'blog', href: '/blog' },
  { label: 'CONTACT US', type: 'link', href: '/contact-us' },
];

const personalLinks = [
  { label: 'Car', href: '/car' },
  { label: 'Handbag', href: '/product/handbag' },
  { label: 'Motorcycle', href: '/product/motorcycle' },
  { label: 'Pet', href: '/product/pet' },
  { label: 'Personal Cyber', href: '/product/personal_cyber' },
  { label: 'Personal Accident', href: '/product/personal_accident' },
  { label: 'Luxury Watch', href: '/product/luxury_watch' },
  { label: 'Travel', href: '/product/travel' },
  { label: 'Jewelry', href: '/product/jewellery' },
  { label: 'Health and Medical', href: '/product/health_insurance' },
  { label: 'Home', href: '/product/home' },
  { label: 'Life', href: '/product/life' },
];

const businessLinks = [
  { label: 'Architects and Surveyors', href: '/product/architects_and_surveyors' },
  { label: 'Logistics', href: '/product/logistics' },
  { label: 'Engineers', href: '/product/engineers' },
  { label: 'Manufacturing and Storage', href: '/product/manufacturing_and_storage' },
  { label: 'IT/Technology Services', href: '/product/technology_services' },
  { label: 'Wellness and Fitness', href: '/product/wellness_and_fitness' },
  { label: 'Consulting', href: '/product/consulting' },
  { label: 'Healthcare Services', href: '/product/health_care_services' },
  { label: 'Retail', href: '/product/retail' },
  { label: 'Education', href: '/product/education' },
  { label: 'Professional Services', href: '/product/professional_services' },
  { label: 'Charity', href: '/product/charity' },
  { label: 'Food and Beverage', href: '/product/food_and_beverage' },
  { label: 'Real Estate', href: '/product/real_estate' },
  { label: 'Interior Design and Renovation', href: '/product/interior_design_and_renovation' },
  { label: 'Entertainment', href: '/product/entertainment' },
  { label: 'Construction', href: '/product/construction' },
];

export const dropdownLinks = {
  personal: personalLinks,
  business: businessLinks,
};
