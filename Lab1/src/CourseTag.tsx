import type {Course} from "./DashboardBody"
interface courseTagProp{
    course:Course,
}
export default function CourseTag({course}:courseTagProp){
    return(
        <span className="CourseTag" style={{backgroundColor:course.color}}>
            {course.name}
        </span>
    )
}