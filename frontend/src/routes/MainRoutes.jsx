import { lazy } from 'react';

// project imports
import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';

// render- Dashboard
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));

// render - color
const Aktivitas = Loadable(lazy(() => import('pages/component-overview/aktivitas')));
const Rekap_Absensi = Loadable(lazy(() => import('pages/component-overview/rekap_absensi')));
const TPP = Loadable(lazy(() => import('pages/component-overview/tpp')));





// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <DashboardLayout />,
  children: [
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'aktivitas',
      element: <Aktivitas />
    },
    {
      path: 'rekap_absensi',
      element: <Rekap_Absensi />
    },
    {
      path: 'tpp',
      element: <TPP />
    }
  ]
};

export default MainRoutes;
