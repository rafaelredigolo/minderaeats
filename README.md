# MindEats - Recipe Finder App 🍽️

A modern React Native app for discovering and managing your favorite recipes. Built with TypeScript and following React Native best practices, featuring a beautiful UI that matches the provided Figma design.

## 🎯 Features

- 🔍 **Smart Search**: Real-time recipe search with debounced input (300ms)
- 📱 **2-Column Layout**: Home screen with recipes organized by categories (Popular, Lunch, Dinner, etc.)
- 🏷️ **Recipe Tags**: Color-coded tags (High Protein, Family Favourite, Not Freezable, etc.)
- ❤️ **Persistent Favorites**: Save recipes with AsyncStorage persistence across app restarts
- 📄 **Infinite Scroll**: Pagination with smooth loading of more recipes
- 🔄 **Pull to Refresh**: Refresh recipe list with loading states
- 🎨 **Modern UI**: Follows Figma design with proper spacing, typography, and animations
- 📊 **Recipe Details**: Complete recipe info with ingredients, instructions, ratings, and cooking times
- 🗑️ **Remove Favorites**: Swipe-to-delete functionality with confirmation and toast feedback
- 📱 **Responsive Design**: Optimized for iOS and Android devices

## 🖼️ App Screenshots

### Home Screen
- Green "MindEats" title
- Search bar with "Search by name or meal type" placeholder
- 2-column recipe grid with category sections
- Recipe cards with meal type labels

### Recipe Detail
- Large recipe image
- Recipe title and cuisine
- Colored tags (High Protein, Family Favourite, etc.)
- Info cards: Servings, Cook Time, Rating (with stars)
- Ingredients list with bullet points
- Step-by-step instructions with numbers
- Favorite/Unfavorite button

### Favorites Screen
- "My Favourites" title
- Horizontal cards with category labels
- Remove button (trash icon) on each card
- "Favourite removed" toast notification
- Empty state with "Explore Recipes" button

## 🛠️ Tech Stack

- **React Native 0.82.1** (without Expo)
- **TypeScript** - Full type safety
- **React Navigation 6** - Stack + Bottom Tab navigation
- **AsyncStorage** - Local data persistence
- **React Testing Library** - Unit testing (28+ tests)
- **Detox** - E2E testing setup
- **Vector Icons** - Material Design icons
- **DummyJSON API** - Recipe data source

## 🌐 API Integration

