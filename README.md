# SAFFRONS & CHARCOAL - Food Delivery App

A modern, responsive food delivery web application built with React, React Router, and Tailwind CSS. Features a sophisticated singular theme design with a refined black, orange, white, and brown color palette for an elegant and appetizing user experience.

## Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices
- **Unified Theme Design**: Premium black, orange, white, and brown color palette for a cohesive visual experience
- **Interactive Menu**: Browse and explore a wide variety of food categories with smooth navigation
- **Smart Shopping Cart**: Add, remove, and manage items with real-time quantity adjustments
- **Intuitive Checkout**: Streamlined checkout process with seamless user flow
- **Featured Items Showcase**: Curated food recommendations displayed with elegant carousels
- **Category Navigation**: Browse food items by category (Burgers, Pizza, Hot Dogs, Desserts, Beverages, Sides)
- **Responsive Components**: Interactive carousels and dynamic UI components for engaging browsing experience
- **Mobile-Optimized Navigation**: Collapsible menu for smaller screens with smooth interactions

## Technologies Used

- **React 19**: Modern component-based architecture
- **React Router v7**: Dynamic routing and page navigation
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **React Icons**: Comprehensive icon library for intuitive UI elements
- **Lucide React**: Modern icon system for enhanced visual design
- **Vite**: Next-generation build tool for optimized development and production builds

## Design System

### Color Palette

- **Primary**: Orange - Used for accent colors, highlights, and interactive elements
- **Secondary**: Black - Elegant backgrounds and text contrast
- **Neutral**: White & Brown - Supporting colors for depth and visual hierarchy

### Typography

- **Headings**: Monsteraat font
- **Brand/Titles**: Bussian font
- **Body Text**: Default system sans-serif font

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/flashcode635/SAFFRONS-CHARCOAL.git
   cd SAFFRONS-CHARCOAL
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

5. Build for production:

   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── App.jsx                 # Main application component with routing & cart context
├── App.css                 # Global application styles
├── index.css               # Base styles and theme variables
├── main.jsx                # React entry point
│
├── Pages/                  # Page components
│   ├── Home.jsx           # Landing page with hero banner and featured items
│   ├── Menu.jsx           # Menu page with food browsing and filters
│   ├── Cart.jsx           # Shopping cart with item management
│   ├── Checkout.jsx       # Checkout flow and order confirmation
│   └── error.jsx          # Error page for 404 and exceptions
│
├── components/            # Reusable UI components
│   ├── navbar.jsx         # Navigation bar with menu toggle
│   ├── footer.jsx         # Footer with links and info
│   ├── HeadingPara.jsx    # Heading and paragraph components
│   ├── inputBox.jsx       # Input field component
│   ├── featuredItems.jsx  # Featured items showcase
│   ├── categorieCarousel.jsx  # Category navigation carousel
│   ├── carousalSprial.jsx # Spiral carousel for items
│   └── svg/               # SVG icon components
│       ├── searchIcon.jsx
│       ├── location.jsx
│       ├── phoneIcon.jsx
│       ├── mailIcon.jsx
│       ├── shopCart.jsx
│       └── arraowRight.jsx
│
├── context/               # React context providers
│   └── ThemeContext.jsx   # Theme state management
│
├── constants/             # Application constants
│   └── menuItems.js       # Menu data, images, and product information
│
└── assets/                # Static assets (images, icons, etc.)
```

## Food Categories

The app features a curated selection of food categories:

- **Burgers** - Classic gourmet burgers and specialty variations
- **Pizza** - Margherita and various specialty pizzas
- **Hot Dogs** - Classic and premium hot dog options
- **Desserts** - Sweet treats and cheesecakes
- **Beverages** - Cold coffees and specialty drinks
- **Sides** - Honey chilli potatoes and appetizers

## Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality
- `npm run server` - Run dev server with external host access (like phones etc on same network)

## Key Functionality

### Shopping Cart System

- Add items to cart with dynamic quantity management
- Remove items from cart
- Real-time cart count updates in navbar
- Persistent cart state across navigation

### Navigation & Routing

- Smooth page transitions between Home, Menu, Cart, and Checkout
- Mobile-responsive hamburger menu
- Active route highlighting in navigation

### Responsive Layout

- Mobile-first design approach
- Fluid breakpoints for tablets and desktops
- Touch-friendly interactive elements
- Optimized images and assets

## Development Guidelines

### Code Style

- React functional components with hooks
- CSS utility classes via Tailwind CSS
- ESLint configuration for code consistency
- Component-based architecture

### Customization

- Theme colors defined in Tailwind configuration
- Typography system using custom fonts
- Easily extensible component structure
- Constants file for menu data management

## Future Enhancements

- Payment gateway integration
- User authentication and profiles
- Order history tracking
- Reviews and ratings system
- Real-time order tracking
- Push notifications for order updates

## Contributing

We welcome contributions to improve the SAFFRONS & CHARCOAL food delivery app!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Contact & Support

For questions, feature requests, or bug reports, please open an issue on GitHub or contact the development team.

---

**SAFFRONS & CHARCOAL** - Bringing delicious food to your doorstep with style and elegance.
