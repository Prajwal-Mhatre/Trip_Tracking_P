import { Helmet } from 'react-helmet-async';
import { TripView } from 'src/sections/trip/view';

// ----------------------------------------------------------------------

export default function MaterialPage() {
  return (
    <>
      <Helmet>
        <title> Trips</title>
      </Helmet>

      <TripView />
    </>
  );
}
