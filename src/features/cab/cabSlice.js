import { createSlice } from '@reduxjs/toolkit';
import { drivers, fareRules, rides } from '../../data/mockData';
import { calculateFare } from '../../utils/helpers';

const initialState = {
  drivers,
  rides,
  fareRules,
  notifications: [
    'User bookings are dispatched to nearby available drivers first.',
    'Accepted rides can be started and completed from the driver desk.',
    'Completed rides automatically move payment and booking history forward.',
  ],
  feed: [
    { id: 1, label: 'Rohit Singh accepted RID-501', time: 'Just now' },
    { id: 2, label: 'RID-502 was sent to nearby drivers', time: '4 min ago' },
    { id: 3, label: 'RID-504 completed and payment was collected', time: '18 min ago' },
  ],
  liveTick: 0,
};

const zoneFromPickup = (pickup = '') => {
  if (pickup.toLowerCase().includes('indiranagar')) {
    return 'Indiranagar';
  }

  if (pickup.toLowerCase().includes('koramangala')) {
    return 'Koramangala';
  }

  if (pickup.toLowerCase().includes('whitefield')) {
    return 'Whitefield';
  }

  if (pickup.toLowerCase().includes('hsr')) {
    return 'HSR Layout';
  }

  return null;
};

const cabSlice = createSlice({
  name: 'cab',
  initialState,
  reducers: {
    bookRide(state, action) {
      const ride = action.payload;
      state.rides.unshift(ride);
      state.feed.unshift({
        id: Date.now(),
        label: `${ride.id} was sent to ${ride.nearbyDrivers.length} nearby drivers`,
        time: 'Live now',
      });
      state.feed = state.feed.slice(0, 6);
      state.liveTick += 1;
    },
    updateRideStatus(state, action) {
      const { id, status, driver, actor } = action.payload;
      const ride = state.rides.find((item) => item.id === id);

      if (!ride) {
        return;
      }

      if (status === 'Rejected') {
        if (actor && !ride.rejectedBy.includes(actor)) {
          ride.rejectedBy.push(actor);
        }

        if (ride.rejectedBy.length >= ride.nearbyDrivers.length) {
          ride.status = 'Rejected';
          ride.driver = 'No driver accepted';
          ride.paymentStatus = 'Cancelled';
          state.feed.unshift({
            id: Date.now(),
            label: `${ride.id} was rejected by all nearby drivers`,
            time: 'Live now',
          });
        } else {
          ride.status = 'Requested';
          ride.driver = 'Waiting for next nearby driver';
          state.feed.unshift({
            id: Date.now(),
            label: `${actor} rejected ${ride.id}, request moved to the next nearby driver`,
            time: 'Live now',
          });
        }
      } else if (status === 'Accepted') {
        ride.status = 'Accepted';
        ride.driver = driver;
        ride.paymentStatus = 'Pending';
        const selectedDriver = state.drivers.find((item) => item.name === driver);
        if (selectedDriver) {
          selectedDriver.status = 'On Ride';
        }
        state.feed.unshift({
          id: Date.now(),
          label: `${driver} accepted ${ride.id} and the ride is ready to start`,
          time: 'Live now',
        });
      } else if (status === 'In Progress') {
        ride.status = 'In Progress';
        state.feed.unshift({
          id: Date.now(),
          label: `${ride.id} started with ${ride.driver}`,
          time: 'Live now',
        });
      } else if (status === 'Completed') {
        ride.status = 'Completed';
        ride.paymentStatus = 'Paid';
        ride.completedAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
        const selectedDriver = state.drivers.find((item) => item.name === ride.driver);
        if (selectedDriver) {
          selectedDriver.status = 'Available';
          selectedDriver.trips += 1;
        }
        state.feed.unshift({
          id: Date.now(),
          label: `${ride.id} completed, payment received, and history updated`,
          time: 'Live now',
        });
      }

      state.feed = state.feed.slice(0, 6);
      state.liveTick += 1;
    },
    toggleDriverStatus(state, action) {
      const driver = state.drivers.find((item) => item.id === action.payload.id);
      if (!driver) {
        return;
      }

      driver.status = action.payload.status;
      state.feed.unshift({
        id: Date.now(),
        label: `${driver.name} is now ${driver.status.toLowerCase()}`,
        time: 'Live now',
      });
      state.feed = state.feed.slice(0, 6);
    },
    pushRealtimeUpdate(state) {
      const requestingRide = state.rides.find((ride) => ride.status === 'Requested');
      const inProgressRide = state.rides.find((ride) => ride.status === 'In Progress');

      if (requestingRide) {
        state.feed.unshift({
          id: Date.now(),
          label: `${requestingRide.id} is waiting on nearby driver responses`,
          time: 'Live now',
        });
      } else if (inProgressRide) {
        state.feed.unshift({
          id: Date.now(),
          label: `${inProgressRide.id} is currently in progress toward ${inProgressRide.dropoff}`,
          time: 'Live now',
        });
      }

      state.feed = state.feed.slice(0, 6);
      state.liveTick += 1;
    },
  },
});

export const { bookRide, updateRideStatus, toggleDriverStatus, pushRealtimeUpdate } =
  cabSlice.actions;

export const createRideQuote =
  ({ user, pickup, dropoff, distanceKm, etaMinutes, payment }) =>
  (dispatch, getState) => {
    const {
      fareRules: currentFareRules,
      rides: currentRides,
      drivers: currentDrivers,
    } = getState().cab;
    const fare = calculateFare({
      distanceKm,
      etaMinutes,
      ...currentFareRules,
    });
    const pickupZone = zoneFromPickup(pickup);
    const nearbyDrivers = currentDrivers
      .filter((driver) => driver.status === 'Available')
      .sort((a, b) => {
        const zoneScoreA = a.zone === pickupZone ? 0 : 1;
        const zoneScoreB = b.zone === pickupZone ? 0 : 1;
        return zoneScoreA - zoneScoreB;
      })
      .slice(0, 3)
      .map((driver) => driver.name);

    dispatch(
      bookRide({
        id: `RID-${500 + currentRides.length + 1}`,
        user,
        pickup,
        dropoff,
        distanceKm,
        etaMinutes,
        fare,
        status: 'Requested',
        driver: nearbyDrivers.length ? 'Searching nearby drivers' : 'No nearby drivers online',
        nearbyDrivers,
        rejectedBy: [],
        bookedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        payment,
        paymentStatus: 'Pending',
      }),
    );
  };

export const startRealtimeSimulation = () => (dispatch) => {
  const interval = window.setInterval(() => {
    dispatch(pushRealtimeUpdate());
  }, 12000);

  return () => window.clearInterval(interval);
};

export default cabSlice.reducer;
