// components
import EventList from './EventList'

// react
import { useState, useEffect } from 'react'

// library
import ReactPaginate from 'react-paginate'

export default function PaginatedEvents({ events, eventsPerPage }) {
  const [currentEvents, setCurrentEvents] = useState(null)
  const [pageCount, setPageCount] = useState(0)
  const [itemOffset, setItemOffset] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 100)
    
    // FIX: Ensure events is always an array
    const eventsArray = Array.isArray(events) ? events : []
    
    const endOffset = itemOffset + eventsPerPage
    setCurrentEvents(eventsArray.slice(itemOffset, endOffset))
    setPageCount(Math.ceil(eventsArray.length / eventsPerPage))
  }, [itemOffset, eventsPerPage, events])

  const handlePageClick = event => {
    const eventsArray = Array.isArray(events) ? events : []
    const newOffset = (event.selected * eventsPerPage) % eventsArray.length
    setItemOffset(newOffset)
  }

  return (
    <section id="events-cards">
      {currentEvents && currentEvents.length > 0 ? (
        <EventList events={currentEvents} />
      ) : (
        'No events to display.'
      )}
      <ReactPaginate
        className="event-pagination"
        breakLabel="..."
        nextLabel="Next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={1}
        marginPagesDisplayed={1}
        pageCount={pageCount}
        previousLabel="< Previous"
        renderOnZeroPageCount={null}
      />
    </section>
  )
}