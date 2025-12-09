// react
import { Fragment } from 'react'

// components
import EventItem from './EventItem'

export default function EventList({ events }) {
  return (
    <>
      {events && events.length > 0 ? (
        events.map(event => (
          <Fragment key={event.event_id}>
            <EventItem event={event} />
          </Fragment>
        ))
      ) : (
        <p>No events found</p>
      )}
    </>
  )
}