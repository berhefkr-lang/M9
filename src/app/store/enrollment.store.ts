
import { computed, inject } from '@angular/core';

import {
  signalStore,
  withComputed,
  withMethods,
  patchState,
  withState
} from '@ngrx/signals';

import {
  withEntities,
  setAllEntities,
  updateEntity
} from '@ngrx/signals/entities';

import { rxMethod } from '@ngrx/signals/rxjs-interop';

import {
  pipe,
  concatMap,
  tap,
  catchError,
  EMPTY,
  Subscription
} from 'rxjs';

import { EnrollmentService } from '../services/enrollment.service';
import {
  LiveSyncService
} from '../services/live-sync';

import { Enrollment } from '../models/enrollment.model';


export const EnrollmentStore = signalStore(
  {
    providedIn: 'root'
  },

  // Simple state
  withState({
    isLoading: false,
    error: null as string | null
  }),

  // Enrollment collection
  withEntities<Enrollment>(),

  // Derived state
  withComputed((store) => ({
    pendingCount: computed(
      () =>
        store
          .entities()
          .filter(
            enrollment =>
              enrollment.status === 'Pending'
          )
          .length
    )
  })),

  // Store methods
  withMethods(
    (
      store,
      api = inject(EnrollmentService),
      liveSync = inject(LiveSyncService)
    ) => {

      let liveSubscription: Subscription | null = null;

      return {

        // Load all enrollments
        loadEnrollments: rxMethod<void>(
          pipe(

            tap(() => {
              patchState(store, {
                isLoading: true,
                error: null
              });
            }),

            concatMap(() =>
              api.getAll().pipe(

                tap(rows => {
                  patchState(
                    store,
                    setAllEntities(rows),
                    {
                      isLoading: false
                    }
                  );
                }),

                catchError(err => {

                  patchState(store, {
                    isLoading: false,
                    error:
                      err.message ??
                      'Failed to load enrollments.'
                  });

                  return EMPTY;
                })
              )
            )
          )
        ),

        // Approve enrollment
        approveEnrollment: rxMethod<number>(
          pipe(

            // Optimistic update
            tap(id => {

              patchState(
                store,

                updateEntity({
                  id,
                  changes: {
                    status: 'Approved'
                  }
                })
              );

            }),

            concatMap(id =>
              api.approve(id).pipe(

                catchError(err => {

                  // Rollback
                  patchState(
                    store,

                    updateEntity({
                      id,
                      changes: {
                        status: 'Pending'
                      }
                    })
                  );

                  patchState(store, {
                    error:
                      'Server rejected the approval. Check enrollment constraints.'
                  });

                  return EMPTY;
                })

              )
            )
          )
        ),

        // Listen for SignalR live updates
        listenForLiveUpdates() {

          // Prevent duplicate subscriptions
          if (liveSubscription) {
            return;
          }

          // Connect to SignalR
          liveSync.connect();

          // Listen for enrollment status events
          liveSubscription =
            liveSync.events$.subscribe(event => {

              const enrollmentId =
                Number(event.id);

              patchState(
                store,

                updateEntity({
                  id: enrollmentId,
                  changes: {
                    status: event.status
                  }
                })
              );

            });

        }

      };

    }
  )
);