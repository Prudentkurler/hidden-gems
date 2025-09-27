# HiddenGems Football Scouting Platform

## 🏆 Overview

HiddenGems is a comprehensive football scouting platform designed to connect talented African players with scouts, coaches, and clubs worldwide. The platform bridges the gap between raw talent and professional opportunities through an intuitive, modern web application.

## ✨ Features

### 🎯 Core Functionality
- **Player Profiles**: Comprehensive profiles with videos, stats, and endorsements
- **Video Management**: Upload, organize, and showcase player highlights
- **Advanced Search**: Filter and discover players by position, age, location, and skills
- **Messaging System**: Direct communication between players, scouts, and clubs
- **Dashboard Analytics**: Track profile views, video engagement, and opportunities
- **Authentication**: Secure sign-up/sign-in with user type selection

### 👥 User Types
- **Players**: Create profiles, upload videos, connect with scouts
- **Scouts**: Search and evaluate talent, contact players directly
- **Clubs & Sponsors**: Partner with platform, discover and recruit talent
- **Administrators**: Manage platform, moderate content, oversee operations

### 📱 Pages & Components
- **Homepage**: Hero section, featured players, KPIs, regional map, testimonials
- **Explore Players**: Advanced filtering, grid view, player cards
- **Player Profiles**: Detailed view with videos, stats, contact options
- **Dashboard**: User analytics, activity feed, quick actions
- **Upload Portal**: Multi-step form for player video submissions
- **Messages**: Real-time chat interface with conversation management
- **Settings**: Profile management, security, notifications, privacy
- **Admin Panel**: User management, content moderation, system analytics
- **Authentication**: Sign-in/sign-up with social login options

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom component library
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Hooks

### Development Tools
- **Build Tool**: Next.js built-in bundler
- **Linting**: ESLint
- **Type Checking**: TypeScript
- **Formatting**: Prettier (recommended)
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/hiddengems-football-scouting.git
   cd hiddengems-football-scouting
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration:
   ```env
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_API_URL=your-api-url
   DATABASE_URL=your-database-url
   NEXTAUTH_SECRET=your-nextauth-secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start

# Export static files (optional)
npm run export
```

## 📁 Project Structure

```
hiddengems-football-scouting/
├── app/                          # Next.js App Router pages
│   ├── _components/             # Homepage components
│   ├── admin/                   # Admin dashboard
│   ├── auth/                    # Authentication pages
│   ├── dashboard/               # User dashboard
│   ├── explore/                 # Player search & discovery
│   ├── messages/                # Messaging system
│   ├── player/[id]/            # Dynamic player profiles
│   ├── settings/               # Account settings
│   ├── upload/                 # Video upload portal
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── loading.tsx             # Loading UI
│   ├── error.tsx               # Error handling
│   └── not-found.tsx           # 404 page
├── components/                  # Reusable components
│   ├── dashboard/              # Dashboard-specific components
│   ├── forms/                  # Form components
│   ├── layout/                 # Layout components (Header, Footer)
│   ├── player/                 # Player-related components
│   └── ui/                     # Base UI components (Button, Card, etc.)
├── data/                       # Mock data and constants
├── lib/                        # Utility functions and hooks
├── types/                      # TypeScript type definitions
├── public/                     # Static assets
└── styles/                     # Additional stylesheets
```

## 🎨 Design System

### Colors
- **Primary**: Football green (`#16a34a`)
- **Secondary**: Gold accent (`#eab308`)
- **Accent**: Orange highlight (`#f97316`)
- **Background**: Clean whites and grays
- **Text**: High contrast dark gray

### Typography
- **Headings**: Poppins (Bold, Extrabold)
- **Body**: Inter (Regular, Medium)
- **Code**: JetBrains Mono

### Components
All components follow a consistent design language with:
- Rounded corners (8px, 12px, 16px)
- Soft shadows and hover effects
- Responsive design patterns
- Accessibility considerations

## 📊 Mock Data

The application includes comprehensive mock data:
- **25+ Player profiles** with realistic stats and information
- **Video highlights** with metadata
- **User activities** and engagement metrics
- **Regional statistics** for African countries
- **Endorsements** and testimonials

## 🔧 Configuration

### Tailwind CSS
Custom configuration in `tailwind.config.js`:
- Extended color palette
- Custom font families
- Responsive breakpoints
- Animation utilities

### Next.js
Configuration in `next.config.js`:
- Image optimization
- Experimental features
- Build optimizations

## 🚦 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler

# Deployment
npm run export       # Export static site
npm run analyze      # Analyze bundle size
```

## 🌐 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The application can be deployed to:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify
- Traditional hosting with Node.js support

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use meaningful component and variable names
- Write responsive, accessible code
- Test components thoroughly
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏗️ Future Enhancements

### Planned Features
- **Real-time notifications** using WebSocket
- **Video streaming** with HLS/DASH support
- **Mobile application** using React Native
- **Advanced analytics** with ML insights
- **Integration with football APIs** for live data
- **Payment processing** for premium features
- **Multi-language support** for global reach

### Technical Improvements
- **Database integration** (PostgreSQL/MongoDB)
- **Authentication service** (Auth0/Firebase)
- **File storage** (AWS S3/Cloudinary)
- **Search optimization** (Elasticsearch)
- **Caching layer** (Redis)
- **API documentation** (OpenAPI/Swagger)

## 📞 Support

For support, email [support@hiddengems.com](mailto:support@hiddengems.com) or create an issue on GitHub.

## 🙏 Acknowledgments

- **Design Inspiration**: Modern football websites and scouting platforms
- **Icons**: Lucide React icon library
- **Animations**: Framer Motion community
- **Mock Data**: Generated using realistic football statistics
- **Community**: Next.js and React communities for guidance and support

---

**Built with ❤️ for African football talent**
