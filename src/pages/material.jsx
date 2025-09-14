import { Helmet } from 'react-helmet-async';
import { MaterialView } from 'src/sections/material/view';

// ----------------------------------------------------------------------

export default function MaterialPage() {
  return (
    <>
      <Helmet>
        <title> Materials</title>
      </Helmet>

      <MaterialView />
    </>
  );
}
