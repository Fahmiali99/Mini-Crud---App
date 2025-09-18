export interface MiddlewareProps {
  isAuthenticated: boolean;
  isPublic?: boolean;
  children: React.ReactNode;
}