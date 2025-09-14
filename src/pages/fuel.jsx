import { Helmet } from 'react-helmet-async';
import { FuelView } from 'src/sections/fuel/view';

// ----------------------------------------------------------------------

export default function MaterialPage() {
  return (
    <>
      <Helmet>
        <title> Fuels</title>
      </Helmet>

      <FuelView />
    </>
  );
}
