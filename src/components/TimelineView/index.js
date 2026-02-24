import {Chrono} from 'react-chrono'

import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

import './index.css'

const TimelineView = props => {
  const {timelineItemsList} = props

  const chronoItems = timelineItemsList.map(item => ({
    title: item.title,
  }))

  return (
    <div className="timeline-view-container">
      <h1 className="main-heading">
        MY JOURNEY OF
        <br />
        <span className="sub-heading">CCBP 4.0</span>
      </h1>

      <Chrono
        items={chronoItems}
        mode="VERTICAL_ALTERNATING"
        theme={{
          primary: '#0967d2',
          secondary: '#ffffff',
          titleColor: '#0967d2',
        }}
      >
        {timelineItemsList.map(eachItem => {
          if (eachItem.categoryId === 'COURSE') {
            return (
              <CourseTimelineCard key={eachItem.id} courseDetails={eachItem} />
            )
          }
          return (
            <ProjectTimelineCard key={eachItem.id} projectDetails={eachItem} />
          )
        })}
      </Chrono>
    </div>
  )
}

export default TimelineView
