const routePaths = {
  home: '/',
  insideBlog: '/InsideCPN/blog',
  blogPost: '/blog/:slug',
  read: '/read',
  resources: '/Resources',
  listen: '/Resources/listen',
  resourceRead: '/Resources/read',
  events: '/events',
  eventDetail: '/events/:eventId',
  about: '/InsideCPN/about',
  community: '/community',
  join: '/join',
  partner: '/partner',
  contactUs: '/contactUs',
  register: '/register',
  terms: '/terms',
  privacy: '/privacy',
  adminLogin: '/admin/login',
  adminForgotPassword: '/admin/forgot-password',
  adminResetPassword: '/admin/reset-password',
  adminProfile: '/admin/profile',
  admin: '/admin',
  adminEventCreate: '/admin/events/create',
  adminEventRegistrations: '/admin/events/registrations',
  adminEvents: '/admin/events',
  adminEventEdit: '/admin/events/edit/:event_id',
  adminSecurity: '/admin/security',
  notFound: '*',
};

export const publicSitemapRoutes = Object.values(routePaths).filter(
  (path) => path !== '*' && !path.startsWith('/admin') && !path.includes(':'),
);

export default routePaths;
