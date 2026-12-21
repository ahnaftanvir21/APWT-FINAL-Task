import StatBadge from "./statBadgeProp"
import StudentCard from "./StudentCard"

export type Course ={
    name:string,
    color:string,
}
export type Student={
    name:string,
    id:string,
    avatar:string,
    cgpa:number,
    major:string,
    credits:number,
    courses:Course[],
}
const stu1: Student = {
    name: "Ayesha Rahman",
    id: "23-51234-1",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    cgpa: 3.85,
    major: "Computer Science",
    credits: 92,
    courses: [
        { name: "React", color: "#2563eb" },
        { name: "Algorithms", color: "#7c3aed" },
        { name: "Databases", color: "#059669" },
    ],
}

const stu2: Student = {
    name: "Tanvir Hasan",
    id: "23-51235-2",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    cgpa: 3.42,
    major: "Software Engineering",
    credits: 78,
    courses: [
        { name: "Web Dev", color: "#ea580c" },
        { name: "Testing", color: "#0891b2" },
    ],
}

const stu3: Student = {
    name: "Nusrat Jahan",
    id: "23-51236-3",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    cgpa: 3.67,
    major: "Data Science",
    credits: 85,
    courses: [
        { name: "Statistics", color: "#db2777" },
        { name: "Machine Learning", color: "#7c3aed" },
    ],
}

const stu4: Student = {
    name: "Rafi Ahmed",
    id: "23-51237-1",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    cgpa: 3.12,
    major: "Information Systems",
    credits: 64,
    courses: [
        { name: "Networking", color: "#0891b2" },
        { name: "Databases", color: "#059669" },
    ],
}
export default function DashboardBody(){
    const stuarr: Student[] = [stu1,stu2,stu3,stu4]
    const totalStudents = stuarr.length
    const avgCgp = stuarr.reduce((sum,s)=> sum+s.cgpa,0)/totalStudents
    const totalCredits = stuarr.reduce((sum,s) => sum+s.credits,0);
    return (
        <main className="Main">
            <div className="Summary">
                <StatBadge label="Total Students" value={totalStudents}></StatBadge>
                <StatBadge label="Average CGPA: " value ={avgCgp}></StatBadge>
                <StatBadge label="Total Credits" value={totalCredits}></StatBadge>
            </div>
            <h2 className="SectionTitle">Students</h2>
            <div className="StudentGrid">
                {
                    stuarr.map((s)=>(
                        <StudentCard key={s.id} student={s}></StudentCard>
                    ))
                }
            </div>
        </main>
    )
}
