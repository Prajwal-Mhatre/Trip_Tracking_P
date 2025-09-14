import { Helmet } from 'react-helmet-async';

import { VendorView } from 'src/sections/vendor/view';

// ----------------------------------------------------------------------

export default function VendorPage() {
  return (
    <>
      <Helmet>
        <title> Vendors</title>
      </Helmet>

      <VendorView />
    </>
  );
}
