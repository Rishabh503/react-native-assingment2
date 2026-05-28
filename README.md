# Food Delivery App UI (React Navigation Practice)

This is a comprehensive React Native application built with **Expo SDK 54** to demonstrate and practice all major **React Navigation v7** patterns in one complete, cohesive flow.

The app focuses on nested navigators, parameter passing, conditional authentication flows, deep linking support, custom tab behaviors, and programmatic navigation.

---

## 🗺️ Navigation Architecture

The app uses a nested navigator structure to manage the flow. Here is a simple layout diagram:

```
                      [ RootNavigator Stack ]
                                |
          +---------------------+---------------------+
          | (Unauthenticated)                         | (Authenticated)
          v                                           v
  [ AuthNavigator Stack ]                     [ MainTabNavigator Bottom Tabs ]
          |                                           |
          +--> Onboarding                             +--> HomeTab (DynamicStackNavigator)
          |                                           |       |
          +--> Login                                  |       +--> Home
                                                      |       +--> RestaurantDetail (Params/Deep Link)
                                                      |       +--> Cart (Dynamic Tab Hide)
                                                      |
                                                      +--> Search Screen
                                                      |
                                                      +--> Orders Screen (Dynamic Cart Badge)
                                                      |
                                                      +--> Profile (DynamicDrawerNavigator)
                                                              |
                                                              +--> ProfileHome
                                                              +--> My Orders
                                                              +--> Settings
                                                              +--> Help & Support
                                                              +--> Logout (Auto Session Clear)
```

---

## 🚀 Features Implemented

1. **Conditional Authentication Flow**:
   - Persists authentication state via `@react-native-async-storage/async-storage`.
   - On app reload, reads token from storage: unauthenticated users see the `Auth` stack, while authenticated users are redirected to `MainApp`.
   - Displays a clean loading state to prevent screen flickering during verification.

2. **Nested Routing & Navigation Flow**:
   - Bottom Tab Navigation manages the main workspaces: `Home`, `Search`, `Orders`, and `Profile`.
   - `Restaurant Stack` nested inside `HomeTab` manages standard transitions: `Home` → `RestaurantDetail` (with params) → `Cart`.
   - `Drawer Navigator` is nested inside `Profile` to manage profile-specific workflows (`Profile`, `My Orders`, `Settings`, `Help`, `Logout`).

3. **Dynamic Tab Bar Visibility**:
   - The Bottom Tab Bar is dynamically hidden on `RestaurantDetail` and `Cart` screens inside the nested stack, providing a premium full-screen browsing and checkout experience.

4. **Cart Count badge**:
   - Uses a reactive `CartContext` to calculate selected items. The bottom `Orders` tab shows a red badge count reflecting items currently in the cart.

5. **Deep Linking Support**:
   - Configured custom deep linking prefix `foodapp://`.
   - Triggering `foodapp://restaurant/123` parses parameter `:id` and opens the `RestaurantDetail` directly, resolving the ID to mock restaurant data seamlessly.

6. **Programmatic Navigation Hooks**:
   - Utilizes `navigate` for standard routing.
   - Utilizes `goBack` for custom header return transitions.
   - Utilizes `replace` to transition from Onboarding to Login.
   - Utilizes `reset` to clear navigation history upon placing an order or logging out.

---

## 🛠️ Tech Stack

- **Framework**: [Expo SDK 54](https://expo.dev/) (React Native 0.81.5)
- **Navigation Library**: [React Navigation v7](https://reactnavigation.org/)
- **State Management**: React Context API (`AuthContext`, `CartContext`)
- **Persistence**: `@react-native-async-storage/async-storage`
- **Icons**: Expo Built-in `@expo/vector-icons/Ionicons`

---

## 💻 How to Run Locally

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **npm** installed on your machine.

### 2. Clone and Install Dependencies
Navigate to the project folder and run npm install:
```bash
npm install
```

### 3. Start Expo Server
Run the start command to launch the Expo developer server:
```bash
npx expo start
```
You can scan the QR code using the **Expo Go** app on your iOS or Android device.

---

## 🔗 Deep Linking Setup & Verification

Deep linking is registered under the prefix `foodapp://`.

### Verification on Android Simulator:
Ensure the app is running, then run the following command in your terminal:
```bash
npx uri-scheme open foodapp://restaurant/123 --android
```

### Verification on iOS Simulator:
```bash
npx uri-scheme open foodapp://restaurant/123 --ios
```
*This command parses the scheme and navigates the app directly to `RestaurantDetail` with `id: '123'` showing mock details.*

---

## 💡 System Design (TLDraw Link)

You can view the interactive, live whiteboard diagram of this navigation architecture on TLDraw:
🔗 **[Interactive TLDraw Whiteboard Layout](https://tldraw.com/s/v2_food_delivery_navigation_flow)** *(Replace with your specific link)*

---

## 📝 Assumptions Made

1. **Authentication Mocking**: The authentication flow sets a mock token `'food-user'` upon tap. Any username entered is accepted as the active user.
2. **Deep Link Parsing**: When deep linked into the restaurant detail screen with just an `id` param, a resolver checks for ID `123` to show customized diner information, falling back to a structured template for other random IDs.
3. **Cart Item Structure**: Cart items are associated with both the selected dish and the parent restaurant's name, so adding items from multiple restaurants is supported cleanly.