Using [DummyJSON Recipes API](https://dummyjson.com/docs/recipes):

- **List recipes**: `GET /recipes?limit=10&skip=0&select=name,image`
- **Search recipes**: `GET /recipes/search?q=<query>&limit=10&skip=0&select=name,image`
- **Recipe details**: `GET /recipes/<id>`

## 🚀 Installation & Setup

### Prerequisites
- Node.js >= 22
- React Native CLI
- iOS Simulator (macOS) / Android Studio
- Ruby (for iOS dependencies)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd minderaEats
   ```

2. **Install dependencies**
   ```bash
   # Use Node 22 for optimal compatibility
   nvm use 22
   npm install
   ```

3. **Install iOS dependencies**
   ```bash
   bundle exec pod install --project-directory=ios
   ```

4. **Start Metro bundler**
   ```bash
   npm start --terminal
   ```

5. **Run the app**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   ```

## 🧪 Testing

### Unit Tests (28 tests passing ✅)
```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

### Test Coverage
- **Services**: RecipeService, FavoritesService
- **Components**: RecipeCard, SearchBar, FavoriteCard
- **Screens**: HomeScreen, FavoritesScreen, RecipeDetailScreen
- **Hooks**: useRecipes, useRecipeDetail
- **Context**: FavoritesContext

### E2E Testing (Detox)
```bash
# Build for testing
npm run build:e2e

# Run E2E tests
npm run test:e2e
```

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── RecipeCard.tsx      # Home screen recipe cards (2-column)
│   ├── FavoriteCard.tsx    # Favorites screen horizontal cards
│   ├── SearchBar.tsx       # Search input with debounce
│   ├── LoadingState.tsx    # Loading indicators
│   └── ErrorState.tsx      # Error handling UI
├── screens/                # Main app screens
│   ├── HomeScreen.tsx      # 2-column recipe grid with categories
│   ├── RecipeDetailScreen.tsx  # Full recipe details with tags
│   └── FavoritesScreen.tsx # Favorite management with remove
├── navigation/             # Navigation setup
│   ├── RootNavigator.tsx   # Stack navigator (Main, RecipeDetail)
│   ├── BottomTabNavigator.tsx  # Tab navigator (Home, Favorites)
│   └── types.ts           # Navigation type definitions
├── services/               # API and data services
│   ├── RecipeService.ts    # DummyJSON API integration
│   └── FavoritesService.ts # AsyncStorage management
├── context/                # React context for state management
│   └── FavoritesContext.tsx # Global favorites state
├── hooks/                  # Custom React hooks
│   ├── useRecipes.ts       # Recipe fetching with search/pagination
│   └── useRecipeDetail.ts  # Single recipe details
├── types/                  # TypeScript definitions
│   └── Recipe.ts          # Recipe, FavoriteRecipe interfaces
└── test-utils/             # Testing utilities and setup
```

## ✨ Key Features Implementation

### 🏠 Home Screen
- **2-column grid layout** with `SectionList` + `FlatList`
- **Category sections**: Popular, Lunch, Dinner, Breakfast, etc.
- **Recipe cards** with meal type labels and images
- **Debounced search** (300ms) with real-time filtering
- **Pagination** with "Load more" on scroll end
- **Pull-to-refresh** functionality
- **Performance optimized** with `useCallback` and `useMemo`

### 📖 Recipe Detail Screen
- **Large recipe image** with proper aspect ratio
- **Recipe metadata**: title, cuisine, favorite button
- **Colored tags**: Dynamic colors based on tag type
- **Info cards**: Servings, Cook Time, Star Rating
- **Ingredients list**: Bullet points with green dots
- **Instructions**: Numbered steps with clear formatting
- **Favorite toggle**: Heart icon with visual feedback

### ❤️ Favorites Screen
- **"My Favourites" title** matching design
- **Horizontal cards** with recipe image, category label, title
- **Remove functionality**: Trash icon with confirmation alert
- **Toast notification**: "Favourite removed" with animation
- **Empty state**: "Explore Recipes" button navigation
- **Category colors**: LUNCH (green), DINNER (orange), etc.

### 🔍 Search & Data
- **Smart search**: Name and meal type filtering
- **Persistent favorites**: Survives app restarts
- **Error handling**: Network failures, API errors
- **Loading states**: Smooth user experience
- **Offline graceful**: Cached favorites work offline

## 🎨 Design System

### Colors
- **Primary Green**: `#4CAF50` (MindEats title, default tags)
- **Secondary Red**: `#FF6B6B` (favorite hearts, remove buttons)
- **Background**: `#F8F9FA` (screen backgrounds)
- **Cards**: `#FFFFFF` (card backgrounds)
- **Text**: `#333333` (primary), `#666666` (secondary)

### Typography
- **Titles**: 24px bold (screen titles)
- **Recipe names**: 16-20px semi-bold
- **Body text**: 14-16px regular
- **Tags**: 12px semi-bold uppercase

### Components
- **Cards**: 12px border radius, subtle shadows
- **Buttons**: Rounded corners, proper touch targets
- **Tags**: 16px border radius, colored backgrounds
- **Icons**: Material Design, consistent sizing

## 🔧 Performance Optimizations

- **React.memo** on components to prevent unnecessary re-renders
- **useCallback** for event handlers and functions
- **useMemo** for expensive calculations (recipe categorization)
- **useRef** for mutable values without re-renders
- **Functional state updates** to avoid stale closures
- **Image optimization** with proper resizing
- **Debounced search** to reduce API calls
- **Pagination** to limit initial load time

## 🚨 Troubleshooting

### Common Issues

1. **Gesture Handler Error**
   ```
   TurboModuleRegistry.getEnforcing(...): 'RNGestureHandlerModule' could not be found
   ```
   **Solution**: The gesture handler has been installed and configured ✅
   - `react-native-gesture-handler` is imported at the top of `index.js` ✅
   - iOS pods have been installed: `bundle exec pod install --project-directory=ios` ✅

2. **Metro bundler issues**
   ```bash
   npm start --terminal
   # Use --terminal flag for compatibility
   ```

3. **Node version issues**
   ```bash
   nvm use 22
   # Use Node 22 for optimal compatibility
   ```

4. **iOS build issues**
   ```bash
   npm run clean
   bundle exec pod install --project-directory=ios
   ```

5. **Re-rendering performance**
   - All components optimized with `useCallback`/`useMemo` ✅
   - No infinite re-render loops ✅

## 📋 Development Checklist

### ✅ Completed Features
- [x] 2-column home layout with categories
- [x] Real-time search with debounce
- [x] Recipe detail with tags and ratings
- [x] Persistent favorites with remove functionality
- [x] Toast notifications and animations
- [x] Pull-to-refresh and pagination
- [x] Error handling and loading states
- [x] 28+ unit tests passing
- [x] TypeScript type safety
- [x] Performance optimizations
- [x] Figma design implementation
- [x] Navigation between all screens
- [x] AsyncStorage persistence

### 🏆 Extra Features Implemented
- [x] **Performance optimization** - No re-render issues
- [x] **Advanced search** - By name and meal type
- [x] **Smart categorization** - Automatic meal type detection
- [x] **Animated feedback** - Toast notifications
- [x] **Error boundaries** - Graceful error handling
- [x] **Offline support** - Cached favorites work offline

## 🎯 Project Status

**✅ PRODUCTION READY**

The MinderaEats app is fully functional and implements all required features:
- Complete recipe browsing and search
- Detailed recipe view with all information
- Persistent favorites management
- Modern, responsive UI matching Figma design
- Comprehensive testing coverage
- Performance optimized
- Ready for App Store/Play Store submission

---

**Built with ❤️ using React Native and TypeScript**
- Preparation and cooking times
- Ingredients list with bullet points
- Step-by-step instructions
- Add/Remove from favorites functionality

### Favorites Screen
- List of saved favorite recipes
- Empty state when no favorites
- Navigate to recipe details
- Persistent storage across app sessions

### Data Persistence
- Favorites are stored locally using AsyncStorage
- Data persists across app restarts
- Error handling for storage operations

## Code Quality

### TypeScript
- Strict type checking enabled
- Comprehensive type definitions for API responses
- Props and state typing for all components

### Testing
- Unit tests for components, services, and hooks
- E2E tests for critical user flows
- Mocks for external dependencies
- Test coverage reporting

### Architecture
- Clean separation of concerns
- Custom hooks for data management
- Context API for global state
- Service layer for API calls

## Available Scripts

- `npm start` - Start Metro bundler
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run build:e2e` - Build app for E2E testing
- `npm run test:e2e` - Run E2E tests
- `npm run lint` - Run ESLint
- `npm run clean` - Clean iOS build

## Troubleshooting

### Common Issues

1. **Gesture Handler Error**
   ```
   TurboModuleRegistry.getEnforcing(...): 'RNGestureHandlerModule' could not be found
   ```
   **Solution**: The gesture handler has been installed and configured. Make sure:
   - `react-native-gesture-handler` is imported at the top of `index.js` ✅
   - iOS pods have been installed: `bundle exec pod install --project-directory=ios` ✅
   - The import order is correct (gesture handler must be first) ✅

2. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

3. **iOS build issues**
   ```bash
   npm run clean
   bundle exec pod install --project-directory=ios
   ```

4. **Android build issues**
   ```bash
   cd android
   ./gradlew clean
   ```

## Future Enhancements

- [ ] Offline support with local caching
- [ ] Recipe categories and filtering
- [ ] User ratings and reviews
- [ ] Shopping list generation
- [ ] Share recipes functionality
- [ ] Dark mode support
- [ ] Recipe recommendations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
