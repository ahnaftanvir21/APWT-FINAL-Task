import CourseTag from "./CourseTag";
import type { Student } from "./DashboardBody";
import StatBadge from "./statBadgeProp";

interface studentCardProp{
    student:Student,
}
export default function StudentCard({student}:studentCardProp){
    return (
        <div className="StudentCard">
            <img className="Avatar" src={student.avatar} alt="student.name" />
            <h3 className="StudentName">{student.name}</h3>
            <p className="StudentInfo">ID: {student.id}</p>
            <p className="StudentInfo">{student.major}</p>
            <div className="StatRow">
                <StatBadge label="CGPA" value={student.cgpa}></StatBadge>
                <StatBadge label="Credits" value={student.credits}></StatBadge>
            </div>
            <div className="CourseRow">
                {
                    student.courses.map((c,index)=>(
                        <CourseTag key={index} course = {c}></CourseTag>
                    ))
                }

            </div>
        </div>
    )
}