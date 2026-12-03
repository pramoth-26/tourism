from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

def add_hyperlink(paragraph, text, url):
    """Add a hyperlink to a paragraph."""
    part = paragraph.part
    r_id = part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    
    hyperlink = OxmlElement('w:hyperlink')
    hyperlink.set(qn('r:id'), r_id)
    
    new_run = OxmlElement('w:r')
    rPr = OxmlElement('w:rPr')
    
    new_run.append(rPr)
    new_run.text = text
    hyperlink.append(new_run)
    
    paragraph._p.append(hyperlink)
    return hyperlink

# Create document
doc = Document()

# Set default font
style = doc.styles['Normal']
font = style.font
font.name = 'Calibri'
font.size = Pt(11)

# Title Page
title = doc.add_heading('Arasi Air Travels & Tourism', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

subtitle = doc.add_paragraph('Tour Blog Application')
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
subtitle_run = subtitle.runs[0]
subtitle_run.font.size = Pt(18)
subtitle_run.font.color.rgb = RGBColor(79, 129, 189)

doc.add_paragraph()
doc.add_paragraph()

# Project Overview Section
info_para = doc.add_paragraph()
info_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
info_para.add_run('\n\nProject Documentation\n').bold = True
info_para.add_run('Version 1.0\n')
info_para.add_run(f'Generated: December 2025\n')

doc.add_page_break()

# Table of Contents
doc.add_heading('Table of Contents', 1)
toc_items = [
    '1. Project Overview',
    '2. System Architecture',
    '3. Technology Stack',
    '4. Project Structure',
    '5. Features & Components',
    '6. Data Structure',
    '7. Installation & Setup',
    '8. Usage Guide',
    '9. Component Documentation',
    '10. Future Enhancements'
]
for item in toc_items:
    doc.add_paragraph(item, style='List Bullet')

doc.add_page_break()

# 1. Project Overview
doc.add_heading('1. Project Overview', 1)
doc.add_paragraph(
    'Arasi Air Travels & Tourism is a modern, responsive web application designed to showcase tourism '
    'destinations in the Ramanathapuram region of Tamil Nadu, India. The application provides detailed '
    'information about various tourist attractions including temples, beaches, memorials, bird sanctuaries, '
    'and historical sites.'
)

doc.add_heading('1.1 Purpose', 2)
doc.add_paragraph(
    'The primary purpose of this application is to:\n'
    '• Promote tourism in the Ramanathapuram region\n'
    '• Provide comprehensive information about tourist destinations\n'
    '• Enable tourists to discover and plan their visits\n'
    '• Showcase the rich cultural and natural heritage of the region\n'
    '• Facilitate easy contact and booking through integrated forms'
)

doc.add_heading('1.2 Key Highlights', 2)
highlights = [
    'Over 60 tourist destinations catalogued',
    'Multiple categories: Temples, Beaches, Memorials, Sanctuaries, Museums, Theerthams',
    'Interactive image gallery',
    'Package booking system',
    'WhatsApp integration for instant contact',
    'Responsive design for all devices',
    'Google Maps integration',
    'Filter and search functionality'
]
for highlight in highlights:
    doc.add_paragraph(highlight, style='List Bullet')

doc.add_page_break()

# 2. System Architecture
doc.add_heading('2. System Architecture', 1)
doc.add_heading('2.1 Application Type', 2)
doc.add_paragraph('Single Page Application (SPA) built with React.js')

doc.add_heading('2.2 Architecture Pattern', 2)
doc.add_paragraph(
    'The application follows a component-based architecture with the following layers:\n\n'
    '• Presentation Layer: React components for UI rendering\n'
    '• Data Layer: Centralized tourism data in JavaScript modules\n'
    '• State Management: React hooks (useState) for local state management\n'
    '• Build Tool: Vite for development and production builds'
)

doc.add_heading('2.3 Application Flow', 2)
flow_steps = [
    'User opens the application',
    'Home/Hero section displays with featured content',
    'Navigation sidebar allows section access',
    'Tours section shows all destinations with filters',
    'Gallery displays images of various locations',
    'Packages section shows tour packages',
    'Maps provide location information',
    'About section gives company information',
    'Contact form enables user inquiries',
    'Modal popups show detailed tour information'
]
for i, step in enumerate(flow_steps, 1):
    doc.add_paragraph(f'{i}. {step}', style='List Number')

doc.add_page_break()

# 3. Technology Stack
doc.add_heading('3. Technology Stack', 1)

doc.add_heading('3.1 Frontend Framework', 2)
tech_table = doc.add_table(rows=1, cols=3)
tech_table.style = 'Light Grid Accent 1'
hdr_cells = tech_table.rows[0].cells
hdr_cells[0].text = 'Technology'
hdr_cells[1].text = 'Version'
hdr_cells[2].text = 'Purpose'

frontend_tech = [
    ('React', '19.2.0', 'UI library for building component-based interfaces'),
    ('React DOM', '19.2.0', 'DOM-specific methods for React'),
    ('Vite', '7.2.4', 'Build tool and development server'),
]

for tech in frontend_tech:
    row_cells = tech_table.add_row().cells
    row_cells[0].text = tech[0]
    row_cells[1].text = tech[1]
    row_cells[2].text = tech[2]

doc.add_heading('3.2 Development Tools', 2)
dev_table = doc.add_table(rows=1, cols=3)
dev_table.style = 'Light Grid Accent 1'
hdr_cells = dev_table.rows[0].cells
hdr_cells[0].text = 'Tool'
hdr_cells[1].text = 'Version'
hdr_cells[2].text = 'Purpose'

dev_tools = [
    ('ESLint', '9.39.1', 'Code linting and quality checks'),
    ('@vitejs/plugin-react', '5.1.1', 'React support for Vite'),
    ('eslint-plugin-react-hooks', '7.0.1', 'React hooks linting rules'),
]

for tool in dev_tools:
    row_cells = dev_table.add_row().cells
    row_cells[0].text = tool[0]
    row_cells[1].text = tool[1]
    row_cells[2].text = tool[2]

doc.add_heading('3.3 Languages', 2)
languages = [
    'JavaScript (ES6+) - Primary programming language',
    'JSX - React component markup',
    'CSS3 - Styling and animations',
    'HTML5 - Base markup'
]
for lang in languages:
    doc.add_paragraph(lang, style='List Bullet')

doc.add_page_break()

# 4. Project Structure
doc.add_heading('4. Project Structure', 1)

doc.add_paragraph('The project follows a standard React application structure:')

structure = '''
tour-blog/
│
├── public/               # Static public assets
│
├── src/                 # Source code
│   ├── assets/          # Images and static assets
│   │   └── places/      # Tourist destination images
│   │
│   ├── components/      # React components
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx
│   │   ├── Hero.jsx
│   │   ├── Home.jsx
│   │   ├── Maps.jsx
│   │   ├── Packages.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TourModal.jsx
│   │   └── Tours.jsx
│   │
│   ├── data/            # Data files
│   │   └── tourismData.js
│   │
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styling
│   ├── index.css        # Global styles
│   └── main.jsx         # Application entry point
│
├── .gitignore           # Git ignore rules
├── eslint.config.js     # ESLint configuration
├── index.html           # HTML entry point
├── package.json         # Project dependencies
├── netlify.toml         # Netlify deployment config
├── vite.config.js       # Vite configuration
└── README.md            # Project readme
'''

doc.add_paragraph(structure, style='No Spacing')

doc.add_page_break()

# 5. Features & Components
doc.add_heading('5. Features & Components', 1)

doc.add_heading('5.1 Core Features', 2)
features = [
    ('Responsive Navigation', 'Sidebar navigation with smooth scrolling to sections'),
    ('Tour Listings', 'Comprehensive listing of 60+ tourist destinations'),
    ('Advanced Filtering', 'Filter by category, price range, and search query'),
    ('Image Gallery', 'Visual showcase of tourist destinations'),
    ('Package Booking', 'Predefined tour packages with detailed itineraries'),
    ('Location Maps', 'Embedded Google Maps for tourist locations'),
    ('Contact System', 'WhatsApp-integrated contact form'),
    ('Modal Details', 'Popup modals with detailed tour information'),
    ('Smooth Animations', 'CSS animations for enhanced UX')
]

for feature, desc in features:
    p = doc.add_paragraph()
    p.add_run(feature + ': ').bold = True
    p.add_run(desc)

doc.add_heading('5.2 Component Overview', 2)

components_desc = [
    ('App.jsx', 'Main application component that manages global state and renders all child components'),
    ('Sidebar.jsx', 'Navigation sidebar with menu items and smooth scrolling'),
    ('Home.jsx', 'Hero section with featured content and call-to-action'),
    ('Tours.jsx', 'Main tours listing with search and filter functionality'),
    ('Gallery.jsx', 'Image gallery component displaying destination photos'),
    ('Packages.jsx', 'Tour packages with booking functionality'),
    ('Maps.jsx', 'Google Maps integration for location display'),
    ('About.jsx', 'Company information and mission statement'),
    ('Contact.jsx', 'Contact form with WhatsApp integration'),
    ('TourModal.jsx', 'Modal popup for detailed tour information'),
    ('Footer.jsx', 'Footer with copyright and links')
]

comp_table = doc.add_table(rows=1, cols=2)
comp_table.style = 'Light Grid Accent 1'
hdr_cells = comp_table.rows[0].cells
hdr_cells[0].text = 'Component'
hdr_cells[1].text = 'Description'

for comp, desc in components_desc:
    row_cells = comp_table.add_row().cells
    row_cells[0].text = comp
    row_cells[1].text = desc

doc.add_page_break()

# 6. Data Structure
doc.add_heading('6. Data Structure', 1)

doc.add_heading('6.1 Tourism Data Schema', 2)
doc.add_paragraph('The application data is structured in tourismData.js with the following schema:')

schema_text = '''
tourismData = {
    title: String,
    subtitle: String,
    tours: [
        {
            id: Number,
            name: String,
            location: String,
            duration: String,
            price: String,
            rating: Number,
            category: String,
            image: ImportedImage,
            description: String,
            highlights: [String]
        }
    ]
}
'''
doc.add_paragraph(schema_text, style='No Spacing')

doc.add_heading('6.2 Tour Categories', 2)
categories = [
    ('Historic Place', 'Historical monuments, forts, and heritage sites'),
    ('Religious Place', 'Temples, churches, mosques, and dargahs'),
    ('Memorial', 'Memorials of notable personalities'),
    ('Beaches', 'Coastal beaches and scenic shorelines'),
    ('Boating', 'Boating and water activity locations'),
    ('Sanctuaries', 'Bird sanctuaries and wildlife areas'),
    ('Museum', 'Museums and research institutes'),
    ('Theertham', 'Sacred water bodies (22 Theerthams of Rameswaram)')
]

cat_table = doc.add_table(rows=1, cols=2)
cat_table.style = 'Light Grid Accent 1'
hdr_cells = cat_table.rows[0].cells
hdr_cells[0].text = 'Category'
hdr_cells[1].text = 'Description'

for cat, desc in categories:
    row_cells = cat_table.add_row().cells
    row_cells[0].text = cat
    row_cells[1].text = desc

doc.add_heading('6.3 Featured Destinations', 2)
featured = [
    'Ramanathaswamy Temple - One of the Char Dham pilgrimage sites',
    'Pamban Bridge - India\'s first sea bridge',
    'Dhanushkodi Beach - The pristine end point of India',
    'Dr. APJ Abdul Kalam Memorial - Tribute to the Missile Man',
    'Gulf of Mannar Marine National Park - Rich marine biodiversity',
    'Agni Theertham - Sacred sea bathing spot'
]
for dest in featured:
    doc.add_paragraph(dest, style='List Bullet')

doc.add_page_break()

# 7. Installation & Setup
doc.add_heading('7. Installation & Setup', 1)

doc.add_heading('7.1 Prerequisites', 2)
prereqs = [
    'Node.js (version 16 or higher)',
    'npm (Node Package Manager)',
    'Modern web browser (Chrome, Firefox, Safari, Edge)',
    'Code editor (VS Code recommended)'
]
for prereq in prereqs:
    doc.add_paragraph(prereq, style='List Bullet')

doc.add_heading('7.2 Installation Steps', 2)
install_steps = [
    'Clone or download the project repository',
    'Navigate to project directory: cd "tour blog"',
    'Install dependencies: npm install',
    'Start development server: npm run dev',
    'Open browser and navigate to http://localhost:5173'
]
for i, step in enumerate(install_steps, 1):
    doc.add_paragraph(f'{i}. {step}', style='List Number')

doc.add_heading('7.3 Available Scripts', 2)
scripts = [
    ('npm run dev', 'Start development server with hot reload'),
    ('npm run build', 'Create production build in dist/ folder'),
    ('npm run preview', 'Preview production build locally'),
    ('npm run lint', 'Run ESLint to check code quality')
]

script_table = doc.add_table(rows=1, cols=2)
script_table.style = 'Light Grid Accent 1'
hdr_cells = script_table.rows[0].cells
hdr_cells[0].text = 'Command'
hdr_cells[1].text = 'Description'

for cmd, desc in scripts:
    row_cells = script_table.add_row().cells
    row_cells[0].text = cmd
    row_cells[1].text = desc

doc.add_heading('7.4 Environment Configuration', 2)
doc.add_paragraph(
    'The application is configured to work out of the box. No additional environment '
    'variables are required for basic functionality. However, for production deployment, '
    'consider setting up:\n'
)
env_items = [
    'Base URL configuration',
    'API endpoints (if backend integration is added)',
    'Analytics tracking IDs',
    'WhatsApp Business API configuration'
]
for item in env_items:
    doc.add_paragraph(item, style='List Bullet')

doc.add_page_break()

# 8. Usage Guide
doc.add_heading('8. Usage Guide', 1)

doc.add_heading('8.1 Navigation', 2)
doc.add_paragraph(
    'Users can navigate through the application using:\n'
    '• Sidebar menu (hamburger icon on mobile)\n'
    '• Smooth scroll to different sections\n'
    '• Direct section anchors\n'
    '• "Book Now" buttons that redirect to contact form'
)

doc.add_heading('8.2 Searching and Filtering Tours', 2)
search_guide = [
    'Use search box to find tours by name or location',
    'Select category filter (All, Religious Place, Beaches, etc.)',
    'Choose price range filter (All, Free, ₹1-500, ₹500-1000, ₹1000+)',
    'Filters work in combination for refined results',
    'Click on tour cards to view detailed information in modal'
]
for i, guide in enumerate(search_guide, 1):
    doc.add_paragraph(f'{i}. {guide}', style='List Number')

doc.add_heading('8.3 Viewing Tour Details', 2)
doc.add_paragraph(
    'Click on any tour card to open a modal window with:\n'
    '• High-resolution image\n'
    '• Complete description\n'
    '• Location details\n'
    '• Duration and pricing\n'
    '• Key highlights\n'
    '• Star rating\n'
    '• Category information'
)

doc.add_heading('8.4 Booking Process', 2)
booking_steps = [
    'Browse tours or packages',
    'Click "Book Now" button',
    'Redirected to contact form',
    'Fill in details (Name, Mobile, Email)',
    'Select package or tour of interest',
    'Click "Send via WhatsApp"',
    'WhatsApp opens with pre-filled message',
    'Send message to tour operator'
]
for i, step in enumerate(booking_steps, 1):
    doc.add_paragraph(f'{i}. {step}', style='List Number')

doc.add_heading('8.5 Contact Information', 2)
doc.add_paragraph(
    'Users can contact the tour operator through:\n'
    '• WhatsApp: +91 80152 23596\n'
    '• Contact form submission\n'
    '• Direct message via integrated WhatsApp button'
)

doc.add_page_break()

# 9. Component Documentation
doc.add_heading('9. Component Documentation', 1)

doc.add_heading('9.1 App Component', 2)
doc.add_paragraph(
    'File: src/App.jsx\n\n'
    'The main application component that orchestrates all child components.\n\n'
    'State Management:\n'
    '• selectedTour: Currently selected tour for modal display\n'
    '• searchQuery: User search input\n'
    '• priceFilter: Selected price range filter\n'
    '• categoryFilter: Selected category filter\n'
    '• sidebarOpen: Sidebar visibility state\n\n'
    'Props Passed to Children:\n'
    '• tourismData: Complete tourism data object\n'
    '• State and state setters for filtering and selection'
)

doc.add_heading('9.2 Tours Component', 2)
doc.add_paragraph(
    'File: src/components/Tours.jsx\n\n'
    'Displays all tourist destinations with filtering capabilities.\n\n'
    'Features:\n'
    '• Search functionality\n'
    '• Category filtering\n'
    '• Price range filtering\n'
    '• Responsive grid layout\n'
    '• Tour card click handling\n\n'
    'Props:\n'
    '• data: Tourism data array\n'
    '• searchQuery, setSearchQuery\n'
    '• priceFilter, setPriceFilter\n'
    '• categoryFilter, setCategoryFilter\n'
    '• setSelectedTour: Function to select tour for modal'
)

doc.add_heading('9.3 Packages Component', 2)
doc.add_paragraph(
    'File: src/components/Packages.jsx\n\n'
    'Displays predefined tour packages with detailed itineraries.\n\n'
    'Features:\n'
    '• Package cards with pricing\n'
    '• Day-wise itinerary display\n'
    '• Booking button integration\n'
    '• WhatsApp contact integration\n\n'
    'Package Structure:\n'
    '• Package name and duration\n'
    '• Pricing information\n'
    '• Day-by-day itinerary\n'
    '• Included services\n'
    '• Booking call-to-action'
)

doc.add_heading('9.4 Contact Component', 2)
doc.add_paragraph(
    'File: src/components/Contact.jsx\n\n'
    'Contact form with WhatsApp integration.\n\n'
    'Features:\n'
    '• Form validation\n'
    '• WhatsApp API integration\n'
    '• Mobile number field\n'
    '• Package selection dropdown\n'
    '• Direct message sending\n\n'
    'Form Fields:\n'
    '• Name (required)\n'
    '• Mobile Number (required)\n'
    '• Email (required)\n'
    '• Package Selection\n'
    '• Message/Query'
)

doc.add_heading('9.5 Gallery Component', 2)
doc.add_paragraph(
    'File: src/components/Gallery.jsx\n\n'
    'Image gallery showcasing tourist destinations.\n\n'
    'Features:\n'
    '• Grid layout of images\n'
    '• Responsive design\n'
    '• Image captions\n'
    '• Category-wise display\n'
    '• Hover effects'
)

doc.add_heading('9.6 Maps Component', 2)
doc.add_paragraph(
    'File: src/components/Maps.jsx\n\n'
    'Google Maps integration for location display.\n\n'
    'Features:\n'
    '• Embedded Google Maps\n'
    '• Location markers\n'
    '• Map controls\n'
    '• Responsive iframe\n'
    '• Location information'
)

doc.add_page_break()

# 10. Future Enhancements
doc.add_heading('10. Future Enhancements', 1)

doc.add_heading('10.1 Planned Features', 2)
planned = [
    'Backend API integration for dynamic data',
    'User authentication and profile management',
    'Online payment gateway integration',
    'Booking confirmation system',
    'Email notification system',
    'Multi-language support (Tamil, English, Hindi)',
    'Virtual tour integration (360° views)',
    'User reviews and ratings system',
    'Weather information integration',
    'Transportation booking integration',
    'Hotel booking integration',
    'Mobile app (React Native)',
    'Push notifications',
    'Social media sharing features',
    'Blog section for travel tips'
]
for feature in planned:
    doc.add_paragraph(feature, style='List Bullet')

doc.add_heading('10.2 Technical Improvements', 2)
tech_improvements = [
    'State management with Redux or Context API',
    'Progressive Web App (PWA) conversion',
    'Server-Side Rendering (SSR) with Next.js',
    'API caching for better performance',
    'Image optimization and lazy loading',
    'SEO optimization',
    'Analytics integration',
    'A/B testing framework',
    'Automated testing (Jest, React Testing Library)',
    'CI/CD pipeline setup',
    'Docker containerization',
    'Performance monitoring'
]
for improvement in tech_improvements:
    doc.add_paragraph(improvement, style='List Bullet')

doc.add_heading('10.3 Content Enhancements', 2)
content_enhancements = [
    'Add video content for destinations',
    'Include customer testimonials',
    'Create detailed travel guides',
    'Add seasonal recommendations',
    'Include local cuisine information',
    'Add transportation guides',
    'Create downloadable itineraries',
    'Add FAQ section',
    'Include emergency contacts',
    'Add accessibility information'
]
for enhancement in content_enhancements:
    doc.add_paragraph(enhancement, style='List Bullet')

doc.add_page_break()

# Appendix
doc.add_heading('Appendix A: Complete Destination List', 1)

destinations_by_category = {
    'Historic Places': [
        'Pamban Bridge',
        'Ramalinga Vilasam Palace',
        'RS Mangalam Kanmai',
        'Atrangarai – End of Vaigai River'
    ],
    'Religious Places': [
        'Ramanathaswamy Temple',
        'Mangalanatha Swamy Temple',
        'Adi Jagannatha Temple',
        'Ervadi Dargah',
        'Pamban Swamigal Temple',
        'Ramar Padham Temple',
        'Kothandaramar Temple',
        'Navapashanam Temple'
    ],
    'Memorials': [
        'Dr. APJ Abdul Kalam Memorial',
        'Kunthukal – Vivekananda Hall',
        'Thayumanavar Memorial',
        'Muthuramalinga Thevar Memorial',
        'Immanuel Sekaran Memorial'
    ],
    'Beaches': [
        'Kushi Beach / Ariyaman Beach',
        'Dhanushkodi Beach',
        'Sethukarai Beach',
        'Devipattinam Beach',
        'Kunthukal Beach'
    ],
    'Boating Activities': [
        'Ariyaman Beach Boating',
        'Kunthukal to Kurusadi Island Boating',
        'Karankadu Forest Boating',
        'Gulf of Mannar Glass Boat House',
        'Siva Boating'
    ],
    'Bird Sanctuaries': [
        'Therthangal Bird Sanctuary',
        'Kanjirankulam Bird Sanctuary',
        'Melselvanur–Keelselvanur Sanctuary',
        'Chitrangudi Bird Sanctuary',
        'Karankadu Mangrove Forest Sanctuary'
    ],
    'Museums & Research': [
        'Central Marine Fisheries Research Institute',
        'Kurusadi Island Museum',
        'Gulf of Mannar Marine National Park'
    ],
    'Theerthams (22)': [
        'Mahalakshmi Theertham',
        'Savithri Theertham',
        'Gayathri Theertham',
        'Saraswathi Theertham',
        'Sethu Madhava Theertham',
        'Gandhamadana Theertham',
        'Kavatcha Theertham',
        'Gavaya Theertham',
        'Nala Theertham',
        'Neela Theertham',
        'Sanku Theertham',
        'Chakra Theertham',
        'Brahmahathi Vimochana Theertham',
        'Soorya Theertham',
        'Ganga Theertham',
        'Yamuna Theertham',
        'Gaya Theertham',
        'Siva Theertham',
        'Sathyamirtha Theertham',
        'Sarva Theertham',
        'Kodi Theertham',
        'Agni Theertham',
        'Jada Theertham',
        'Lakshman Theertham',
        'Seetha Theertham',
        'Rama Theertham',
        'Villoondi Theertham',
        'Navapashanam Theertham'
    ]
}

for category, destinations in destinations_by_category.items():
    doc.add_heading(category, 2)
    for dest in destinations:
        doc.add_paragraph(dest, style='List Bullet')

doc.add_page_break()

# Appendix B: Contact Information
doc.add_heading('Appendix B: Contact Information', 1)

doc.add_heading('Company Details', 2)
company_info = [
    ('Company Name', 'Arasi Air Travels & Tourism'),
    ('Service Area', 'Ramanathapuram District, Tamil Nadu'),
    ('WhatsApp', '+91 80152 23596'),
    ('Specialization', 'Pilgrimage and Heritage Tourism'),
]

for label, value in company_info:
    p = doc.add_paragraph()
    p.add_run(label + ': ').bold = True
    p.add_run(value)

doc.add_heading('Technical Support', 2)
doc.add_paragraph(
    'For technical issues, bug reports, or feature requests related to this '
    'application, please contact the development team.'
)

doc.add_page_break()

# Appendix C: Version History
doc.add_heading('Appendix C: Version History', 1)

versions = [
    ('1.0', 'December 2025', 'Initial release with core features:\n'
     '• 60+ tourist destinations\n'
     '• Search and filter functionality\n'
     '• WhatsApp integration\n'
     '• Responsive design\n'
     '• Package booking system')
]

for version, date, changes in versions:
    doc.add_heading(f'Version {version} - {date}', 2)
    doc.add_paragraph(changes)

# Footer
doc.add_page_break()
footer_para = doc.add_paragraph()
footer_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
footer_para.add_run('\n\n\n\n')
footer_para.add_run('End of Document\n\n').bold = True
footer_para.add_run('Arasi Air Travels & Tourism\n')
footer_para.add_run('© 2025 All Rights Reserved\n\n')
footer_para.add_run('This documentation was automatically generated from the project source.\n')
footer_para.runs[-1].font.size = Pt(9)
footer_para.runs[-1].font.italic = True

# Save document
doc.save('Tour_Blog_Project_Documentation.docx')
print('Documentation generated successfully: Tour_Blog_Project_Documentation.docx')
