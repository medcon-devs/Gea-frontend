const routes = {
  login: '/login',
  register: '/signup',
  forget:'/forgot-password',
  forget_local:'/forgot-password1',
  reset:'/reset-password',
  email:'/user/email',
  updatepassword:'/user/update-password',
  getUser: (id) => `/users/${id}`,
  updateUser: (id) => `/users/${id}`,
  // Add more as needed
};

export default routes;