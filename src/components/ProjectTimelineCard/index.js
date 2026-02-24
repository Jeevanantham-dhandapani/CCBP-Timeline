import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = props => {
  const {projectDetails} = props
  const {
    projectTitle,
    description,
    duration,
    imageUrl,
    projectUrl,
  } = projectDetails
  return (
    <div className="project-details-container">
      <img src={imageUrl} alt="project" className="project-img" />
      <div className="project-header-card">
        <h1 className="project-heading">{projectTitle}</h1>
        <div className="duration-card">
          <AiFillCalendar className="calender-icon" />
          <p className="duration">{duration}</p>
        </div>
      </div>
      <p className="project-desctiption">{description}</p>
      <a href={projectUrl} rel="noopener" className="visit-link">
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
