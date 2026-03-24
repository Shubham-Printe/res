// Product Catalog modules
declare module 'productCatalog/ProductList' {
  const ProductList: React.ComponentType;
  export default ProductList;
}

// Cart modules
declare module 'cart/CartPage' {
  const CartPage: React.ComponentType;
  export default CartPage;
}

declare module 'cart/CartWidget' {
  const CartWidget: React.ComponentType;
  export default CartWidget;
}

// Checkout modules
declare module 'checkout/CheckoutPage' {
  const CheckoutPage: React.ComponentType;
  export default CheckoutPage;
}

// Auth modules
declare module 'auth/AuthApp' {
  const AuthApp: React.ComponentType;
  export default AuthApp;
}

declare module 'auth/AuthPage' {
  const AuthPage: React.ComponentType<{
    onSuccess?: () => void;
  }>;
  export default AuthPage;
}

declare module 'auth/AuthPageSimple' {
  const AuthPageSimple: React.ComponentType<{
    onSuccess?: () => void;
  }>;
  export default AuthPageSimple;
}

declare module 'auth/AuthAppStandalone' {
  const AuthAppStandalone: React.ComponentType<{
    onSuccess?: () => void;
  }>;
  export default AuthAppStandalone;
}

declare module 'auth/AuthAppMinimal' {
  const AuthAppMinimal: React.ComponentType<{
    onSuccess?: () => void;
  }>;
  export default AuthAppMinimal;
}

declare module 'auth/UserProfile' {
  const UserProfile: React.ComponentType;
  export default UserProfile;
}

declare module 'auth/ProtectedRoute' {
  const ProtectedRoute: React.ComponentType<{
    children: React.ReactNode;
    requiredRole?: 'user' | 'admin' | 'moderator';
    fallbackPath?: string;
  }>;
  export default ProtectedRoute;
}

declare module 'auth/LoginForm' {
  const LoginForm: React.ComponentType<{
    onSwitchToRegister?: () => void;
    onSuccess?: () => void;
  }>;
  export default LoginForm;
}

declare module 'auth/RegisterForm' {
  const RegisterForm: React.ComponentType<{
    onSwitchToLogin?: () => void;
    onSuccess?: () => void;
  }>;
  export default RegisterForm;
}

declare module 'auth/AuthProvider' {
  const AuthProvider: React.ComponentType<{
    children: React.ReactNode;
  }>;
  export default AuthProvider;
}

// Profile modules
declare module 'profile/ProfilePage' {
  const ProfilePage: React.ComponentType;
  export default ProfilePage;
}

declare module 'profile/ProfilePageSimple' {
  const ProfilePageSimple: React.ComponentType;
  export default ProfilePageSimple;
}

declare module 'profile/ProfileAppStandalone' {
  const ProfileAppStandalone: React.ComponentType;
  export default ProfileAppStandalone;
}

declare module 'profile/ProfileAppMinimal' {
  const ProfileAppMinimal: React.ComponentType;
  export default ProfileAppMinimal;
}

declare module 'profile/UserProfile' {
  const UserProfile: React.ComponentType;
  export default UserProfile;
}

declare module 'profile/ProfileSettings' {
  const ProfileSettings: React.ComponentType;
  export default ProfileSettings;
}

declare module 'profile/ProfileEdit' {
  const ProfileEdit: React.ComponentType;
  export default ProfileEdit;
}

declare module 'profile/ProfileProvider' {
  const ProfileProvider: React.ComponentType<{
    children: React.ReactNode;
  }>;
  export default ProfileProvider;
}

// Orders modules
declare module 'orders/OrdersList' {
  const OrdersList: React.ComponentType;
  export default OrdersList;
}

declare module 'orders/OrderDetails' {
  const OrderDetails: React.ComponentType;
  export default OrderDetails;
}