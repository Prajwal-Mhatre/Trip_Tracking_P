import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
);

const navConfig = [
  {
    title: 'dashboard',
    path: '/dashboard',
    icon: icon('ic_analytics'),
  },
  {
    title: 'user',
    path: '/user',
    icon: icon('ic_user'),
  },
  {
    title: 'trip',
    path: '/trip',
    icon: icon('ic_project'),
  },
  {
    title: 'fuel',
    path: '/fuel',
    icon: icon('ic_project'),
  },
  {
    title: 'project',
    path: '/project',
    icon: icon('ic_project'),
  },
  {
    title: 'vendor',
    path: '/vendor',
    icon: icon('ic_vendor'),
  },
  {
    title: 'vehicle',
    path: '/vehicle',
    icon: icon('ic_vehicle'),
  },
  {
    title: 'employee',
    path: '/employee',
    icon: icon('ic_blog'),
  },
  {
    title: 'material',
    path: '/material',
    icon: icon('ic_material'),
  },
  // {
  //   title: 'product',
  //   path: '/products',
  //   icon: icon('ic_cart'),
  // },
  // {
  //   title: 'blog',
  //   path: '/blog',
  //   icon: icon('ic_blog'),
  // },
  // {
  //   title: 'login',
  //   path: '/login',
  //   icon: icon('ic_lock'),
  // },
  // {
  //   title: 'Not found',
  //   path: '/404',
  //   icon: icon('ic_disabled'),
  // },
];

export default navConfig;
