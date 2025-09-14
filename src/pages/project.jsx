import { Helmet } from 'react-helmet-async';

import { UserView } from 'src/sections/project/view';

// ----------------------------------------------------------------------

export default function UserPage() {
  return (
    <>
      <Helmet>
        <title> Projects </title>
      </Helmet>

      <UserView />
    </>
  );
}
